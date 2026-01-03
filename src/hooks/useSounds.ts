import { useRef, useEffect } from 'react';
import { Audio } from 'expo-av';
import { SOUND_FILES } from '../constants/game';

type SoundKey = keyof typeof SOUND_FILES;

export const useSounds = () => {
    const sounds = useRef<{ [key: string]: Audio.Sound | null }>({});

    useEffect(() => {
        async function loadSounds() {
            try {
                await Audio.setAudioModeAsync({
                    playsInSilentModeIOS: true,
                    staysActiveInBackground: false,
                    shouldDuckAndroid: true,
                    playThroughEarpieceAndroid: false
                });

                const loadedSounds: any = {};
                for (const key of Object.keys(SOUND_FILES)) {
                    const { sound } = await Audio.Sound.createAsync(
                        SOUND_FILES[key as SoundKey],
                        key === 'homeBgm' ? { isLooping: true, volume: 0.5 } : undefined
                    );
                    loadedSounds[key] = sound;
                }
                sounds.current = loadedSounds;
            } catch (error) {
                console.log("Error loading sounds", error);
            }
        }
        loadSounds();
        return () => {
            Object.values(sounds.current).forEach(sound => sound?.unloadAsync());
        };
    }, []);

    const playSound = async (key: SoundKey) => {
        try {
            const sound = sounds.current[key];
            if (sound) {
                await sound.replayAsync();
            }
        } catch (e) {
            console.log('Error playing sound', e);
        }
    };

    const playBgm = async () => {
        const bgm = sounds.current.homeBgm;
        if (bgm) {
            const status = await bgm.getStatusAsync();
            if (status.isLoaded && !status.isPlaying) {
                await bgm.playAsync();
            }
        }
    };

    const stopBgm = async () => {
        const bgm = sounds.current.homeBgm;
        if (bgm) {
            const status = await bgm.getStatusAsync();
            if (status.isLoaded && status.isPlaying) {
                await bgm.pauseAsync();
            }
        }
    };

    return { playSound, playBgm, stopBgm };
};
