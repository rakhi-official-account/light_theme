import React, { useState } from 'react';
import { Calendar, User, Package, Check } from 'lucide-react';

const PACKAGES = [
  { id: 'silence', name: 'Absolute Silence Retreat', nights: 3, price: 1450, features: ['Hinoki onsen thermal access', 'Morning silent valley guides', 'All wood-fired plant based meals'] },
  { id: 'elements', name: 'The Elements Passage', nights: 5, price: 2300, features: ['Exclusive Moss Loft access', 'Local estate roasting tour', 'Private chef multi-course dinner'] },
  { id: 'cosmos', name: 'Solitary Cosmic Stay', nights: 7, price: 3400, features: ['Whole sanctuary exclusivity', 'Telescopic stargazing expert', 'Helicopter transfer coordinates'] }
];

export default function Chapter09_Booking() {
  const [selectedPkg, setSelectedPkg] = useState(PACKAGES[0]);
  const [checkIn, setCheckIn] = useState(12);
  const [checkOut, setCheckOut] = useState(15);
  const [guests, setGuests] = useState(2);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', note: '' });

  const handleDayClick = (day) => {
    // Basic mock range selection logic
    if (day < 6) return; // Disabled past days for mock realism
    if (!checkIn || (checkIn && checkOut)) {
      setCheckIn(day);
      setCheckOut(null);
    } else if (day > checkIn) {
      setCheckOut(day);
    } else {
      setCheckIn(day);
      setCheckOut(null);
    }
  };

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email) {
      alert("Please fill in your name and email.");
      return;
    }
    setBookingSuccess(true);
  };

  // Render mock month days
  const renderCalendarDays = () => {
    const totalDays = 31;
    const offset = 4; // Start month on Thursday
    const days = [];

    // Empty spots for calendar offset
    for (let i = 0; i < offset; i++) {
      days.push(<div key={`empty-${i}`} className="calendar-day disabled" />);
    }

    for (let day = 1; day <= totalDays; day++) {
      const isPast = day < 6;
      const isSelectedStart = checkIn === day;
      const isSelectedEnd = checkOut === day;
      const isInRange = checkIn && checkOut && day > checkIn && day < checkOut;
      
      let dayClass = 'calendar-day';
      if (isPast) dayClass += ' disabled';
      if (isSelectedStart || isSelectedEnd) dayClass += ' selected';
      if (isInRange) dayClass += ' range-mid';

      days.push(
        <button
          key={`day-${day}`}
          type="button"
          disabled={isPast}
          onClick={() => handleDayClick(day)}
          className={`${dayClass} clickable`}
        >
          {day}
        </button>
      );
    }
    return days;
  };

  return (
    <div 
      id="chapter-09" 
      className="chapter-container d-flex align-items-center justify-content-center py-5 px-4"
      style={{ backgroundColor: 'var(--surface-color)', minHeight: '110vh' }}
    >
      <div className="container">
        
        {/* Success Splash Screen */}
        {bookingSuccess ? (
          <div className="row justify-content-center">
            <div className="col-lg-7 text-center glass-panel p-5" style={{ border: '1px solid var(--accent-color)' }}>
              <div 
                className="mx-auto mb-4 d-flex align-items-center justify-content-center"
                style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  border: '1px solid var(--accent-color)',
                  color: 'var(--accent-color)'
                }}
              >
                <Check size={28} />
              </div>
              <h2 className="display-6 text-uppercase mb-3" style={{ fontWeight: 300, letterSpacing: '0.1em' }}>
                Sanctuary Reserved
              </h2>
              <p className="chapter-desc mx-auto mb-4" style={{ fontSize: '1rem', color: 'var(--text-color)' }}>
                Thank you, <strong>{form.name}</strong>. An elegant, hand-written reservation proposal has been sent to <strong>{form.email}</strong>. A private guest relations advisor will contact you shortly to coordinate arrival logistics.
              </p>
              <button 
                onClick={() => { setBookingSuccess(false); setForm({ name: '', email: '', note: '' }); }}
                className="btn-escape clickable"
                style={{ fontSize: '0.75rem', padding: '0.8rem 2rem' }}
              >
                Make Another Request
              </button>
            </div>
          </div>
        ) : (
          <div className="row g-5 align-items-stretch">
            
            {/* Left side: Package and Calendar Selection */}
            <div className="col-lg-7 text-start">
              <span className="chapter-number">Chapter 09 / Escape Registry</span>
              <h2 className="display-4 text-uppercase mb-5" style={{ fontWeight: 300, letterSpacing: '0.15em' }}>
                Reserve Your Escape
              </h2>

              {/* Package Selectors */}
              <div className="mb-5">
                <span className="d-block text-muted text-uppercase mb-3" style={{ fontSize: '0.7rem', letterSpacing: '0.15em' }}>
                  Select Package Experience
                </span>
                <div className="d-flex flex-column gap-3">
                  {PACKAGES.map((pkg) => (
                    <div
                      key={pkg.id}
                      onClick={() => setSelectedPkg(pkg)}
                      className={`glass-panel p-4 clickable d-flex justify-content-between align-items-center ${selectedPkg.id === pkg.id ? 'border-accent' : ''}`}
                      style={{
                        borderColor: selectedPkg.id === pkg.id ? 'var(--accent-color)' : 'var(--border-color)',
                        transition: 'var(--transition-fast)'
                      }}
                    >
                      <div>
                        <div className="d-flex align-items-center gap-3">
                          <Package size={16} style={{ color: selectedPkg.id === pkg.id ? 'var(--accent-color)' : 'var(--text-secondary)' }} />
                          <h4 className="h5 text-uppercase m-0" style={{ fontWeight: 400, fontSize: '0.95rem', letterSpacing: '0.1em' }}>
                            {pkg.name}
                          </h4>
                        </div>
                        <p className="m-0 mt-2 text-muted" style={{ fontSize: '0.75rem' }}>
                          Includes: {pkg.features.join(' • ')}
                        </p>
                      </div>
                      <div className="text-end">
                        <span className="d-block font-display" style={{ fontSize: '1.25rem', color: 'var(--accent-color)' }}>
                          ${pkg.price}
                        </span>
                        <span className="text-muted" style={{ fontSize: '0.65rem', textTransform: 'uppercase' }}>
                          {pkg.nights} Nights Stay
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Calendar Module */}
              <div>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className="text-muted text-uppercase" style={{ fontSize: '0.7rem', letterSpacing: '0.15em' }}>
                    Select Sanctuary Window (July 2026)
                  </span>
                  {checkIn && (
                    <span style={{ fontSize: '0.75rem', color: 'var(--accent-color)', letterSpacing: '0.1em' }}>
                      Selected: {checkIn} {checkOut ? `to ${checkOut}` : '(Choose check-out)'} July
                    </span>
                  )}
                </div>

                <div className="glass-panel p-4">
                  {/* Calendar Header weekdays */}
                  <div className="luxury-calendar-grid border-bottom pb-2 mb-3" style={{ borderColor: 'var(--border-color)' }}>
                    <div className="calendar-header-day">Mon</div>
                    <div className="calendar-header-day">Tue</div>
                    <div className="calendar-header-day">Wed</div>
                    <div className="calendar-header-day">Thu</div>
                    <div className="calendar-header-day">Fri</div>
                    <div className="calendar-header-day">Sat</div>
                    <div className="calendar-header-day">Sun</div>
                  </div>
                  {/* Calendar Days */}
                  <div className="luxury-calendar-grid">
                    {renderCalendarDays()}
                  </div>
                </div>
              </div>

            </div>

            {/* Right side: Contact submission form */}
            <div className="col-lg-5 text-start">
              <form onSubmit={handleInquirySubmit} className="glass-panel p-4 p-md-5 h-100 d-flex flex-column justify-content-between" style={{ borderColor: 'var(--border-color)' }}>
                <div>
                  <h3 className="h4 text-uppercase mb-4" style={{ fontWeight: 300, letterSpacing: '0.1em' }}>
                    Request Details
                  </h3>

                  <div className="mb-4">
                    <label className="text-muted text-uppercase mb-2 d-block" style={{ fontSize: '0.65rem', letterSpacing: '0.15em' }}>Full Name</label>
                    <div className="position-relative">
                      <input 
                        type="text" 
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-100 bg-transparent text-dark border-0 border-bottom p-2 clickable"
                        style={{ borderBottom: '1px solid var(--border-color) !important', fontSize: '0.9rem', outline: 'none' }}
                        placeholder="e.g. Gabriel Oak"
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="text-muted text-uppercase mb-2 d-block" style={{ fontSize: '0.65rem', letterSpacing: '0.15em' }}>Digital Coordinates (Email)</label>
                    <div className="position-relative">
                      <input 
                        type="email" 
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-100 bg-transparent text-dark border-0 border-bottom p-2 clickable"
                        style={{ borderBottom: '1px solid var(--border-color) !important', fontSize: '0.9rem', outline: 'none' }}
                        placeholder="e.g. gabriel@oakwood.com"
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="text-muted text-uppercase mb-2 d-block" style={{ fontSize: '0.65rem', letterSpacing: '0.15em' }}>Guests</label>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-100 bg-transparent text-dark border-0 border-bottom p-2 clickable"
                      style={{ borderBottom: '1px solid var(--border-color) !important', fontSize: '0.9rem', outline: 'none', appearance: 'none' }}
                    >
                      <option value="1" style={{ background: '#FFFFFF', color: 'var(--text-color)' }}>1 Escapee</option>
                      <option value="2" style={{ background: '#FFFFFF', color: 'var(--text-color)' }}>2 Escapees (Standard)</option>
                      <option value="3" style={{ background: '#FFFFFF', color: 'var(--text-color)' }}>3 Escapees (Private Suite)</option>
                    </select>
                  </div>

                  <div className="mb-4">
                    <label className="text-muted text-uppercase mb-2 d-block" style={{ fontSize: '0.65rem', letterSpacing: '0.15em' }}>Special Notes or Silent Directives</label>
                    <textarea 
                      rows="3"
                      value={form.note}
                      onChange={(e) => setForm({ ...form, note: e.target.value })}
                      className="w-100 bg-transparent text-dark border-0 border-bottom p-2 clickable"
                      style={{ borderBottom: '1px solid var(--border-color) !important', fontSize: '0.9rem', outline: 'none', resize: 'none' }}
                      placeholder="Specify sensory requests, dietary coordinates, or transfer timings..."
                    />
                  </div>
                </div>

                <div className="mt-5 text-center">
                  <button
                    type="submit"
                    className="btn-escape clickable w-100"
                    style={{ border: '1px solid var(--accent-color)' }}
                  >
                    Request Sanctuary Reservation
                  </button>
                  <span className="d-block text-muted mt-3" style={{ fontSize: '0.6rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    Reservation is subject to verification of silence compliance.
                  </span>
                </div>
              </form>
            </div>

          </div>
        )}

      </div>

      <style>{`
        .border-accent {
          border-color: var(--accent-color) !important;
        }
      `}</style>
    </div>
  );
}
