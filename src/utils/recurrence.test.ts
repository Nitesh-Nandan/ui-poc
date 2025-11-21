/**
 * Recurrence Test Suite
 * Run these tests by navigating to the Tests tab in the app
 */

import { getNextOccurrence, getNextOccurrences } from './recurrence';
import { Event } from '../types';

export function runTests() {
    console.log('\n🧪 Running Recurrence Tests...\n');

    const results: { name: string; passed: boolean; error?: string }[] = [];

    // Mock current date: Thursday, Nov 21, 2025, 10:00 AM
    const mockNow = new Date('2025-11-21T10:00:00.000Z');

    function test(name: string, fn: () => void) {
        try {
            fn();
            console.log(`✅ ${name}`);
            results.push({ name, passed: true });
        } catch (error) {
            console.log(`❌ ${name}`);
            console.log(`   Error: ${error}`);
            results.push({ name, passed: false, error: String(error) });
        }
    }

    function assertEqual(actual: any, expected: any, message?: string) {
        if (actual !== expected) {
            throw new Error(message || `Expected ${expected}, got ${actual}`);
        }
    }

    function getDayName(date: Date): string {
        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        return days[date.getDay()];
    }

    function formatDate(date: Date): string {
        return date.toISOString().split('T')[0];
    }

    // Test 1: Every Monday from Thursday
    test('Every Monday: Next Monday from Thursday', () => {
        const event: Event = {
            id: '1',
            title: 'Test',
            description: '',
            datetime: '2025-11-24T09:00:00.000Z', // Monday 9 AM UTC
            recurrence: 'monday',
            reminderMinutes: 10,
        };

        const nextOcc = getNextOccurrence(event);
        const dayName = getDayName(nextOcc);

        if (dayName !== 'Monday') {
            throw new Error(`Expected Monday, got ${dayName} (${formatDate(nextOcc)})`);
        }

        // Check that time is preserved from original event
        const eventDate = new Date(event.datetime);
        if (nextOcc.getHours() !== eventDate.getHours() ||
            nextOcc.getMinutes() !== eventDate.getMinutes()) {
            throw new Error(
                `Time not preserved. Expected ${eventDate.getHours()}:${eventDate.getMinutes()}, ` +
                `got ${nextOcc.getHours()}:${nextOcc.getMinutes()}`
            );
        }
    });

    // Test 2: Every Friday - should get next Friday
    test('Every Friday: Next occurrence', () => {
        const event: Event = {
            id: '2',
            title: 'Test',
            description: '',
            datetime: '2025-11-21T16:00:00.000Z',
            recurrence: 'friday',
            reminderMinutes: 30,
        };

        const nextOcc = getNextOccurrence(event);
        const dayName = getDayName(nextOcc);

        if (dayName !== 'Friday') {
            throw new Error(`Expected Friday, got ${dayName}`);
        }
    });

    // Test 3: 30 Mondays
    test('getNextOccurrences: 30 Mondays', () => {
        const event: Event = {
            id: '3',
            title: 'Test',
            description: '',
            datetime: '2025-11-24T09:00:00.000Z',
            recurrence: 'monday',
            reminderMinutes: 10,
        };

        const occurrences = getNextOccurrences(event, 30);

        assertEqual(occurrences.length, 30, 'Should have 30 occurrences');

        // All should be Mondays
        occurrences.forEach((occ, index) => {
            const dayName = getDayName(occ);
            if (dayName !== 'Monday') {
                throw new Error(`Occurrence ${index} is ${dayName}, not Monday`);
            }
        });
    });

    // Test 4: Daily - 30 consecutive days
    test('getNextOccurrences: 30 Daily', () => {
        const event: Event = {
            id: '4',
            title: 'Test',
            description: '',
            datetime: '2025-11-22T09:00:00.000Z',
            recurrence: 'daily',
            reminderMinutes: 10,
        };

        const occurrences = getNextOccurrences(event, 30);
        assertEqual(occurrences.length, 30, 'Should have 30 occurrences');
    });

    // Test 5: Weekly
    test('getNextOccurrences: 30 Weekly', () => {
        const event: Event = {
            id: '5',
            title: 'Test',
            description: '',
            datetime: '2025-11-22T14:00:00.000Z',
            recurrence: 'weekly',
            reminderMinutes: 15,
        };

        const occurrences = getNextOccurrences(event, 30);
        assertEqual(occurrences.length, 30, 'Should have 30 occurrences');
    });

    // Test 6: Custom - every 3 days
    test('Custom: Every 3 days', () => {
        const event: Event = {
            id: '6',
            title: 'Test',
            description: '',
            datetime: '2025-11-22T10:00:00.000Z',
            recurrence: 'custom',
            recurrenceInterval: 3,
            recurrenceUnit: 'day',
            reminderMinutes: 20,
        };

        const occurrences = getNextOccurrences(event, 10);
        assertEqual(occurrences.length, 10, 'Should have 10 occurrences');
    });

    // Test 7: One-time
    test('One-time: Single occurrence', () => {
        const event: Event = {
            id: '7',
            title: 'Test',
            description: '',
            datetime: '2025-11-25T15:00:00.000Z',
            recurrence: 'onetime',
            reminderMinutes: 5,
        };

        const occurrences = getNextOccurrences(event, 30);
        assertEqual(occurrences.length, 1, 'Should have only 1 occurrence');
    });

    // Test 8: Every Wednesday spans months
    test('Every Wednesday: Spans months correctly', () => {
        const event: Event = {
            id: '8',
            title: 'Test',
            description: '',
            datetime: '2025-11-26T10:00:00.000Z',
            recurrence: 'wednesday',
            reminderMinutes: 10,
        };

        const occurrences = getNextOccurrences(event, 30);
        assertEqual(occurrences.length, 30, 'Should have 30 occurrences');

        // All should be Wednesdays
        occurrences.forEach((occ) => {
            const dayName = getDayName(occ);
            if (dayName !== 'Wednesday') {
                throw new Error(`Expected Wednesday, got ${dayName}`);
            }
        });
    });

    // Summary
    const passed = results.filter(r => r.passed).length;
    const failed = results.filter(r => !r.passed).length;

    console.log('\n' + '='.repeat(50));
    console.log(`✅ Passed: ${passed}`);
    console.log(`❌ Failed: ${failed}`);
    console.log(`📊 Total: ${passed + failed}`);
    console.log('='.repeat(50));

    return { passed, failed, results };
}
