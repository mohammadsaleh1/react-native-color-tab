import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import { COLORS } from '../src/constants/theme';
import { useSounds } from '../src/hooks/useSounds';
import { HomeScreen } from '../src/screens/HomeScreen';
import { GameScreen } from '../src/screens/GameScreen';

export default function App() {
    const [screen, setScreen] = useState<'HOME' | 'GAME'>('HOME');
    const { playSound, playBgm, stopBgm } = useSounds();

    // Handle Screen Transitions
    const startGame = () => {
        playSound('click');
        stopBgm(); // Optional: Stop home BGM when game starts
        setScreen('GAME');
    };

    const goHome = () => {
        playSound('click');
        playBgm();
        setScreen('HOME');
    };

    // Play BGM on mount (controlled by hook internally, but we trigger it here if needed)
    React.useEffect(() => {
        if (screen === 'HOME') {
            playBgm();
        }
    }, [screen]);

    return (
        <View style={styles.container}>
            <StatusBar style="light" />
            {screen === 'HOME' ? (
                <HomeScreen onStart={startGame} playClick={() => playSound('click')} />
            ) : (
                <GameScreen onHome={goHome} playSound={playSound} />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
});
