import React, { useState } from 'react';
import { Calendar, Clock, Users, ChefHat } from 'lucide-react';

function BookingPage() {
  const [bookingData, setBookingData] = useState({
    date: '',
    time: '',
    guests: '2',
    occasion: 'Birthday'
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleBookingSubmit = () => {
    if (bookingData.date && bookingData.time) {
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setBookingData({ date: '', time: '', guests: '2', occasion: 'Birthday' });
      }, 3000);
    }
  };

  return (
    <div className="booking-page-wrapper" style={{ minHeight: '80vh', padding: '2rem 0' }}>
      <div className="booking-container">
        <h1 style={{ marginBottom: '0.5rem' }}>Reserve a Table</h1>
        <p className="booking-description">Book your dining experience at Little Lemon</p>
                {isSubmitted ? (
          <div className="success-message">
            <div className="success-icon">✓</div>
            <h2>Booking Confirmed!</h2>
            <p>We look forward to serving you at Little Lemon.</p>
          </div>
        ) : (
          <div className="booking-form">
            <div className="form-group">
              <label><Calendar size={20} /> Choose Date</label>
              <input
                type="date"
                value={bookingData.date}
                onChange={(e) => setBookingData({...bookingData, date: e.target.value})}
                required
              />
            </div>

            <div className="form-group">
              <label><Clock size={20} /> Choose Time</label>
              <select
                value={bookingData.time}
                onChange={(e) => setBookingData({...bookingData, time: e.target.value})}
                required
              >
                <option value="">Select a time</option>
                <option value="17:00">5:00 PM</option>
                <option value="18:00">6:00 PM</option>
                <option value="19:00">7:00 PM</option>
                <option value="20:00">8:00 PM</option>
                <option value="21:00">9:00 PM</option>
                <option value="22:00">10:00 PM</option>
              </select>
            </div>

            <div className="form-group">
              <label><Users size={20} /> Number of Guests</label>
              <select
                value={bookingData.guests}
                onChange={(e) => setBookingData({...bookingData, guests: e.target.value})}
              >
                {[1,2,3,4,5,6,7,8,9,10].map(num => (
                  <option key={num} value={num}>{num} {num === 1 ? 'Guest' : 'Guests'}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label><ChefHat size={20} /> Occasion</label>
              <select
                value={bookingData.occasion}
                onChange={(e) => setBookingData({...bookingData, occasion: e.target.value})}
              >
                <option value="Birthday">Birthday</option>
                <option value="Anniversary">Anniversary</option>
                <option value="Business">Business</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <button onClick={handleBookingSubmit} className="btn-primary btn-full-width">
              Make Your Reservation
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default BookingPage; 