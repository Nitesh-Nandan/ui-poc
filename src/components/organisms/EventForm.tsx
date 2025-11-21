import React, { useState } from 'react';
import DateTimePicker from '@react-native-community/datetimepicker';

import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, Button, Input } from '../atoms';
import { SemanticColors, Spacing } from '../../brand';
import { Event } from '../../types';

interface EventFormProps {
    onSave: (event: Omit<Event, 'id'>) => void;
    onCancel: () => void;
    initialDate?: Date;
}

export const EventForm: React.FC<EventFormProps> = ({ onSave, onCancel, initialDate }) => {

    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [date, setDate] = useState(initialDate || new Date());

    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showTimePicker, setShowTimePicker] = useState(false);

    const [recurrence, setRecurrence] = useState<Event['recurrence']>('onetime');
    const [recurrenceInterval, setRecurrenceInterval] = useState('1');
    const [recurrenceUnit, setRecurrenceUnit] = useState<Event['recurrenceUnit']>('day');
    const [reminderMinutes, setReminderMinutes] = useState('10');

    const handleSave = () => {
        if (!title) return;


        onSave({
            title,
            description,
            datetime: date.toISOString(),

            recurrence,
            recurrenceInterval: recurrence === 'custom' ? parseInt(recurrenceInterval) : undefined,
            recurrenceUnit: recurrence === 'custom' ? recurrenceUnit : undefined,
            reminderMinutes: parseInt(reminderMinutes) || 0,
        });
    };

    return (
        <ScrollView>
            <Input
                label="Title"
                value={title}
                onChangeText={setTitle}
                placeholder="Meeting with team"
            />
            <Input
                label="Description"
                value={description}
                onChangeText={setDescription}
                placeholder="Discuss project updates"
                multiline
            />
            <TouchableOpacity onPress={() => setShowDatePicker(true)}>
                <View pointerEvents="none">
                    <Input
                        label="Date"
                        value={date.toLocaleDateString()}
                        editable={false}
                        placeholder="Select Date"
                    />
                </View>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => setShowTimePicker(true)}>
                <View pointerEvents="none">
                    <Input
                        label="Time"
                        value={date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        editable={false}
                        placeholder="Select Time"
                    />
                </View>
            </TouchableOpacity>

            {showDatePicker && (
                <DateTimePicker
                    value={date}
                    mode="date"
                    display="default"
                    onChange={(event: any, selectedDate?: Date) => {
                        setShowDatePicker(false);
                        if (selectedDate) {
                            const newDate = new Date(date);
                            newDate.setFullYear(selectedDate.getFullYear());
                            newDate.setMonth(selectedDate.getMonth());
                            newDate.setDate(selectedDate.getDate());
                            setDate(newDate);
                        }
                    }}
                />
            )}

            {showTimePicker && (
                <DateTimePicker
                    value={date}
                    mode="time"
                    display="default"
                    onChange={(event: any, selectedDate?: Date) => {
                        setShowTimePicker(false);
                        if (selectedDate) {
                            const newDate = new Date(date);
                            newDate.setHours(selectedDate.getHours());
                            newDate.setMinutes(selectedDate.getMinutes());
                            setDate(newDate);
                        }
                    }}
                />
            )}



            <Text variant="labelLarge" style={styles.label}>
                Recurrence
            </Text>
            <View style={styles.recurrenceOptions}>
                {(['onetime', 'daily', 'weekly'] as const).map((opt) => (
                    <TouchableOpacity
                        key={opt}
                        style={[
                            styles.recurrenceOption,
                            recurrence === opt && styles.recurrenceOptionSelected,
                        ]}
                        onPress={() => setRecurrence(opt)}
                    >
                        <Text
                            variant="caption"
                            color={
                                recurrence === opt
                                    ? SemanticColors.surface
                                    : SemanticColors.textPrimary
                            }
                        >
                            {opt.charAt(0).toUpperCase() + opt.slice(1)}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <Text variant="labelLarge" style={[styles.label, { marginTop: Spacing.md }]}>
                Weekday Recurrence
            </Text>
            <View style={styles.recurrenceOptions}>
                {(['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] as const).map((opt) => (
                    <TouchableOpacity
                        key={opt}
                        style={[
                            styles.recurrenceOption,
                            recurrence === opt && styles.recurrenceOptionSelected,
                        ]}
                        onPress={() => setRecurrence(opt)}
                    >
                        <Text
                            variant="caption"
                            color={
                                recurrence === opt
                                    ? SemanticColors.surface
                                    : SemanticColors.textPrimary
                            }
                        >
                            {opt.charAt(0).toUpperCase() + opt.slice(1)}
                        </Text>
                    </TouchableOpacity>
                ))}
            </View>

            <TouchableOpacity
                style={[
                    styles.recurrenceOption,
                    recurrence === 'custom' && styles.recurrenceOptionSelected,
                    { marginTop: Spacing.sm }
                ]}
                onPress={() => setRecurrence('custom')}
            >
                <Text
                    variant="caption"
                    color={
                        recurrence === 'custom'
                            ? SemanticColors.surface
                            : SemanticColors.textPrimary
                    }
                >
                    Custom
                </Text>
            </TouchableOpacity>

            {recurrence === 'custom' && (
                <View style={styles.customRecurrenceContainer}>
                    <View style={{ flex: 1 }}>
                        <Input
                            label="Every"
                            value={recurrenceInterval}
                            onChangeText={setRecurrenceInterval}
                            keyboardType="numeric"
                            placeholder="1"
                        />
                    </View>
                    <View style={{ flex: 1, marginLeft: Spacing.sm, marginTop: 28 }}>
                        <View style={styles.unitContainer}>
                            {(['day', 'week', 'month', 'year'] as const).map((unit) => (
                                <TouchableOpacity
                                    key={unit}
                                    style={[
                                        styles.unitOption,
                                        recurrenceUnit === unit && styles.unitOptionSelected,
                                    ]}
                                    onPress={() => setRecurrenceUnit(unit)}
                                >
                                    <Text
                                        variant="caption"
                                        color={
                                            recurrenceUnit === unit
                                                ? SemanticColors.surface
                                                : SemanticColors.textPrimary
                                        }
                                    >
                                        {unit.charAt(0).toUpperCase() + unit.slice(1) + 's'}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                </View>
            )}

            <Input

                label="Remind before (minutes)"
                value={reminderMinutes}
                onChangeText={setReminderMinutes}
                keyboardType="numeric"
            />

            <View style={styles.modalActions}>
                <View style={{ flex: 1, marginRight: Spacing.sm }}>
                    <Button onPress={onCancel} variant="outline" fullWidth>
                        Cancel
                    </Button>
                </View>
                <View style={{ flex: 1, marginLeft: Spacing.sm }}>
                    <Button onPress={handleSave} variant="primary" fullWidth>
                        Save
                    </Button>
                </View>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    label: {
        marginBottom: Spacing.xs,
        marginTop: Spacing.md,
    },
    recurrenceOptions: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.sm,
        marginBottom: Spacing.md,
    },
    recurrenceOption: {
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.xs,
        borderRadius: Spacing.xl,
        borderWidth: 1,
        borderColor: SemanticColors.border,
    },
    recurrenceOptionSelected: {
        backgroundColor: SemanticColors.primary,
        borderColor: SemanticColors.primary,
    },
    customRecurrenceContainer: {
        flexDirection: 'row',
        marginBottom: Spacing.md,
    },
    unitContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.xs,
    },
    unitOption: {
        paddingHorizontal: Spacing.sm,
        paddingVertical: Spacing.xs,
        borderRadius: Spacing.sm,
        borderWidth: 1,
        borderColor: SemanticColors.border,
    },
    unitOptionSelected: {
        backgroundColor: SemanticColors.primary,
        borderColor: SemanticColors.primary,
    },
    modalActions: {

        flexDirection: 'row',
        marginTop: Spacing.xl,
    },
});
