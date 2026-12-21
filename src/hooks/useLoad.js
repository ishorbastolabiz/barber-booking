import { useEffect, useState } from 'react'

// Runs an async function and tracks its loading and error states.
// It runs again when `load` changes, so wrap it in useCallback if it isn't a fixed function.
export function useLoad(load) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState(null)

  useEffect(() => {
    let isOld = false
    load().then(
      (data) => !isOld && setResult({ load, attempt, data }),
      (error) => !isOld && setResult({ load, attempt, error }),
    )
    return () => {
      isOld = true
    }
  }, [load, attempt])

  // Results of a different `load` are out of date. Reloading keeps showing the
  // current data until the new data arrives, but retrying after an error shows loading.
  const isCurrent = result?.load === load && (result.attempt === attempt || !result.error)

  return {
    data: isCurrent ? result.data : undefined,
    error: isCurrent ? result.error : undefined,
    isLoading: !isCurrent,
    reload: () => setAttempt((count) => count + 1),
  }
}
