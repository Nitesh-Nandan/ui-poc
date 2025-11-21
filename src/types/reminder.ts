export interface Event {
    id: string;
    title: string;
    description: string;
    datetime: string; // ISO string
    recurrence: 'daily' | 'weekly' | 'onetime' | 'custom' | 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';
    recurrenceInterval?: number;
    recurrenceUnit?: 'day' | 'week' | 'month' | 'year';
    reminderMinutes: number;
    notificationIds?: string[];  // Array of notification IDs for recurring events
}
