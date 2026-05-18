import { useState } from 'react'
import { BookingSummary } from '../components/booking/BookingSummary'
import { Icon } from '../components/icons/Icon'
import { PageIntro } from '../components/ui/PageIntro'
import type { Navigate } from '../types'
import { getSelectedRoom, getSelectedServiceTotal } from '../utils/booking'
import { handleRouteSubmit } from '../utils/forms'

export function SecurePaymentPage({ navigate }: { navigate: Navigate }) {
  const room = getSelectedRoom()
  const serviceTotal = getSelectedServiceTotal()
  const [paymentMethod, setPaymentMethod] = useState('vietqr')

  return (
    <main className="page-shell">
      <PageIntro
        eyebrow="Checkout"
        title="Secure Payment"
        copy="A payment form with booking context and invoice summary, ready for backend payment APIs."
      />

      <form
        className="checkout-layout"
        onSubmit={(event) => handleRouteSubmit(event, 'success', navigate)}
      >
        <section className="form-panel">
          <h2>Payment Method</h2>
          <div className="payment-tabs">
            <button
              className={paymentMethod === 'vietqr' ? 'active' : ''}
              type="button"
              onClick={() => setPaymentMethod('vietqr')}
            >
              <Icon name="card" />
              VietQR
            </button>
            <button
              className={paymentMethod === 'zalopay' ? 'active' : ''}
              type="button"
              onClick={() => setPaymentMethod('zalopay')}
            >
              <Icon name="shield" />
              ZaloPay
            </button>
            <button
              className={paymentMethod === 'momo' ? 'active' : ''}
              type="button"
              onClick={() => setPaymentMethod('momo')}
            >
              <Icon name="lock" />
              MoMo
            </button>
          </div>
          <div className="payment-method-panel">
            {paymentMethod === 'vietqr' && (
              <>
                <div className="qr-placeholder">VietQR</div>
                <p>Scan QR with your banking app. Backend will replace this placeholder with the generated VietQR payload.</p>
              </>
            )}
            {paymentMethod === 'zalopay' && (
              <p>Continue with ZaloPay. The payment gateway callback should route successful payments to payment-success.</p>
            )}
            {paymentMethod === 'momo' && (
              <p>Continue with MoMo. Failed gateway responses should route to payment-failed.</p>
            )}
          </div>
          <label className="check-row consent-row">
            <input defaultChecked type="checkbox" />
            <span>Save payment preference for future VIP bookings.</span>
          </label>
          <button className="primary-button full-width" type="submit">
            <Icon name="lock" />
            Pay with {paymentMethod === 'vietqr' ? 'VietQR' : paymentMethod === 'zalopay' ? 'ZaloPay' : 'MoMo'}
          </button>
        </section>
        <BookingSummary room={room} buttonLabel="Pay Securely" serviceTotal={serviceTotal} />
      </form>
    </main>
  )
}
