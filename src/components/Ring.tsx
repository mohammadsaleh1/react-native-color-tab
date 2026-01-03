import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withRepeat,
    withTiming,
    Easing
} from 'react-native-reanimated';
import { COLORS } from '../constants/theme';

interface RingProps {
    size: number;
    thickness: number;
    speed: number;
    reverse?: boolean;
}

export const Ring: React.FC<RingProps> = ({ size, thickness, speed, reverse = false }) => {
    const rotation = useSharedValue(0);

    useEffect(() => {
        rotation.value = withRepeat(
            withTiming(reverse ? -360 : 360, {
                duration: speed,
                easing: Easing.linear,
            }),
            -1,
            false
        );
    }, []);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ rotate: `${rotation.value}deg` }],
        };
    });

    return (
        <Animated.View style={[
            styles.ringContainer,
            { width: size, height: size },
            animatedStyle
        ]}>
            <View style={[
                styles.ring,
                {
                    width: size,
                    height: size,
                    borderWidth: thickness,
                    borderTopColor: COLORS.red,
                    borderRightColor: COLORS.cyan,
                    borderBottomColor: COLORS.purple,
                    borderLeftColor: COLORS.yellow,
                }
            ]} />
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    ringContainer: { justifyContent: 'center', alignItems: 'center' },
    ring: { borderRadius: 999 },
});
