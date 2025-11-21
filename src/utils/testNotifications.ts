import * as Notifications from 'expo-notifications';

/**
 * Test script to verify notification functionality
 * 
 * Usage:
 * 1. Import this in your component
 * 2. Call testNotifications() to test immediate notification
 * 3. Call testScheduledNotification() to test delayed notification
 */

export async function testImmediateNotification() {
    console.log('[TEST] Testing immediate notification...');

    const { status } = await Notifications.getPermissionsAsync();
    console.log('[TEST] Permission status:', status);

    if (status !== 'granted') {
        console.log('[TEST] Permissions not granted!');
        return;
    }

    try {
        await Notifications.scheduleNotificationAsync({
            content: {
                title: '🔔 Test Notification',
                body: 'If you see this, notifications are working!',
                sound: true,
            },
            trigger: null, // immediate
        });
        console.log('[TEST] Immediate notification sent successfully');
    } catch (error) {
        console.error('[TEST] Failed to send immediate notification:', error);
    }
}

export async function testScheduledNotification(secondsFromNow: number = 10) {
    console.log(`[TEST] Scheduling notification for ${secondsFromNow} seconds from now...`);

    const { status } = await Notifications.getPermissionsAsync();
    console.log('[TEST] Permission status:', status);

    if (status !== 'granted') {
        console.log('[TEST] Permissions not granted!');
        return;
    }

    try {
        const triggerDate = new Date(Date.now() + secondsFromNow * 1000);
        const id = await Notifications.scheduleNotificationAsync({
            content: {
                title: '⏰ Scheduled Test',
                body: `This was scheduled ${secondsFromNow} seconds ago`,
                sound: true,
            },
            trigger: {
                type: Notifications.SchedulableTriggerInputTypes.DATE,
                date: triggerDate,
            },
        });

        console.log('[TEST] Scheduled notification with ID:', id);
        console.log('[TEST] Will trigger at:', triggerDate.toISOString());
    } catch (error) {
        console.error('[TEST] Failed to schedule notification:', error);
    }
}

export async function listScheduledNotifications() {
    const scheduled = await Notifications.getAllScheduledNotificationsAsync();
    console.log('[TEST] Currently scheduled notifications:', scheduled.length);
    scheduled.forEach((notif, index) => {
        console.log(`[TEST] Notification ${index + 1}:`, {
            id: notif.identifier,
            title: notif.content.title,
            trigger: notif.trigger,
        });
    });
    return scheduled;
}
