import { Event } from '../types';

// Constants
const WEEKDAY_MAP: { [key: string]: number } = {
    'sunday': 0,
    'monday': 1,
    'tuesday': 2,
    'wednesday': 3,
    'thursday': 4,
    'friday': 5,
    'saturday': 6,
};

const WEEKDAY_RECURRENCES = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

/**
 * Check if recurrence type is a weekday-specific recurrence
 */
function isWeekdayRecurrence(recurrence: Event['recurrence']): boolean {
    return WEEKDAY_RECURRENCES.includes(recurrence);
}

/**
 * Increment date based on recurrence pattern
 */
function incrementDate(date: Date, event: Event): void {
    if (isWeekdayRecurrence(event.recurrence)) {
        // Weekday recurrence: add 7 days
        date.setDate(date.getDate() + 7);
    } else {
        switch (event.recurrence) {
            case 'daily':
                date.setDate(date.getDate() + 1);
                break;
            case 'weekly':
                date.setDate(date.getDate() + 7);
                break;
            case 'custom':
                incrementCustomDate(date, event);
                break;
        }
    }
}

/**
 * Increment date for custom recurrence
 */
function incrementCustomDate(date: Date, event: Event): void {
    const interval = event.recurrenceInterval || 1;

    switch (event.recurrenceUnit) {
        case 'day':
            date.setDate(date.getDate() + interval);
            break;
        case 'week':
            date.setDate(date.getDate() + interval * 7);
            break;
        case 'month':
            date.setMonth(date.getMonth() + interval);
            break;
        case 'year':
            date.setFullYear(date.getFullYear() + interval);
            break;
        default:
            date.setDate(date.getDate() + 1); // Default to daily
    }
}

/**
 * Calculate next occurrence for weekday-specific recurrence
 */
function getNextWeekdayOccurrence(event: Event, now: Date): Date {
    const targetWeekday = WEEKDAY_MAP[event.recurrence];
    const eventDate = new Date(event.datetime);
    const nextDate = new Date(now);

    // Preserve the time from the original event
    nextDate.setHours(eventDate.getHours());
    nextDate.setMinutes(eventDate.getMinutes());
    nextDate.setSeconds(0);
    nextDate.setMilliseconds(0);

    // Calculate days until target weekday
    const currentWeekday = nextDate.getDay();
    let daysUntilTarget = targetWeekday - currentWeekday;

    // If target is today but time has passed, or target is in the past, go to next week
    if (daysUntilTarget < 0 || (daysUntilTarget === 0 && nextDate <= now)) {
        daysUntilTarget += 7;
    }

    nextDate.setDate(nextDate.getDate() + daysUntilTarget);
    return nextDate;
}

/**
 * Get the next occurrence of an event from now
 * @param event - The event to get next occurrence for
 * @returns Date of next occurrence
 */
export const getNextOccurrence = (event: Event): Date => {
    const now = new Date();
    const eventDate = new Date(event.datetime);

    // One-time event or future event: return as-is
    if (event.recurrence === 'onetime' || eventDate > now) {
        return eventDate;
    }

    // Weekday-specific recurrence
    if (isWeekdayRecurrence(event.recurrence)) {
        return getNextWeekdayOccurrence(event, now);
    }

    // Other recurring events: increment until in future
    const nextDate = new Date(eventDate);

    while (nextDate <= now) {
        incrementDate(nextDate, event);
    }

    return nextDate;
};

/**
 * Get the next N occurrences of a recurring event
 * @param event - The event to get occurrences for
 * @param count - Number of occurrences to generate
 * @returns Array of dates representing future occurrences
 */
export const getNextOccurrences = (event: Event, count: number): Date[] => {
    const occurrences: Date[] = [];

    // One-time event: only one occurrence
    if (event.recurrence === 'onetime') {
        occurrences.push(new Date(event.datetime));
        return occurrences;
    }

    // Start from the next occurrence after now
    let currentDate = getNextOccurrence(event);

    // Generate N occurrences
    for (let i = 0; i < count; i++) {
        occurrences.push(new Date(currentDate));
        incrementDate(currentDate, event);
    }

    return occurrences;
};
