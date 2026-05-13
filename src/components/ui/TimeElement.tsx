import React from 'react';
import './TimePicker.css';

export type TimeElementProps = {
  className?: string;
  select?: boolean;
  value?: string;
  onClick?: () => void;
};

export default function TimeElement({ className, select = false, value = '00', onClick }: TimeElementProps) {
  return (
    <button
      type="button"
      className={`time-element ${select ? 'time-element--selected' : ''} ${className || ''}`}
      onClick={onClick}
      aria-pressed={select}
    >
      <span className="time-element__text">{value}</span>
    </button>
  );
}
