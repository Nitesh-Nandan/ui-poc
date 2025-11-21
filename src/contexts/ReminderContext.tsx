import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Event } from '../types';
import { scheduleRecurringNotifications, cancelAllNotifications, cleanupAndRefreshNotifications } from '../utils';


interface ReminderContextType {
    events: Event[];
    addEvent: (event: Event) => void;
    deleteEvent: (id: string) => void;
}

const ReminderContext = createContext<ReminderContextType | undefined>(undefined);

const STORAGE_KEY = '@reminder_app_events';

export const ReminderProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [events, setEvents] = useState<Event[]>([]);

    useEffect(() => {
        loadEvents();

        // Listen for app coming to foreground to trigger cleanup/refresh
        const subscription = AppState.addEventListener('change', async (nextAppState: AppStateStatus) => {
            if (nextAppState === 'active') {
                console.log('[ReminderContext] App came to foreground - running cleanup/refresh');
                await refreshNotifications();
            }
        });

        return () => subscription.remove();
    }, []);

    // Trigger refresh when events change
    useEffect(() => {
        if (events.length > 0) {
            // Small delay to ensure events are saved
            const timer = setTimeout(() => {
                refreshNotifications();
            }, 1000);

            return () => clearTimeout(timer);
        }
    }, [events.length]);

    const refreshNotifications = async () => {
        const currentEvents = await AsyncStorage.getItem(STORAGE_KEY);
        if (currentEvents) {
            const parsedEvents = JSON.parse(currentEvents);
            await cleanupAndRefreshNotifications(parsedEvents, updateEventNotifications);
        }
    };

    const updateEventNotifications = async (updatedEvent: Event) => {
        const storedEvents = await AsyncStorage.getItem(STORAGE_KEY);
        if (storedEvents) {
            const parsed = JSON.parse(storedEvents);
            const updated = parsed.map((e: Event) =>
                e.id === updatedEvent.id ? updatedEvent : e
            );
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
            setEvents(updated);
        }
    };

    const loadEvents = async () => {
        try {
            const storedEvents = await AsyncStorage.getItem(STORAGE_KEY);
            if (storedEvents) {
                setEvents(JSON.parse(storedEvents));
            }
        } catch (error) {
            console.error('Failed to load events', error);
        }
    };

    const saveEvents = async (newEvents: Event[]) => {
        try {
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(newEvents));
        } catch (error) {
            console.error('Failed to save events', error);
        }
    };

    const addEvent = async (event: Event) => {
        console.log('[ReminderContext] Adding event:', {
            title: event.title,
            recurrence: event.recurrence
        });

        // Schedule notifications (1 for one-time, 30 for recurring)
        const notificationIds = await scheduleRecurringNotifications(event, 30);

        const eventWithNotifications = { ...event, notificationIds };

        setEvents((prev) => {
            const newEvents = [...prev, eventWithNotifications];
            saveEvents(newEvents);
            return newEvents;
        });
    };

    const deleteEvent = async (id: string) => {
        const eventToDelete = events.find(e => e.id === id);
        if (eventToDelete?.notificationIds && eventToDelete.notificationIds.length > 0) {
            await cancelAllNotifications(eventToDelete.notificationIds);
        }

        setEvents((prev) => {
            const newEvents = prev.filter((e) => e.id !== id);
            saveEvents(newEvents);
            return newEvents;
        });
    };

    return (
        <ReminderContext.Provider value={{ events, addEvent, deleteEvent }}>
            {children}
        </ReminderContext.Provider>
    );
};

export const useReminders = () => {
    const context = useContext(ReminderContext);
    if (!context) {
        throw new Error('useReminders must be used within a ReminderProvider');
    }
    return context;
};
