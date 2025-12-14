import React, { useState } from 'react';
import api from '../../utils/api';

const BookingForm = ({ service, selectedDate, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    notes: '',
    timeSlot: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [timeSlots, setTimeSlots] = useState([]);

  React.useEffect(() => {
    if (selectedDate) {
      // Fetch available time slots for selected date
      const fetchTimeSlots = async () => {
        try {
          const response = await api.get(`/bookings/availability/${service.photographerId}?date=${selectedDate.toISOString()}`);
          setTimeSlots(response.data);
        } catch (err) {
          setError('Failed to load available time slots');
        }
      };
      fetchTimeSlots();
    }
  }, [selectedDate, service.photographerId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedDate || !formData.timeSlot) {
      setError('Please select a date and time slot');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const bookingData = {
        serviceId: service.id,
        bookingDate: selectedDate,
        timeSlot: formData.timeSlot,
        customerInfo: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone
        },
        notes: formData.notes
      };

      const response = await api.post('/bookings', bookingData);
      onSuccess(response.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create booking');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <h3 className="text-xl font-bold mb-4">Book {service.title}</h3>
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
            required
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              required
            />
          </div>
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              required
            />
          </div>
        </div>
        {selectedDate && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Selected Date</label>
            <p className="px-3 py-2 bg-gray-100 rounded-md">
              {format(selectedDate, 'MMMM d, yyyy')}
            </p>
          </div>
        )}
        {timeSlots.length > 0 && (
          <div>
            <label htmlFor="timeSlot" className="block text-sm font-medium text-gray-700 mb-1">Time Slot</label>
            <select
              id="timeSlot"
              name="timeSlot"
              value={formData.timeSlot}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
              required
            >
              <option value="">Select a time slot</option>
              {timeSlots.map(slot => (
                <option key={slot} value={slot}>{slot}</option>
              ))}
            </select>
          </div>
        )}
        <div>
          <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">Additional Notes</label>
          <textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows="3"
            className="w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>
        <div className="pt-2">
          <button
            type="submit"
            disabled={loading || !selectedDate || timeSlots.length === 0}
            className="w-full bg-primary-500 text-white py-2 px-4 rounded-md hover:bg-primary-600 disabled:opacity-50"
          >
            {loading ? 'Processing...' : 'Confirm Booking'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default BookingForm;