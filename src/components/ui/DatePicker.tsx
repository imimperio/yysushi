import React from 'react';
import './DatePicker.css';

// ============================================
// TYPES
// ============================================

export type DateElementFontColor = 'Black' | 'Gray' | 'Red';

export interface DateElementProps {
  className?: string;
  fontColor?: DateElementFontColor;
  range?: boolean;
  select?: boolean;
  day?: string;
  onClick?: () => void;
}

export interface WeekdayLabelProps {
  className?: string;
  day?: string;
}

export type NavigationArrowDirection = 'left' | 'right';

export interface NavigationArrowProps {
  className?: string;
  direction?: NavigationArrowDirection;
  onClick?: () => void;
}

export interface DatePickerHeaderProps {
  className?: string;
  month?: string;
  year?: string;
  onPrevious?: () => void;
  onNext?: () => void;
}

export interface DateItem {
  day: string;
  fontColor?: DateElementFontColor;
  select?: boolean;
  range?: boolean;
}

export interface CalendarColumnProps {
  className?: string;
  weekday?: string;
  dates?: DateItem[];
  onDateClick?: (date: DateItem) => void;
}

export interface CalendarData {
  weekday: string;
  dates: DateItem[];
}

export interface DatePickerProps {
  className?: string;
  month?: string;
  year?: string;
  selectedDate?: string;
  onDateSelect?: (date: DateItem) => void;
  onPreviousMonth?: () => void;
  onNextMonth?: () => void;
  calendarData?: CalendarData[];
}

// ============================================
// ICON PLACEHOLDER COMPONENT
// ============================================

interface IconPlaceholderProps {
  className?: string;
  direction?: NavigationArrowDirection;
}

function IconPlaceholder({ className, direction }: IconPlaceholderProps) {
  return (
    <svg
      className={className}
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ transform: direction === 'left' ? 'rotate(180deg)' : 'rotate(0deg)' }}
    >
      <path
        d="M4.5 3L7.5 6L4.5 9"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// ============================================
// DATE ELEMENT COMPONENT
// ============================================

export function DateElement({
  className,
  fontColor = 'Black',
  range = false,
  select = false,
  day = '1',
  onClick
}: DateElementProps) {
  const isBlackAndSelect = fontColor === 'Black' && select;
  const isGray = fontColor === 'Gray';
  const isRed = fontColor === 'Red';
  const isRedAndSelect = isRed && select;
  const isRedAndSelectAndRange = isRedAndSelect && range;

  // Calculate inline styles for colors not available as CSS variables
  const bgColor = isRedAndSelectAndRange
    ? 'var(--color-bg-selected)'
    : isRedAndSelect
      ? '#fab86b'
      : isBlackAndSelect || (isGray && select)
        ? 'var(--color-primary-dark)'
        : 'var(--color-bg-white)';

  const textColor = isRed && !isRedAndSelectAndRange
    ? 'var(--color-error)'
    : isGray && !select
      ? 'var(--color-text-placeholder)'
      : isBlackAndSelect || (isGray && select)
        ? 'var(--color-bg-white)'
        : 'var(--color-text-primary)';

  return (
    <button
      className={`date-element ${className || ''} ${select ? 'selected' : ''} ${isGray && !select ? 'disabled' : ''} ${isRed && !isRedAndSelectAndRange ? 'red-text' : ''} ${isRedAndSelectAndRange ? 'range-selected' : ''}`}
      style={{
        backgroundColor: bgColor,
        color: textColor
      }}
      onClick={onClick}
      aria-selected={select}
      aria-disabled={isGray && !select}
    >
      <span>{day}</span>
    </button>
  );
}

// ============================================
// WEEKDAY LABEL COMPONENT
// ============================================

export function WeekdayLabel({ className, day = 'อา' }: WeekdayLabelProps) {
  return (
    <div className={`weekday-label ${className || ''}`}>
      <span>{day}</span>
    </div>
  );
}

// ============================================
// NAVIGATION ARROW COMPONENT
// ============================================

export function NavigationArrow({
  className,
  direction = 'right',
  onClick
}: NavigationArrowProps) {
  return (
    <button
      className={`navigation-arrow ${className || ''}`}
      onClick={onClick}
      aria-label={direction === 'left' ? 'Previous' : 'Next'}
    >
      <IconPlaceholder direction={direction} />
    </button>
  );
}

// ============================================
// DATE PICKER HEADER COMPONENT
// ============================================

export function DatePickerHeader({
  className,
  month = 'กันยายน',
  year = '2569',
  onPrevious,
  onNext
}: DatePickerHeaderProps) {
  return (
    <div className={`date-picker-header ${className || ''}`}>
      <NavigationArrow direction="left" onClick={onPrevious} />
      <div className="header-month-year">
        <span>{month} {year}</span>
      </div>
      <NavigationArrow direction="right" onClick={onNext} />
    </div>
  );
}

// ============================================
// CALENDAR COLUMN COMPONENT
// ============================================

export function CalendarColumn({
  className,
  weekday,
  dates = [],
  onDateClick
}: CalendarColumnProps) {
  return (
    <div className={`calendar-column ${className || ''}`}>
      {weekday && <WeekdayLabel day={weekday} />}
      {dates.map((date, index) => (
        <DateElement
          key={index}
          day={date.day}
          fontColor={date.fontColor}
          select={date.select}
          range={date.range}
          onClick={() => onDateClick?.(date)}
        />
      ))}
    </div>
  );
}

// ============================================
// DEFAULT CALENDAR DATA
// ============================================

const defaultCalendarData: CalendarData[] = [
  {
    weekday: 'อา',
    dates: [
      { day: '30', fontColor: 'Gray' },
      { day: '6', fontColor: 'Red' },
      { day: '13', fontColor: 'Red' },
      { day: '20', fontColor: 'Red' },
      { day: '27', fontColor: 'Red' }
    ]
  },
  {
    weekday: 'จ',
    dates: [
      { day: '31', fontColor: 'Gray' },
      { day: '7' },
      { day: '14' },
      { day: '21' },
      { day: '28' }
    ]
  },
  {
    weekday: 'อ',
    dates: [
      { day: '1' },
      { day: '8' },
      { day: '15' },
      { day: '22' },
      { day: '29' }
    ]
  },
  {
    weekday: 'พ',
    dates: [
      { day: '2' },
      { day: '9' },
      { day: '16' },
      { day: '23' },
      { day: '30' }
    ]
  },
  {
    weekday: 'พฤ',
    dates: [
      { day: '3' },
      { day: '10' },
      { day: '17' },
      { day: '24' },
      { day: '1', fontColor: 'Gray' }
    ]
  },
  {
    weekday: 'ศ',
    dates: [
      { day: '4' },
      { day: '11' },
      { day: '18' },
      { day: '25' },
      { day: '2', fontColor: 'Gray' }
    ]
  },
  {
    weekday: 'ส',
    dates: [
      { day: '5', fontColor: 'Red' },
      { day: '12', fontColor: 'Red' },
      { day: '19', fontColor: 'Red' },
      { day: '26', fontColor: 'Red' },
      { day: '3', fontColor: 'Gray' }
    ]
  }
];

// ============================================
// MAIN DATE PICKER COMPONENT
// ============================================

export default function DatePicker({
  className,
  month = 'กันยายน',
  year = '2569',
  selectedDate,
  onDateSelect,
  onPreviousMonth,
  onNextMonth,
  calendarData
}: DatePickerProps) {
  const data = calendarData || defaultCalendarData;

  return (
    <div className={`date-picker ${className || ''}`}>
      <DatePickerHeader
        month={month}
        year={year}
        onPrevious={onPreviousMonth}
        onNext={onNextMonth}
      />
      <div className="calendar-grid">
        {data.map((col, index) => (
          <CalendarColumn
            key={index}
            weekday={col.weekday}
            dates={col.dates}
            onDateClick={onDateSelect}
          />
        ))}
      </div>
    </div>
  );
}
