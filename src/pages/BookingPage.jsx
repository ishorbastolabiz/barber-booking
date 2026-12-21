import { useEffect, useRef, useState } from 'react'
import BackButton from '../components/booking/BackButton.jsx'
import BarberStep from '../components/booking/BarberStep.jsx'
import Confirmation from '../components/booking/Confirmation.jsx'
import DayStep from '../components/booking/DayStep.jsx'
import DetailsStep from '../components/booking/DetailsStep.jsx'
import ProgressBar from '../components/booking/ProgressBar.jsx'
import ServiceStep from '../components/booking/ServiceStep.jsx'
import TimeStep from '../components/booking/TimeStep.jsx'
import { createBooking } from '../data/api.js'

const TOTAL_STEPS = 5
const EMPTY_CHOICES = { serviceId: null, barberId: null, date: null, start: null }
const EMPTY_CUSTOMER = { customerName: '', phone: '' }

const DEFAULT_FAILURE = "We couldn't confirm your booking. Please try again."
// Codes from create_booking in supabase/setup.sql
const FAILURES = {
  TOO_MANY_BOOKINGS: 'This phone number already has the most bookings we take online. Please call the shop to book more.',
  TOO_BUSY: "We can't take more online bookings right now. Please call the shop, or try again in an hour.",
  INVALID_NAME: "That name has characters we can't use. Please type it again.",
}

function BookingPage() {
  const [step, setStep] = useState(1)
  const [choices, setChoices] = useState(EMPTY_CHOICES)
  const [customer, setCustomer] = useState(EMPTY_CUSTOMER)
  const [confirmed, setConfirmed] = useState(null)
  const [slotTaken, setSlotTaken] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [failure, setFailure] = useState(null)

  // On each new step, go to the top and move focus there for screen readers.
  const sectionRef = useRef(null)
  const shownStep = useRef(step)
  useEffect(() => {
    if (shownStep.current === step) return
    shownStep.current = step
    window.scrollTo(0, 0)
    sectionRef.current.focus({ preventScroll: true })
  }, [step])

  function goTo(nextStep) {
    setSlotTaken(false)
    setFailure(null)
    setStep(nextStep)
  }

  // Save a choice and move on. Changing an earlier choice clears the chosen time.
  function choose(field, value) {
    if (choices[field] !== value) {
      setChoices({ ...choices, start: null, [field]: value })
    }
    goTo(step + 1)
  }

  async function confirm(customerDetails) {
    setFailure(null)
    setIsSaving(true)
    try {
      const booking = await createBooking({ ...choices, ...customerDetails })
      if (booking) {
        setConfirmed(booking)
        goTo(6)
      } else {
        setChoices({ ...choices, start: null })
        goTo(4)
        setSlotTaken(true)
      }
    } catch (error) {
      setFailure(FAILURES[error.message] ?? DEFAULT_FAILURE)
    } finally {
      setIsSaving(false)
    }
  }

  function startAgain() {
    setChoices(EMPTY_CHOICES)
    setCustomer(EMPTY_CUSTOMER)
    setConfirmed(null)
    goTo(1)
  }

  return (
    <section ref={sectionRef} tabIndex={-1} className="page">
      {step <= TOTAL_STEPS && <ProgressBar step={step} total={TOTAL_STEPS} />}
      {step > 1 && step <= TOTAL_STEPS && !isSaving && <BackButton onClick={() => goTo(step - 1)} />}

      {step === 1 && (
        <ServiceStep selected={choices.serviceId} onSelect={(id) => choose('serviceId', id)} />
      )}
      {step === 2 && (
        <BarberStep selected={choices.barberId} onSelect={(id) => choose('barberId', id)} />
      )}
      {step === 3 && (
        <DayStep selected={choices.date} onSelect={(date) => choose('date', date)} />
      )}
      {step === 4 && (
        <TimeStep
          choices={choices}
          slotTaken={slotTaken}
          onSelect={(start) => choose('start', start)}
          onChangeDay={() => goTo(3)}
        />
      )}
      {step === 5 && (
        <DetailsStep
          choices={choices}
          customer={customer}
          isSaving={isSaving}
          failure={failure}
          onChange={setCustomer}
          onConfirm={confirm}
        />
      )}
      {step === 6 && <Confirmation booking={confirmed} onBookAnother={startAgain} />}
    </section>
  )
}

export default BookingPage
