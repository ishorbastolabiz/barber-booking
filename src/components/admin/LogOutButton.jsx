import { useState } from 'react'
import { supabase } from '../../lib/supabase.js'

function LogOutButton() {
  const [hasFailed, setHasFailed] = useState(false)

  async function logOut() {
    // 'local' logs out this browser only, not the owner's other devices or apps.
    const { error } = await supabase.auth.signOut({ scope: 'local' })
    setHasFailed(Boolean(error))
  }

  return (
    <button type="button" className="btn-text" onClick={logOut}>
      {hasFailed ? "Couldn't log out, try again" : 'Log out'}
    </button>
  )
}

export default LogOutButton
