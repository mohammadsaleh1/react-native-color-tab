import React, { useEffect } from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons, FontAwesome5, MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '../constants/theme';
import { Particle } from '../components/Particle';
import { Ring } from '../components/Ring';

interface HomeScreenProps {
    onStart: () => void;
    playClick: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onStart, playClick }) => {
    return (
        <Animated.View entering={FadeIn} leaving={FadeOut} style={styles.fullScreen}>
            {[...Array(20)].map((_, i) => <Particle key={i} delay={i * 600} />)}

            <View style={styles.header}>
                <View style={styles.titleRow}>
                    <Text style={[styles.titleChar, { color: COLORS.white }]}>C</Text>
                    <Ionicons name="snow" size={24} color={COLORS.cyan} style={styles.charIcon} />
                    <Text style={[styles.titleChar, { color: COLORS.white }]}>L</Text>
                    <Ionicons name="snow" size={24} color={COLORS.red} style={styles.charIcon} />
                    <Text style={[styles.titleChar, { color: COLORS.white }]}>R</Text>
                </View>
                <Text style={styles.subTitle}>SWITCH</Text>
            </View>

            <View style={styles.centerArea}>
                <View style={styles.absoluteCenter}><Ring size={240} thickness={15} speed={8000} reverse /></View>
                <View style={styles.absoluteCenter}><Ring size={190} thickness={15} speed={6000} /></View>
                <View style={styles.absoluteCenter}><Ring size={140} thickness={15} speed={4000} reverse /></View>

                <TouchableOpacity activeOpacity={0.8} style={styles.playButton} onPress={onStart}>
                    <Ionicons name="play" size={50} color="white" style={{ marginLeft: 6 }} />
                </TouchableOpacity>
            </View>

            <View style={[styles.floatBtn, { top: 60, left: 20 }]}>
                <Ionicons name="settings-sharp" size={24} color="white" />
            </View>
            <View style={[styles.floatBtn, { top: 60, right: 20 }]}>
                <FontAwesome5 name="question" size={20} color="white" />
            </View>
            <View style={[styles.floatBtn, { top: 130, left: 20 }]}>
                <Ionicons name="infinite" size={26} color="white" />
            </View>
            <View style={[styles.floatBtn, { top: 130, right: 20 }]}>
                <FontAwesome5 name="gift" size={20} color="white" />
            </View>
            <View style={[styles.floatBtn, { top: 200, right: 20 }]}>
                <Text style={{ color: 'white', fontSize: 10, fontWeight: 'bold', textAlign: 'center' }}>NO{"\n"}ADS</Text>
            </View>

            <View style={styles.bottomSection}>
                <View style={styles.ribbonContainer}>
                    <View style={[styles.ribbonEnd, { left: 10, borderBottomWidth: 10, borderRightWidth: 10, borderRightColor: '#A00030', borderBottomColor: 'transparent' }]} />
                    <View style={[styles.ribbonEnd, { right: 10, borderBottomWidth: 10, borderLeftWidth: 10, borderLeftColor: '#A00030', borderBottomColor: 'transparent' }]} />
                    <LinearGradient colors={[COLORS.red, '#D00040']} style={styles.ribbon}>
                        <Text style={styles.ribbonText}>GAME MODES</Text>
                    </LinearGradient>
                </View>

                <View style={styles.modesRow}>
                    {[COLORS.green, COLORS.red, COLORS.yellow, COLORS.purple, COLORS.cyan].map((col, i) => (
                        <TouchableOpacity key={i} style={[styles.modeCircle, { backgroundColor: col, overflow: 'hidden' }]} onPress={playClick}>
                            <MaterialCommunityIcons name={i === 2 ? "star" : i === 0 ? "gamepad-variant" : "poll"} size={24} color="white" />
                        </TouchableOpacity>
                    ))}
                </View>
            </View>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    fullScreen: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 50,
    },
    header: {
        marginTop: 20,
        alignItems: 'center',
        zIndex: 10,
    },
    titleRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    titleChar: {
        fontSize: 52,
        fontWeight: '900',
        fontFamily: 'System',
    },
    charIcon: {
        marginTop: 8,
        marginHorizontal: -2,
    },
    subTitle: {
        color: 'white',
        fontSize: 52,
        fontWeight: '300',
        marginTop: -10,
        letterSpacing: 2,
    },
    centerArea: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        marginVertical: 20,
    },
    absoluteCenter: {
        position: 'absolute',
        justifyContent: 'center',
        alignItems: 'center',
    },
    playButton: {
        width: 90,
        height: 90,
        borderRadius: 45,
        backgroundColor: '#333',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: '#555',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.5,
        shadowRadius: 5,
        elevation: 8,
        zIndex: 20,
    },
    floatBtn: {
        position: 'absolute',
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(50,50,50,0.8)',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#444',
    },
    bottomSection: {
        width: '100%',
        alignItems: 'center',
        marginBottom: 20,
    },
    ribbonContainer: {
        width: '100%',
        alignItems: 'center',
        marginBottom: 15,
    },
    ribbon: {
        paddingVertical: 10,
        paddingHorizontal: 40,
        borderRadius: 4,
        minWidth: 200,
        alignItems: 'center',
        zIndex: 2,
    },
    ribbonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
        letterSpacing: 1,
    },
    ribbonEnd: {
        position: 'absolute',
        top: 5,
        width: 20,
        height: 20,
        zIndex: 1,
    },
    modesRow: {
        flexDirection: 'row',
        gap: 15,
    },
    modeCircle: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 3,
        elevation: 4,
    },
});
