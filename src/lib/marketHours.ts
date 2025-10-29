/**
 * Market Hours Utility
 * Determines if US stock markets (NYSE, NASDAQ) are currently open
 */

// US Market Holidays 2024-2025 (add more years as needed)
const MARKET_HOLIDAYS = [
  // 2024
  '2024-01-01', // New Year's Day
  '2024-01-15', // MLK Jr. Day
  '2024-02-19', // Presidents Day
  '2024-03-29', // Good Friday
  '2024-05-27', // Memorial Day
  '2024-06-19', // Juneteenth
  '2024-07-04', // Independence Day
  '2024-09-02', // Labor Day
  '2024-11-28', // Thanksgiving
  '2024-12-25', // Christmas

  // 2025
  '2025-01-01', // New Year's Day
  '2025-01-20', // MLK Jr. Day
  '2025-02-17', // Presidents Day
  '2025-04-18', // Good Friday
  '2025-05-26', // Memorial Day
  '2025-06-19', // Juneteenth
  '2025-07-04', // Independence Day
  '2025-09-01', // Labor Day
  '2025-11-27', // Thanksgiving
  '2025-12-25', // Christmas
];

// Early close days (1:00 PM ET) - Day before certain holidays
const EARLY_CLOSE_DAYS = [
  '2024-07-03', // Day before July 4th
  '2024-11-29', // Black Friday
  '2024-12-24', // Christmas Eve
  '2025-07-03',
  '2025-11-28',
  '2025-12-24',
];

export interface MarketStatus {
  isOpen: boolean;
  nextOpen: Date | null;
  nextClose: Date | null;
  reason?: string;
}

/**
 * Get current time in ET timezone
 */
function getETTime(): Date {
  // Get current time in ET
  const now = new Date();
  const etTime = new Date(
    now.toLocaleString('en-US', { timeZone: 'America/New_York' })
  );
  return etTime;
}

/**
 * Format date as YYYY-MM-DD
 */
function formatDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Check if given date is a market holiday
 */
function isMarketHoliday(date: Date): boolean {
  const dateStr = formatDate(date);
  return MARKET_HOLIDAYS.includes(dateStr);
}

/**
 * Check if given date is an early close day
 */
function isEarlyCloseDay(date: Date): boolean {
  const dateStr = formatDate(date);
  return EARLY_CLOSE_DAYS.includes(dateStr);
}

/**
 * Check if the market is currently open
 */
export function isMarketOpen(): MarketStatus {
  const etTime = getETTime();
  const dayOfWeek = etTime.getDay(); // 0 = Sunday, 6 = Saturday
  const hours = etTime.getHours();
  const minutes = etTime.getMinutes();
  const currentTime = hours * 60 + minutes; // Convert to minutes since midnight

  // Check if it's a weekend
  if (dayOfWeek === 0) {
    return {
      isOpen: false,
      nextOpen: getNextMarketOpen(etTime),
      nextClose: null,
      reason: 'Closed on Sundays',
    };
  }

  if (dayOfWeek === 6) {
    return {
      isOpen: false,
      nextOpen: getNextMarketOpen(etTime),
      nextClose: null,
      reason: 'Closed on Saturdays',
    };
  }

  // Check if it's a market holiday
  if (isMarketHoliday(etTime)) {
    const holidayName = getHolidayName(etTime);
    return {
      isOpen: false,
      nextOpen: getNextMarketOpen(etTime),
      nextClose: null,
      reason: `Closed for ${holidayName}`,
    };
  }

  // Market hours: 9:30 AM - 4:00 PM ET
  const marketOpen = 9 * 60 + 30; // 9:30 AM = 570 minutes
  const marketClose = isEarlyCloseDay(etTime) ? 13 * 60 : 16 * 60; // 1:00 PM or 4:00 PM

  // Check if market is open
  if (currentTime >= marketOpen && currentTime < marketClose) {
    return {
      isOpen: true,
      nextOpen: null,
      nextClose: getMarketClose(etTime),
      reason: isEarlyCloseDay(etTime) ? 'Early close at 1:00 PM ET' : undefined,
    };
  }

  // Market is closed (before open or after close)
  if (currentTime < marketOpen) {
    return {
      isOpen: false,
      nextOpen: getMarketOpen(etTime),
      nextClose: null,
      reason: 'Pre-market hours',
    };
  }

  return {
    isOpen: false,
    nextOpen: getNextMarketOpen(etTime),
    nextClose: null,
    reason: 'After-market hours',
  };
}

/**
 * Get the next market open time
 */
function getNextMarketOpen(currentET: Date): Date {
  const nextDay = new Date(currentET);
  nextDay.setDate(nextDay.getDate() + 1);
  nextDay.setHours(9, 30, 0, 0); // 9:30 AM

  // Skip weekends and holidays
  while (
    nextDay.getDay() === 0 ||
    nextDay.getDay() === 6 ||
    isMarketHoliday(nextDay)
  ) {
    nextDay.setDate(nextDay.getDate() + 1);
  }

  return nextDay;
}

/**
 * Get today's market close time
 */
function getMarketClose(currentET: Date): Date {
  const closeTime = new Date(currentET);
  if (isEarlyCloseDay(currentET)) {
    closeTime.setHours(13, 0, 0, 0); // 1:00 PM
  } else {
    closeTime.setHours(16, 0, 0, 0); // 4:00 PM
  }
  return closeTime;
}

/**
 * Get today's market open time
 */
function getMarketOpen(currentET: Date): Date {
  const openTime = new Date(currentET);
  openTime.setHours(9, 30, 0, 0); // 9:30 AM
  return openTime;
}

/**
 * Get holiday name for a date
 */
function getHolidayName(date: Date): string {
  const dateStr = formatDate(date);
  const holidays: { [key: string]: string } = {
    '01-01': "New Year's Day",
    '01-15': 'Martin Luther King Jr. Day',
    '01-20': 'Martin Luther King Jr. Day',
    '02-17': "Presidents' Day",
    '02-19': "Presidents' Day",
    '03-29': 'Good Friday',
    '04-18': 'Good Friday',
    '05-26': 'Memorial Day',
    '05-27': 'Memorial Day',
    '06-19': 'Juneteenth',
    '07-04': 'Independence Day',
    '09-01': 'Labor Day',
    '09-02': 'Labor Day',
    '11-27': 'Thanksgiving',
    '11-28': 'Thanksgiving',
    '12-25': 'Christmas',
  };

  const monthDay = dateStr.slice(5); // Get MM-DD
  return holidays[monthDay] || 'Market Holiday';
}

/**
 * Format time remaining until market opens/closes
 */
export function getTimeUntil(targetDate: Date): string {
  const now = getETTime();
  const diff = targetDate.getTime() - now.getTime();

  if (diff <= 0) return 'now';

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  if (hours > 24) {
    const days = Math.floor(hours / 24);
    return `${days} day${days !== 1 ? 's' : ''}`;
  }

  if (hours > 0) {
    return `${hours}h ${minutes}m`;
  }

  return `${minutes}m`;
}

/**
 * Get market status as a formatted string
 */
export function getMarketStatusText(): string {
  const status = isMarketOpen();
  const etTime = getETTime();

  if (status.isOpen) {
    const closeTime = status.nextClose;
    if (closeTime) {
      const timeUntil = getTimeUntil(closeTime);
      return `Open • Closes in ${timeUntil}`;
    }
    return 'Open';
  }

  if (status.reason) {
    if (status.nextOpen) {
      const timeUntil = getTimeUntil(status.nextOpen);
      return `Closed • Opens in ${timeUntil}`;
    }
    return `Closed • ${status.reason}`;
  }

  return 'Closed';
}

/**
 * Get current ET time as formatted string
 */
export function getCurrentETTime(): string {
  const etTime = getETTime();
  return etTime.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone: 'America/New_York',
  });
}
