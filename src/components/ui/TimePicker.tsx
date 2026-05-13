import React, { useState } from 'react';
import TimeElement from './TimeElement';
import './TimePicker.css';

export type TimePickerProps = {
  className?: string;
  hours?: string[];
  minutes?: string[];
  selectedHour?: string;
  selectedMinute?: string;
  onHourChange?: (hour: string) => void;
  onMinuteChange?: (minute: string) => void;
};

export default function TimePicker({
  className,
  hours = ['00', '01', '02', '03', '04', '05', '06'],
  minutes = ['00', '01', '02', '03', '04', '05', '06'],
  selectedHour,
  selectedMinute,
  onHourChange,
  onMinuteChange,
}: TimePickerProps) {
  const [internalSelectedHour, setInternalSelectedHour] = useState<string>(hours[0]);
  const [internalSelectedMinute, setInternalSelectedMinute] = useState<string>(minutes[0]);

  const currentSelectedHour = selectedHour ?? internalSelectedHour;
  const currentSelectedMinute = selectedMinute ?? internalSelectedMinute;

  const handleHourClick = (hour: string) => {
    setInternalSelectedHour(hour);
    onHourChange?.(hour);
  };

  const handleMinuteClick = (minute: string) => {
    setInternalSelectedMinute(minute);
    onMinuteChange?.(minute);
  };

  return (
    <div className={`time-picker ${className || ''}`}>
      <div className="time-picker__content">
        <div className="time-picker__column">
          {hours.map((hour) => (
            <TimeElement
              key={hour}
              value={hour}
              select={currentSelectedHour === hour}
              onClick={() => handleHourClick(hour)}
            />
          ))}
        </div>
        <div className="time-picker__column">
          {minutes.map((minute) => (
            <TimeElement
              key={minute}
              value={minute}
              select={currentSelectedMinute === minute}
              onClick={() => handleMinuteClick(minute)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
