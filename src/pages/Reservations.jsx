import React, { useState, useEffect } from 'react';
import {
  Calendar,
  Clock,
  Users,
  CheckCircle2,
  AlertCircle,
  Info,
  Trash2,
  Sparkles,
} from 'lucide-react';
import { Button } from '../components/Button';
import './Reservations.css';

const RESERVATION_STORAGE_KEY = 'saffron_vine_demo_reservations_v1';

const TIME_SLOTS = [
  '11:30 AM',
  '12:00 PM',
  '12:30 PM',
  '1:00 PM',
  '1:30 PM',
  '2:00 PM',
  '6:00 PM',
  '6:30 PM',
  '7:00 PM',
  '7:30 PM',
  '8:00 PM',
  '8:30 PM',
  '9:00 PM',
  '9:30 PM',
];

export const Reservations = () => {
  const getTodayDateString = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const todayStr = getTodayDateString();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState(todayStr);
  const [time, setTime] = useState('7:30 PM');
  const [guests, setGuests] = useState('2 Guests');
  const [seatingArea, setSeatingArea] = useState('Main Arch Dining Room');
  const [specialRequests, setSpecialRequests] = useState('');

  const [errors, setErrors] = useState({});
  const [submittedReservation, setSubmittedReservation] = useState(null);

  const [savedReservations, setSavedReservations] = useState(() => {
    try {
      const raw = localStorage.getItem(RESERVATION_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(
        RESERVATION_STORAGE_KEY,
        JSON.stringify(savedReservations)
      );
    } catch {
      // Ignore storage errors
    }
  }, [savedReservations]);

  const validateForm = () => {
    const newErrors = {};

    if (!name.trim() || name.trim().length < 2) {
      newErrors.name = 'Please enter your full name (at least 2 characters).';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailRegex.test(email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    const cleanPhone = phone.replace(/[\s\-()]/g, '');
    if (!cleanPhone || cleanPhone.length < 7 || !/^\+?[0-9]+$/.test(cleanPhone)) {
      newErrors.phone = 'Please enter a valid contact phone number (at least 7 digits).';
    }

    if (!date) {
      newErrors.date = 'Please select a reservation date.';
    } else if (date < todayStr) {
      newErrors.date = 'Reservation date cannot be in the past. Please choose today or a future date.';
    }

    if (!time) {
      newErrors.time = 'Please select a preferred dining time.';
    }

    if (!guests) {
      newErrors.guests = 'Please specify the number of guests.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const newBooking = {
      id: `RES-${Math.floor(100000 + Math.random() * 900000)}`,
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      date,
      time,
      guests,
      seatingArea,
      specialRequests: specialRequests.trim(),
      createdAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setSubmittedReservation(newBooking);
    setSavedReservations((prev) => [newBooking, ...prev]);
    setSpecialRequests('');
  };

  const removeReservation = (id) => {
    setSavedReservations((prev) => prev.filter((item) => item.id !== id));
    if (submittedReservation?.id === id) {
      setSubmittedReservation(null);
    }
  };

  return (
    <div className="reservations-page">
      <section className="reservations-header">
        <div className="restaurant-container">
          <div className="max-w-2xl">
            <div className="caption-type text-[#FBBF24] font-semibold mb-2">
              Table Reservations · Fast &amp; Easy Booking
            </div>
            <h1 className="heading-h1 text-[#FFF7ED] mb-3">
              Book Your Table
            </h1>
            <p className="text-[15px] leading-[1.65] text-[#FFF7ED]/85">
              Lock in your spot for a lively dinner, weekend family feast, or group hangout.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="restaurant-container">
          <div className="mb-8 p-4 rounded-[8px] bg-[#FFFFFF] border border-[#FED7AA] flex items-start gap-3">
            <Info className="w-5 h-5 text-[#F97316] shrink-0 mt-0.5" />
            <div className="text-[13.5px] text-[#292524]">
              <strong>Demonstration Reservation System:</strong> Reservations submitted on this page are interactive frontend demo submissions stored locally in your browser (<code className="text-[#DC2626]">localStorage</code>) and are not sent to a live restaurant booking server.
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#FED7AA] rounded-[10px] shadow-xs p-6 md:p-8">
              <h2 className="heading-h3 text-[#292524] mb-2">
                Table Booking Details
              </h2>
              <p className="text-secondary-copy mb-6">
                Complete the form below to reserve your preferred date, seating time, and party size.
              </p>

              {submittedReservation && (
                <div
                  role="alert"
                  className="mb-6 p-5 rounded-[10px] bg-[#16A34A]/10 border border-[#16A34A]/40 text-[#292524]"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <div className="text-[15px] font-bold text-[#16A34A] mb-1">
                        Demo Reservation Confirmed ({submittedReservation.id})
                      </div>
                      <p className="text-[13.5px] text-[#292524] mb-2">
                        Thank you, <strong>{submittedReservation.name}</strong>! Your demonstration table request for{' '}
                        <strong>{submittedReservation.guests}</strong> on{' '}
                        <strong>{submittedReservation.date}</strong> at{' '}
                        <strong>{submittedReservation.time}</strong> ({submittedReservation.seatingArea}) has been saved to your browser.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSubmittedReservation(null)}
                        className="text-[12px] font-semibold text-[#DC2626] underline cursor-pointer"
                      >
                        Book another table
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="res-name" className="block form-label-type mb-1.5">
                      Customer Name <span className="text-[#DC2626]">*</span>
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors({ ...errors, name: '' });
                      }}
                      placeholder="e.g. Aarav Sharma"
                      className={`w-full px-3.5 py-2.5 rounded-[8px] border bg-white form-input-type text-[#292524] ${
                        errors.name ? 'border-[#DC2626]' : 'border-[#FED7AA]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1 text-[12px] text-[#DC2626] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="res-email" className="block form-label-type mb-1.5">
                      Email Address <span className="text-[#DC2626]">*</span>
                    </label>
                    <input
                      id="res-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors({ ...errors, email: '' });
                      }}
                      placeholder="guest@example.com"
                      className={`w-full px-3.5 py-2.5 rounded-[8px] border bg-white form-input-type text-[#292524] ${
                        errors.email ? 'border-[#DC2626]' : 'border-[#FED7AA]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1 text-[12px] text-[#DC2626] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="res-phone" className="block form-label-type mb-1.5">
                      Phone Number <span className="text-[#DC2626]">*</span>
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors({ ...errors, phone: '' });
                      }}
                      placeholder="+91 98765 43210"
                      className={`w-full px-3.5 py-2.5 rounded-[8px] border bg-white form-input-type text-[#292524] ${
                        errors.phone ? 'border-[#DC2626]' : 'border-[#FED7AA]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1 text-[12px] text-[#DC2626] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="res-guests" className="block form-label-type mb-1.5">
                      Number of Guests <span className="text-[#DC2626]">*</span>
                    </label>
                    <select
                      id="res-guests"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-[8px] border border-[#FED7AA] bg-white form-input-type text-[#292524]"
                    >
                      {[
                        '1 Guest',
                        '2 Guests',
                        '3 Guests',
                        '4 Guests',
                        '5 Guests',
                        '6 Guests',
                        '7 Guests',
                        '8+ Guests (Large Party)',
                      ].map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label htmlFor="res-date" className="block form-label-type mb-1.5">
                      Reservation Date <span className="text-[#DC2626]">*</span>
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      min={todayStr}
                      value={date}
                      onChange={(e) => {
                        setDate(e.target.value);
                        if (errors.date) setErrors({ ...errors, date: '' });
                      }}
                      className={`w-full px-3.5 py-2.5 rounded-[8px] border bg-white form-input-type text-[#292524] ${
                        errors.date ? 'border-[#DC2626]' : 'border-[#FED7AA]'
                      }`}
                    />
                    {errors.date && (
                      <p className="mt-1 text-[12px] text-[#DC2626] flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.date}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="res-time" className="block form-label-type mb-1.5">
                      Reservation Time <span className="text-[#DC2626]">*</span>
                    </label>
                    <select
                      id="res-time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-[8px] border border-[#FED7AA] bg-white form-input-type text-[#292524]"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="res-seating" className="block form-label-type mb-1.5">
                      Preferred Seating
                    </label>
                    <select
                      id="res-seating"
                      value={seatingArea}
                      onChange={(e) => setSeatingArea(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-[8px] border border-[#FED7AA] bg-white form-input-type text-[#292524]"
                    >
                      <option value="Main Arch Dining Room">Main Arch Dining Room</option>
                      <option value="Velvet Banquette Booth">Plush Booth Seating</option>
                      <option value="Chef's Open Kitchen Counter">Express Flame Counter</option>
                      <option value="Private Celebration Alcove">Group Feast Lounge</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="res-requests" className="block form-label-type mb-1.5">
                    Special Requests &amp; Dietary Notes (Optional)
                  </label>
                  <textarea
                    id="res-requests"
                    rows={3}
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    placeholder="Allergies, birthday celebration, high chair needed, spice preference..."
                    className="w-full px-3.5 py-2.5 rounded-[8px] border border-[#FED7AA] bg-white form-input-type text-[#292524]"
                  />
                </div>

                <div className="pt-2">
                  <Button type="submit" variant="primary" size="lg" fullWidth>
                    <Calendar className="w-4 h-4" />
                    <span>Confirm Demo Table Reservation</span>
                  </Button>
                </div>
              </form>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-[#FFFFFF] border border-[#FED7AA] rounded-[10px] shadow-xs p-6 md:p-7 space-y-5">
                <h3 className="heading-h4 text-[#292524]">
                  Dining Hours &amp; Hospitality Notes
                </h3>

                <div className="space-y-3.5 text-[14px]">
                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#F97316] shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold text-[#292524]">Daily Kitchen Hours</div>
                      <p className="text-[#57534E] text-[13px]">
                        Monday – Thursday: 11:00 AM – 10:30 PM
                        <br />
                        Friday – Sunday: 11:00 AM – 11:30 PM
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Users className="w-4 h-4 text-[#F97316] shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold text-[#292524]">Group Feasts &amp; Parties</div>
                      <p className="text-[#57534E] text-[13px]">
                        Our Group Feast Lounge accommodates 8 to 18 guests with shareable combo platters.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Sparkles className="w-4 h-4 text-[#F97316] shrink-0 mt-1" />
                    <div>
                      <div className="font-semibold text-[#292524]">Dietary &amp; Spice Customization</div>
                      <p className="text-[#57534E] text-[13px]">
                        Let us know any nut, dairy, or gluten sensitivities so our kitchen can prep your meal safely.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#FFFFFF] border border-[#FED7AA] rounded-[10px] shadow-xs p-6 md:p-7">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h3 className="heading-h4 text-[#292524]">
                    Your Saved Demo Bookings ({savedReservations.length})
                  </h3>
                  {savedReservations.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setSavedReservations([]);
                        setSubmittedReservation(null);
                      }}
                      className="text-[12px] font-semibold text-[#DC2626] hover:underline cursor-pointer"
                    >
                      Clear All
                    </button>
                  )}
                </div>

                {savedReservations.length === 0 ? (
                  <p className="text-[13.5px] text-[#57534E]">
                    No demo reservations saved in this browser yet. Submit the form to preview your booking card here.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {savedReservations.map((booking) => (
                      <div
                        key={booking.id}
                        className="p-3.5 rounded-[8px] bg-[#FFF7ED] border border-[#FED7AA] flex items-start justify-between gap-3"
                      >
                        <div className="text-[13px]">
                          <div className="font-semibold text-[#292524]">
                            {booking.name} · <span className="text-[#DC2626]">{booking.guests}</span>
                          </div>
                          <div className="text-[#57534E] mt-0.5">
                            {booking.date} at {booking.time} · {booking.seatingArea}
                          </div>
                          {booking.specialRequests && (
                            <div className="text-[12px] text-[#F97316] font-medium mt-1">
                              Note: “{booking.specialRequests}”
                            </div>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => removeReservation(booking.id)}
                          className="p-1.5 text-[#57534E] hover:text-[#DC2626] rounded-[6px] transition-colors cursor-pointer"
                          aria-label={`Cancel demo reservation for ${booking.name}`}
                          title="Cancel demo reservation"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Reservations;
