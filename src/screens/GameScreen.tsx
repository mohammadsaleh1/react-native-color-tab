import React, { useEffect, useState, useRef, useCallback } from 'react';
import {
    StyleSheet,
    View,
    Text,
    TouchableOpacity,
    Dimensions,
    TouchableWithoutFeedback,
} from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withTiming,
    withSequence,
    withSpring,
    ZoomIn,
    interpolateColor,
    runOnJS,
    cancelAnimation,
    Easing,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';

import { COLORS } from '../constants/theme';
import { INITIAL_TIME_MS, MIN_TIME_MS } from '../constants/game';
import { getRandomColorPair } from '../utils/gameLogic';
import { FeedbackIcon } from '../components/FeedbackIcon';
import { Ring } from '../components/Ring';

const { width } = Dimensions.get('window');

interface GameScreenProps {
    onHome: () => void;
    playSound: (key: 'click' | 'success' | 'fail') => void;
}

export const GameScreen: React.FC<GameScreenProps> = ({ onHome, playSound }) => {
    const [score, setScore] = useState(0);
    const [highScore, setHighScore] = useState(0); // This should ideally be persisted
    const [isGameOver, setIsGameOver] = useState(false);

    const [currentWord, setCurrentWord] = useState({ name: '', value: '' });
    const [currentColor, setCurrentColor] = useState({ name: '', value: '' });
    const [gameKey, setGameKey] = useState(0);
    const [feedback, setFeedback] = useState<'success' | 'fail' | null>(null);

    const timerProgress = useSharedValue(1);
    const bgFlash = useSharedValue(0);
    const scoreScale = useSharedValue(1);
    const durationRef = useRef(INITIAL_TIME_MS);

    // Initialize Game
    useEffect(() => {
        nextRound();
    }, []);

    const nextRound = useCallback(() => {
        setFeedback(null);
        const speedUp = Math.min(score * 30, 900);
        const newDuration = Math.max(INITIAL_TIME_MS - speedUp, MIN_TIME_MS);
        durationRef.current = newDuration;

        const { word, color } = getRandomColorPair();

        setCurrentWord(word);
        setCurrentColor(color);
        setGameKey(k => k + 1);

        timerProgress.value = 1;
        timerProgress.value = withTiming(0, { duration: newDuration, easing: Easing.linear }, (finished) => {
            if (finished) {
                runOnJS(handleTimeout)(word.name === color.name);
            }
        });

    }, [score]);

    const handleTimeout = (wasMatch: boolean) => {
        if (wasMatch) {
            gameOver();
        } else {
            handleSuccess();
        }
    };

    const handleTap = () => {
        if (isGameOver) return;
        playSound('click');
        cancelAnimation(timerProgress);

        const isMatch = currentWord.name === currentColor.name;
        if (isMatch) {
            handleSuccess();
        } else {
            gameOver();
        }
    };

    const handleSuccess = () => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        playSound('success');
        setFeedback('success');
        setScore(s => {
            scoreScale.value = withSequence(withSpring(1.5), withSpring(1));
            return s + 1;
        });
        setTimeout(nextRound, 150);
    };

    const gameOver = () => {
        if (isGameOver) return;
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        playSound('fail');
        setFeedback('fail');
        if (score > highScore) setHighScore(score);

        bgFlash.value = withSequence(withTiming(1, { duration: 100 }), withTiming(0, { duration: 300 }));
        cancelAnimation(timerProgress);

        setTimeout(() => {
            setIsGameOver(true);
        }, 500);
    };

    const restartGame = () => {
        setScore(0);
        setIsGameOver(false);
        durationRef.current = INITIAL_TIME_MS;
        nextRound();
    };

    // Styles
    const timerStyle = useAnimatedStyle(() => ({
        width: `${timerProgress.value * 100}%`,
        backgroundColor: interpolateColor(
            timerProgress.value,
            [0, 0.4, 1],
            ['#FF0055', '#FFCC00', '#00FF00']
        )
    }));

    const bgStyle = useAnimatedStyle(() => ({
        backgroundColor: interpolateColor(bgFlash.value, [0, 1], [COLORS.background, '#550000'])
    }));

    const scoreAnimatedStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scoreScale.value }]
    }));

    return (
        <TouchableWithoutFeedback onPress={handleTap}>
            <Animated.View style={[styles.fullScreen, bgStyle]}>

                <View style={styles.gameBackgroundDecor}>
                    <Ring size={width * 0.8} thickness={2} speed={12000} />
                </View>

                <View style={styles.gameHeader}>
                    <TouchableOpacity onPress={onHome} style={styles.gameBackBtn}>
                        <Ionicons name="arrow-back" size={24} color="white" />
                    </TouchableOpacity>
                    <View style={styles.scorePill}>
                        <Text style={styles.scoreLabel}>SCORE</Text>
                        <Animated.Text style={[styles.gameScore, scoreAnimatedStyle]}>{score}</Animated.Text>
                    </View>
                    <View style={{ width: 40 }} />
                </View>

                <View style={styles.gameContent}>
                    <View style={styles.wordCard}>
                        <Animated.View key={gameKey} entering={ZoomIn.springify()} style={styles.wordContainer}>
                            <Text style={[styles.gameWord, { color: currentColor.value, textShadowColor: currentColor.value, textShadowRadius: 20 }]}>
                                {currentWord.name}
                            </Text>
                        </Animated.View>
                        <FeedbackIcon type={feedback} />
                    </View>
                </View>

                <View style={styles.hintContainer}>
                    <Text style={styles.hintText}>TAP IF MATCH</Text>
                </View>

                <View style={styles.progressContainer}>
                    <Animated.View style={[styles.progressBar, timerStyle]} />
                </View>

                {isGameOver && (
                    <View style={styles.overlay}>
                        <Animated.View entering={ZoomIn} style={styles.modalCard}>
                            <View style={styles.modalIconCircle}>
                                <Ionicons name="skull" size={40} color="white" />
                            </View>
                            <Text style={styles.modalTitle}>GAME OVER</Text>
                            <Text style={styles.finalScore}>{score}</Text>
                            <Text style={styles.modalLabel}>BEST: {highScore}</Text>

                            <View style={styles.modalRow}>
                                <TouchableOpacity style={styles.modalBtnSecondary} onPress={onHome}>
                                    <Ionicons name="home" size={24} color="white" />
                                </TouchableOpacity>
                                <TouchableOpacity style={styles.modalBtnPrimary} onPress={restartGame}>
                                    <Ionicons name="play" size={32} color="white" />
                                    <Text style={styles.playAgainText}>AGAIN</Text>
                                </TouchableOpacity>
                            </View>
                        </Animated.View>
                    </View>
                )}

            </Animated.View>
        </TouchableWithoutFeedback>
    );
};

const styles = StyleSheet.create({
    fullScreen: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 50,
        width: '100%',
        height: '100%',
    },
    gameBackgroundDecor: {
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        justifyContent: 'center',
        alignItems: 'center',
        opacity: 0.2,
    },
    gameHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
        paddingHorizontal: 20,
        marginTop: 10,
        alignItems: 'center',
        zIndex: 10,
    },
    gameBackBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    scorePill: {
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
        paddingVertical: 5,
        paddingHorizontal: 20,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#333',
    },
    scoreLabel: {
        color: '#888',
        fontSize: 10,
        fontWeight: '900',
        letterSpacing: 1,
    },
    gameScore: {
        fontSize: 32,
        fontWeight: 'bold',
        color: 'white',
        lineHeight: 34,
    },
    gameContent: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
    },
    wordCard: {
        width: width * 0.85,
        height: width * 0.85,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: width * 0.425, // Circle
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    gameWord: {
        fontSize: 70,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 2,
        textAlign: 'center',
    },
    wordContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    hintContainer: {
        marginBottom: 20,
    },
    hintText: {
        color: '#666',
        fontSize: 14,
        letterSpacing: 4,
        fontWeight: 'bold',
        opacity: 0.6,
    },
    progressContainer: {
        width: '100%',
        height: 8,
        backgroundColor: '#222',
    },
    progressBar: {
        height: '100%',
        borderTopRightRadius: 4,
        borderBottomRightRadius: 4,
    },
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.85)',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 100,
    },
    modalCard: {
        width: 280,
        padding: 30,
        backgroundColor: '#1E1E1E',
        borderRadius: 30,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#333',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.8,
        shadowRadius: 30,
    },
    modalIconCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#FF0055',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: -70,
        marginBottom: 20,
        borderWidth: 4,
        borderColor: '#1E1E1E',
    },
    modalTitle: {
        fontSize: 24,
        fontWeight: '900',
        color: '#FFF',
        marginBottom: 10,
        letterSpacing: 1,
    },
    finalScore: {
        fontSize: 64,
        fontWeight: 'bold',
        color: 'white',
        marginTop: 0,
    },
    modalLabel: {
        color: '#888',
        fontSize: 14,
        marginBottom: 30,
        fontWeight: 'bold',
        marginTop: 5,
    },
    modalRow: {
        flexDirection: 'row',
        gap: 15,
        width: '100%',
        justifyContent: 'center',
    },
    modalBtnSecondary: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#333',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalBtnPrimary: {
        flex: 1,
        height: 60,
        borderRadius: 30,
        backgroundColor: COLORS.green,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 10,
    },
    playAgainText: {
        color: 'white',
        fontWeight: '900',
        fontSize: 18,
    }
});
