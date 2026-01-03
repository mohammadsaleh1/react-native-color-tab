import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { ZoomIn, FadeOut } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';

interface FeedbackIconProps {
    type: 'success' | 'fail' | null;
}

export const FeedbackIcon: React.FC<FeedbackIconProps> = ({ type }) => {
    if (!type) return null;
    return (
        <Animated.View entering={ZoomIn.duration(100)} exiting={FadeOut.duration(200)} style={styles.feedbackContainer}>
            <Ionicons
                name={type === 'success' ? "checkmark-circle" : "close-circle"}
                size={100}
                color={type === 'success' ? COLORS.green : COLORS.red}
            />
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    feedbackContainer: {
        position: 'absolute',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 50,
    },
});
