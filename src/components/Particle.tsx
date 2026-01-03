import React, { useEffect } from 'react';
import { StyleSheet, Dimensions } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withRepeat,
    withTiming,
    withSequence,
    withDelay,
    Easing
} from 'react-native-reanimated';

const { width, height } = Dimensions.get('window');

interface ParticleProps {
    delay: number;
}

export const Particle: React.FC<ParticleProps> = ({ delay }) => {
    const translateY = useSharedValue(height + 50);
    const opacity = useSharedValue(0);
    const size = Math.random() * 4 + 2;
    const xPos = Math.random() * width;

    useEffect(() => {
        translateY.value = withDelay(delay, withRepeat(
            withTiming(-50, { duration: 5000 + Math.random() * 5000, easing: Easing.linear }),
            -1,
            false
        ));
        opacity.value = withDelay(delay, withRepeat(
            withSequence(
                withTiming(0.6, { duration: 1000 }),
                withTiming(0.6, { duration: 3000 }),
                withTiming(0, { duration: 1000 })
            ),
            -1,
            false
        ));
    }, []);

    const style = useAnimatedStyle(() => ({
        transform: [{ translateY: translateY.value }],
        opacity: opacity.value,
        left: xPos,
    }));

    return (
        <Animated.View style={[styles.particle, { width: size, height: size }, style]} />
    );
};

const styles = StyleSheet.create({
    particle: {
        position: 'absolute',
        backgroundColor: 'rgba(255,255,255,0.25)',
        borderRadius: 5,
    },
});
