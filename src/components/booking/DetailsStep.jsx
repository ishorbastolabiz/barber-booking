import { useRef, useState } from 'react'
import { formatPhone } from '../../utils/phone.js'
import ErrorMessage from '../ErrorMessage.jsx'
import FormField from '../FormField.jsx'
import BookingSummary from './BookingSummary.jsx'

function DetailsStep({ choices, customer, isSaving, failure, onChange, onConfirm }) {
  const [errors, setErrors] = useState({})
  const formRef = useRef(null)

  function update(event) {
    const { name, value } = event.target
    onChange({ ...customer, [name]: value })
    setErrors({ ...errors, [name]: undefined })
  }

  function submit(event) {
    event.preventDefault()
    if (isSaving) return
    const customerName = customer.customerName.trim()
    const phone = formatPhone(customer.phone)

    if (customerName && phone) {
      onConfirm({ customerName, phone })
      return
    }
    setErrors({
      customerName: customerName ? undefined : 'Please enter your name.',
      phone: phone ? undefined : 'Please enter a 10-digit phone number.',
    })
    formRef.current.elements[customerName ? 'phone' : 'customerName'].focus()
  }

  return (
    <>
      <h1>Your details</h1>
      <BookingSummary booking={choices} />
      <form ref={formRef} onSubmit={submit} noValidate>
        <FormField
          label="Name"
          name="customerName"
          autoComplete="name"
          maxLength={80}
          value={customer.customerName}
          onChange={update}
          error={errors.customerName}
        />
        <FormField
          label="Phone number"
          name="phone"
          type="tel"
          autoComplete="tel"
          maxLength={30}
          value={customer.phone}
          onChange={update}
          error={errors.phone}
        />
        {failure && <ErrorMessage>{failure}</ErrorMessage>}
        <p className="muted">Demo site for a fictional business.</p>
        <button type="submit" className="btn btn-full" disabled={isSaving}>
          {isSaving ? 'Booking...' : 'Confirm booking'}
        </button>
      </form>
    </>
  )
}

export default DetailsStep
