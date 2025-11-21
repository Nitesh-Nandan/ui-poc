import React from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Text, Button } from '../components/atoms';
import { SemanticColors, Spacing } from '../brand';
import { runTests } from '../utils';

export const TestScreen: React.FC = () => {
    const [testResults, setTestResults] = React.useState<{
        passed: number;
        failed: number;
        results: { name: string; passed: boolean; error?: string }[];
    } | null>(null);
    const [running, setRunning] = React.useState(false);

    const handleRunTests = () => {
        setRunning(true);
        setTestResults(null);

        console.log('\n\n========================================');
        console.log('🚀 Starting Test Run');
        console.log('========================================\n');

        // Run tests with slight delay for UI update
        setTimeout(() => {
            const results = runTests();
            setTestResults(results);
            setRunning(false);

            console.log('\n========================================');
            console.log('✨ Test Run Complete');
            console.log('========================================\n\n');
        }, 100);
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.content}>
                <Text variant="h2" style={styles.title}>
                    Recurrence Tests
                </Text>

                <Text variant="bodyMedium" style={styles.description}>
                    Validate the recurrence logic for weekday-specific events, daily/weekly patterns, and 30-occurrence generation. Check the console for detailed output.
                </Text>

                <Button
                    onPress={handleRunTests}
                    disabled={running}
                    variant={running ? 'secondary' : 'primary'}
                    fullWidth
                >
                    {running ? "Running Tests..." : "Run Tests"}
                </Button>

                {testResults && (
                    <View style={styles.results}>
                        <Text variant="h3" style={styles.resultsTitle}>
                            Test Results
                        </Text>

                        <View style={styles.summary}>
                            <View style={styles.summaryRow}>
                                <Text variant="bodyLarge" style={styles.passedText}>
                                    ✅ Passed: {testResults.passed}
                                </Text>
                            </View>

                            <View style={styles.summaryRow}>
                                <Text variant="bodyLarge" style={styles.failedText}>
                                    ❌ Failed: {testResults.failed}
                                </Text>
                            </View>

                            <View style={styles.summaryRow}>
                                <Text variant="bodyLarge">
                                    📊 Total: {testResults.passed + testResults.failed}
                                </Text>
                            </View>
                        </View>

                        {testResults.failed === 0 ? (
                            <View style={styles.successBanner}>
                                <Text variant="h4" color={SemanticColors.surface}>
                                    🎉 All tests passed!
                                </Text>
                            </View>
                        ) : (
                            <View style={styles.errorDetails}>
                                <Text variant="labelLarge" style={styles.errorTitle}>
                                    Failed Tests:
                                </Text>
                                {testResults.results
                                    .filter(r => !r.passed)
                                    .map((result, index) => (
                                        <View key={index} style={styles.errorItem}>
                                            <Text variant="bodySmall" style={styles.errorName}>
                                                {result.name}
                                            </Text>
                                            <Text variant="caption" style={styles.errorMessage}>
                                                {result.error}
                                            </Text>
                                        </View>
                                    ))}
                            </View>
                        )}

                        <TouchableOpacity onPress={() => setTestResults(null)} style={styles.clearButton}>
                            <Text variant="caption" color={SemanticColors.primary}>
                                Clear Results
                            </Text>
                        </TouchableOpacity>
                    </View>
                )}

                <Text variant="caption" style={styles.note}>
                    💡 Tip: Check the console (Metro bundler) for detailed test output including assertions and debug info
                </Text>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: SemanticColors.background,
    },
    content: {
        padding: Spacing.lg,
    },
    title: {
        marginBottom: Spacing.sm,
    },
    description: {
        marginBottom: Spacing.lg,
        color: SemanticColors.textSecondary,
        lineHeight: 22,
    },
    results: {
        marginTop: Spacing.lg,
        padding: Spacing.md,
        backgroundColor: SemanticColors.surface,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: SemanticColors.border,
    },
    resultsTitle: {
        marginBottom: Spacing.md,
    },
    summary: {
        marginBottom: Spacing.md,
    },
    summaryRow: {
        marginBottom: Spacing.sm,
    },
    passedText: {
        color: SemanticColors.success,
        fontWeight: '600',
    },
    failedText: {
        color: SemanticColors.error,
        fontWeight: '600',
    },
    successBanner: {
        marginTop: Spacing.sm,
        padding: Spacing.md,
        backgroundColor: SemanticColors.success,
        borderRadius: 8,
        alignItems: 'center',
    },
    errorDetails: {
        marginTop: Spacing.md,
        padding: Spacing.sm,
        backgroundColor: SemanticColors.errorBackground,
        borderRadius: 8,
    },
    errorTitle: {
        marginBottom: Spacing.sm,
        color: SemanticColors.error,
    },
    errorItem: {
        marginBottom: Spacing.sm,
        paddingBottom: Spacing.sm,
        borderBottomWidth: 1,
        borderBottomColor: SemanticColors.border,
    },
    errorName: {
        fontWeight: '600',
        marginBottom: Spacing.xs,
    },
    errorMessage: {
        color: SemanticColors.textSecondary,
        fontStyle: 'italic',
    },
    clearButton: {
        marginTop: Spacing.md,
        alignItems: 'center',
        padding: Spacing.sm,
    },
    note: {
        marginTop: Spacing.xl,
        color: SemanticColors.textSecondary,
        textAlign: 'center',
        fontStyle: 'italic',
    },
});
