import React from 'react';

const TimeSlotPicker = ({ slots, selectedSlot, onSelect }) => {
  return (
    <div className="space-y-2">
      <h3 className="font-medium text-gray-700">Available Time Slots</h3>
      <div className="grid grid-cols-3 gap-2">
        {slots.map(slot => (
          <button
            key={slot}
            onClick={() => onSelect(slot)}
            className={`py-2 px-3 rounded-md text-sm ${
              selectedSlot === slot
                ? 'bg-primary-500 text-white'
                : 'bg-gray-100 hover:bg-gray-200'
            }`}
          >
            {slot}
          </button>
        ))}
      </div>
    </div>
  );
};

export default TimeSlotPicker;