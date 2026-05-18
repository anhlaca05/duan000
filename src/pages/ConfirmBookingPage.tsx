import { useState } from 'react'
import { BookingSummary } from '../components/booking/BookingSummary'
import { PriceDetails } from '../components/booking/PriceDetails'
import { Icon } from '../components/icons/Icon'
import { PageIntro } from '../components/ui/PageIntro'
import { services } from '../data/services'
import type { Navigate } from '../types'
import {
  getSelectedRoom,
  parseServicePrice,
  rememberServiceTotal,
} from '../utils/booking'
import { formatCurrency } from '../utils/currency'

export function ConfirmBookingPage({ navigate }: { navigate: Navigate }) {
  const room = getSelectedRoom()
  const selectableServices = services.filter((service) => service.status === 'Active')
  const [selectedServices, setSelectedServices] = useState<string[]>([])
  const serviceTotal = selectableServices
    .filter((service) => selectedServices.includes(service.name))
    .reduce((total, service) => total + parseServicePrice(service.price), 0)

  const toggleService = (serviceName: string) => {
    setSelectedServices((current) =>
      current.includes(serviceName)
        ? current.filter((name) => name !== serviceName)
        : [...current, serviceName],
    )
  }

  return (
    <main className="page-shell">
      <PageIntro
        eyebrow="Review booking"
        title="Confirm Your Booking"
        copy="Confirm the room, included services, add-ons, and final payment amount."
      />

      <div className="checkout-layout">
        <section className="form-panel">
          <h2>Room Summary</h2>
          <div className="summary-row strong">
            <span>{room.name}</span>
            <strong>{formatCurrency(room.price * 3)}</strong>
          </div>
          <div className="mini-room">
            <img src={room.image} alt={room.name} />
            <div>
              <p>{room.location}</p>
              <span>Oct 10 - Oct 13, 2026</span>
              <span>{room.guests}, 3 nights</span>
            </div>
          </div>

          <h2>Optional Services</h2>
          <div className="add-on-grid">
            {selectableServices.map((service) => (
              <label className="add-on-card" key={service.name}>
                <input
                  checked={selectedServices.includes(service.name)}
                  type="checkbox"
                  onChange={() => toggleService(service.name)}
                />
                <span className="icon-tile">
                  <Icon name={service.icon} />
                </span>
                <strong>{service.name}</strong>
                <small>{service.price}</small>
              </label>
            ))}
          </div>

          <h2>Price Details</h2>
          <PriceDetails room={room} serviceTotal={serviceTotal} />
          <button
            className="primary-button full-width"
            type="button"
            onClick={() => {
              rememberServiceTotal(serviceTotal)
              navigate('payment')
            }}
          >
            Proceed to Payment
          </button>
        </section>
        <BookingSummary
          room={room}
          buttonLabel="Proceed to Payment"
          serviceTotal={serviceTotal}
          onButtonClick={() => {
            rememberServiceTotal(serviceTotal)
            navigate('payment')
          }}
        />
      </div>
    </main>
  )
}
