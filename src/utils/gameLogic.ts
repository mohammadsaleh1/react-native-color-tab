import { COLORS } from "../constants/theme";

export const getRandomColorPair = () => {
    const GAME_COLORS = [
        { name: 'RED', value: COLORS.red },
        { name: 'BLUE', value: COLORS.cyan },
        { name: 'GREEN', value: COLORS.green },
        { name: 'YELLOW', value: COLORS.yellow },
        { name: 'PURPLE', value: COLORS.purple },
    ];

    const isMatch = Math.random() > 0.5;
    const word = GAME_COLORS[Math.floor(Math.random() * GAME_COLORS.length)];
    let color = word;

    if (!isMatch) {
        do {
            color = GAME_COLORS[Math.floor(Math.random() * GAME_COLORS.length)];
        } while (color.name === word.name);
    }

    return { word, color, isMatch };
};
