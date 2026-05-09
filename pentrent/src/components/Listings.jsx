import { useState } from 'react';
import { listings } from '../data';

const Listings = () => {
  const [selectedListing, setSelectedListing] = useState(null);
  const [showPayment, setShowPayment] = useState(false);

  const handlePriceClick = (listing) => {
    setSelectedListing(listing);
    setShowPayment(true);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    // Simulate payment processing
    alert(`Booking confirmed for ${selectedListing.loc}! Payment processing...`);
    closePayment();
  };

  const closePayment = () => {
    setShowPayment(false);
    setSelectedListing(null);
  };

  return (
    <section className="listings-section" id="listings">
      <div className="listings-grid">
        {listings.map((listing, index) => (
          <div key={index} className="card">
            <img src={listing.img} alt={listing.loc} loading="lazy" />
            <div className="card-body">
              <div className="card-loc">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#C9A84C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                <span>{listing.loc}</span>
              </div>
              <div className="card-specs">{listing.specs}</div>
              <span
                className={`badge ${listing.dark ? 'dark' : 'gold'} clickable`}
                onClick={() => handlePriceClick(listing)}
              >
                {listing.price}
              </span>
            </div>
          </div>
        ))}
      </div>
      <div className="view-all-wrap">
        <button className="view-all">View All &rarr;</button>
      </div>

      {showPayment && selectedListing && (
        <div className="payment-modal-overlay" onClick={closePayment}>
          <div className="payment-modal" onClick={(e) => e.stopPropagation()}>
            <div className="payment-header">
              <h3>Book Your Penthouse</h3>
              <button className="close-btn" onClick={closePayment}>×</button>
            </div>
            <div className="payment-content">
              <div className="property-summary">
                <img src={selectedListing.img} alt={selectedListing.loc} />
                <div>
                  <h4>{selectedListing.loc}</h4>
                  <p>{selectedListing.specs}</p>
                  <p className="price">{selectedListing.price}</p>
                </div>
              </div>
              <form className="payment-form" onSubmit={handlePaymentSubmit}>
                <div className="form-row">
                  <input type="text" placeholder="Full Name" required />
                  <input type="email" placeholder="Email" required />
                </div>
                <div className="form-row">
                  <input type="tel" placeholder="Phone" required />
                  <input type="date" required />
                </div>
                <div className="form-row">
                  <select required>
                    <option value="">Payment Method</option>
                    <option value="card">Credit Card</option>
                    <option value="bank">Bank Transfer</option>
                    <option value="paypal">PayPal</option>
                  </select>
                </div>
                <div className="form-row">
                  <input type="text" placeholder="Card Number" />
                  <input type="text" placeholder="MM/YY" />
                  <input type="text" placeholder="CVV" />
                </div>
                <button type="submit" className="pay-btn">Complete Booking</button>
              </form>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Listings;