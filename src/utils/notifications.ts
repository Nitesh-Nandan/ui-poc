import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { Event } from '../types';
import { getNextOccurrences } from './recurrence';

export async function registerForPushNotificationsAsync() {
    let token;

    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;

    console.log('[Notification] Existing permission status:', existingStatus);

    if (existingStatus !== 'granted') {
        const { status } = await Notifications.requestPermissionsAsync();
        finalStatus = status;
        console.log('[Notification] Requested permission status:', status);
    }

    if (finalStatus !== 'granted') {
        console.log('[Notification] Failed to get push token for push notification!');
        return;
    }

    if (Platform.OS === 'android') {
        await Notifications.setNotificationChannelAsync('default', {
            name: 'default',
            importance: Notifications.AndroidImportance.MAX,
            vibrationPattern: [0, 250, 250, 250],
            lightColor: '#FF231F7C',
        });
        console.log('[Notification] Android notification channel configured');
    }

    console.log('[Notification] Permissions granted successfully');
    return token;
}

export async function scheduleNotification(
    title: string,
    body: string,
    triggerDate: Date
) {
    try {
        console.log('[Notification] Scheduling notification:', {
            title,
            body,
            triggerDate: triggerDate.toISOString(),
            timeUntilTrigger: triggerDate.getTime() - Date.now()
        });

        const id = await Notifications.scheduleNotificationAsync({
            content: {
                title,
                body,
                sound: true,
                priority: Notifications.AndroidNotificationPriority.HIGH,
            },
            trigger: {
                type: Notifications.SchedulableTriggerInputTypes.DATE,
                date: triggerDate,
            },
        });

        console.log('[Notification] Successfully scheduled with ID:', id);
        return id;
    } catch (error) {
        console.error('[Notification] Error scheduling notification:', error);
        return null;
    }
}

export async function cancelNotification(notificationId: string) {
    try {
        await Notifications.cancelScheduledNotificationAsync(notificationId);
    } catch (error) {
        console.error('[Notification] Error canceling notification:', error);
    }
}

/**
 * Schedule notifications for the next N occurrences of a recurring event
 * @param event - The event to schedule notifications for
 * @param count - Number of occurrences to schedule (default: 30)
 * @returns Array of notification IDs
 */
export async function scheduleRecurringNotifications(
    event: Event,
    count: number = 30
): Promise<string[]> {
    const notificationIds: string[] = [];

    // For one-time events, just schedule once
    if (event.recurrence === 'onetime') {
        const eventDate = new Date(event.datetime);
        const triggerDate = new Date(eventDate.getTime() - event.reminderMinutes * 60000);

        if (triggerDate > new Date()) {
            const id = await scheduleNotification(
                `Reminder: ${event.title}`,
                event.description || 'You have an upcoming event',
                triggerDate
            );
            if (id) {
                notificationIds.push(id);
            }
        }
        return notificationIds;
    }

    // For recurring events, schedule next N occurrences
    const occurrences = getNextOccurrences(event, count);

    console.log(`[Notification] Scheduling ${occurrences.length} notifications for "${event.title}"`);

    for (const occurrence of occurrences) {
        const triggerDate = new Date(occurrence.getTime() - event.reminderMinutes * 60000);

        if (triggerDate > new Date()) {
            const id = await scheduleNotification(
                `Reminder: ${event.title}`,
                event.description || 'You have an upcoming event',
                triggerDate
            );
            if (id) {
                notificationIds.push(id);
            }
        }
    }

    console.log(`[Notification] Successfully scheduled ${notificationIds.length} notifications`);
    return notificationIds;
}

/**
 * Cancel all notifications for an event
 * @param notificationIds - Array of notification IDs to cancel
 */
export async function cancelAllNotifications(notificationIds: string[]) {
    if (!notificationIds || notificationIds.length === 0) {
        return;
    }

    console.log(`[Notification] Canceling ${notificationIds.length} notifications`);

    for (const id of notificationIds) {
        await cancelNotification(id);
    }
}

/**
 * Clean up fired notifications and refresh to maintain 30 scheduled notifications
 * @param events - All events to check and refresh
 * @param updateEvent - Callback to update an event with new notification IDs
 */
export async function cleanupAndRefreshNotifications(
    events: Event[],
    updateEvent: (event: Event) => Promise<void>
) {
    console.log('[Notification] Starting cleanup and refresh...');

    // Get all currently scheduled notifications from OS
    const scheduled = await Notifications.getAllScheduledNotificationsAsync();
    const scheduledIds = new Set(scheduled.map(n => n.identifier));

    console.log(`[Notification] OS has ${scheduledIds.size} total scheduled notifications`);

    for (const event of events) {
        if (event.recurrence === 'onetime') {
            // For one-time events, just clean up
            if (event.notificationIds && event.notificationIds.length > 0) {
                const activeIds = event.notificationIds.filter(id => scheduledIds.has(id));

                if (activeIds.length !== event.notificationIds.length) {
                    console.log(`[Notification] Cleaning up one-time event "${event.title}"`);
                    await updateEvent({ ...event, notificationIds: activeIds });
                }
            }
            continue;
        }

        // For recurring events, maintain 30 scheduled notifications
        const currentIds = event.notificationIds || [];
        const activeIds = currentIds.filter(id => scheduledIds.has(id));

        console.log(`[Notification] Event "${event.title}": ${activeIds.length} active of ${currentIds.length} total`);

        // If less than 30 active, refresh
        if (activeIds.length < 30) {
            console.log(`[Notification] Refreshing "${event.title}" (${activeIds.length} < 30)`);

            // Cancel all remaining
            await cancelAllNotifications(activeIds);

            // Schedule fresh 30
            const newIds = await scheduleRecurringNotifications(event, 30);

            // Update event
            await updateEvent({ ...event, notificationIds: newIds });
        } else if (activeIds.length < currentIds.length) {
            // Just remove fired IDs from storage
            await updateEvent({ ...event, notificationIds: activeIds });
        }
    }

    console.log('[Notification] Cleanup and refresh complete');
}
