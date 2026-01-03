# 🎨 Color Switch - React Native Game

A fast-paced, addictive puzzle game built with **React Native** and **Expo**. Test your reflexes and cognitive processing speed by matching colors to words under pressure!

![Color Switch Banner](https://via.placeholder.com/1200x600/181818/FF0055?text=Color+Switch+Gameplay)  
*(Replace this link with your own gameplay screenshot)*

## 🚀 Overview

**Color Switch** is a mobile game based on the [Stroop effect](https://en.wikipedia.org/wiki/Stroop_effect). Players are presented with a word (e.g., "RED") printed in a specific color. The goal is simple but challenging: **Tap only when the text matches the color!**

The game features a polished, premium dark UI, smooth 60fps animations, haptic feedback, and immersive sound effects.

## ✨ Features

- **🧠 "True Color" Gameplay**: A challenging test of cognitive flexibility.
- **⚡ Smooth Animations**: Powered by `react-native-reanimated` for buttery smooth transitions, particle effects, and dynamic scoring.
- **🔊 Immersive Audio**: Custom sound engine using `expo-av` for background music and game SFX.
- **📳 Haptic Feedback**: Tactile responses on success and failure states using `expo-haptics`.
- **🏗️ Senior-Level Architecture**:
  - **Modular Codebase**: Clean separation of concerns (Screens, Components, Hooks, Utils).
  - **Custom Hooks**: Encapsulated logic for audio (`useSounds`) and game state.
  - **TypeScript**: Fully typed for reliability and maintainability.

## 🛠️ Tech Stack

- **Framework**: React Native (Expo SDK 52)
- **Language**: TypeScript
- **Animations**: React Native Reanimated
- **Navigation**: Expo Router
- **Audio**: Expo AV
- **Haptics**: Expo Haptics
- **Icons**: Expo Vector Icons (Ionicons, FontAwesome)

## 📂 Project Structure

The project follows a clean, scalable directory structure suitable for large portfolios:

```text
color-tab/
├── app/                 # Expo Router entry points
│   ├── index.tsx        # Main App Orchestrator
│   └── _layout.tsx      # Root Layout
├── src/
│   ├── components/      # Reusable UI (Particles, Rings, Icons)
│   ├── constants/       # Theme colors, Game Configuration
│   ├── hooks/           # Custom Hooks (useSounds)
│   ├── screens/         # Feature Screens (Home, Game)
│   └── utils/           # Helper functions (Game Logic)
└── assets/              # Sounds and Images
```

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/color-switch.git
   cd color-switch
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the app**
   ```bash
   npm start
   ```

## 📸 Screenshots

| Home Screen | Gameplay | Game Over |
|:---:|:---:|:---:|
| <img src="./assets/screenshots/home.jpg" width="250" /> | <img src="./assets/screenshots/game.jpg" width="250" /> | <img src="./assets/screenshots/gameover.jpg" width="250" /> |

*(Note: Add your screenshots to an `assets/screenshots` folder to display them here)*

## 🤝 Contributing

Contributions are welcome! Feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
