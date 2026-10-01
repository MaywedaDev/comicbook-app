<!-- prettier-ignore -->
<div align="center">

<img src="./design/home-dark.png" alt="Komik app home screen" height="420" />

# Komik

*A modern manga, manhwa & webtoon reader for iOS and Android*

[![Expo SDK](https://img.shields.io/badge/Expo-SDK_57-000020?style=flat-square&logo=expo&logoColor=white)](https://expo.dev)
[![React Native](https://img.shields.io/badge/React_Native-0.86-61DAFB?style=flat-square&logo=react&logoColor=white)](https://reactnative.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-blue?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![NativeWind](https://img.shields.io/badge/NativeWind-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://www.nativewind.dev)
[![License](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](LICENSE)

[Features](#features) • [Screenshots](#screenshots) • [Getting Started](#getting-started) • [Project Structure](#project-structure) • [Tech Stack](#tech-stack)

</div>

Komik is a cross-platform comic reading app built with React Native and Expo. It combines a discovery-first home feed with an offline-capable library and a full-featured chapter reader — designed for readers who follow serialized manga, manhwa, and webtoon content.

## Features

- **Discovery feed** — featured carousel (auto-advances), trending shelf, and personalised continue-reading section
- **Comic detail** — series metadata, ratings, genre tags, synopsis, and a chapter list with per-chapter download controls
- **Chapter reader** — paginated reader with page slider, zoom, brightness controls, night mode, and chapter navigation
- **Library** — offline storage meter, status filters (All / Downloaded / Reading / Completed), and a resume card for the most recent read
- **Search & categories** — genre chip filters, popular/trending searches, and a genre-tile browsing grid with hot search tags
- **Profile & preferences** — reading stats, streak tracking, dark/light theme toggle, Wi-Fi-only downloads, and cache management
- **Theming** — full light and dark mode with a token-based design system and the signature Komik orange (`#FF6A1A`) accent
- **Zustand state management** — lightweight, scalable global state

## Screenshots

<div align="center">

| Home (dark) | Comic Detail | Reader | Library (light) | Search (light) | Profile |
|:-:|:-:|:-:|:-:|:-:|:-:|
| <img src="./design/home-dark.png" width="140" /> | <img src="./design/comic-detail-dark.png" width="140" /> | <img src="./design/reader-dark.png" width="140" /> | <img src="./design/library-light.png" width="140" /> | <img src="./design/search-light.png" width="140" /> | <img src="./design/profile-dark.png" width="140" /> |

</div>

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) >= 20
- [pnpm](https://pnpm.io/) (recommended) or npm
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- iOS Simulator (macOS) or Android Emulator, or a physical device with [Expo Go](https://expo.dev/go)

### Installation

```bash
# Clone the repository
git clone https://github.com/MaywedaDev/comicbook-app.git
cd comicbook-app

# Install dependencies
pnpm install

# Start the development server
pnpm start
```

### Running on a device

```bash
# iOS (requires macOS)
pnpm ios

# Android
pnpm android

# Web
pnpm web
```

> [!TIP]
> On first run, Expo will generate the native `ios/` and `android/` directories via prebuild. This may take a minute.

## Project Structure

```
comicbook-app/
├── app/                    # Expo Router screens & layouts
│   ├── (tabs)/             # Bottom tab screens (Home, Search, Library, Profile)
│   ├── comic/              # Comic detail & reader routes
│   ├── categories.tsx      # Genre browsing screen
│   └── _layout.tsx         # Root layout (fonts, theme provider, navigation)
├── src/
│   ├── components/         # Reusable UI components (19 components)
│   ├── data/               # Mock data & TypeScript type definitions
│   └── theme/              # Theme tokens, colors & ThemeContext provider
├── assets/
│   └── images/             # Comic covers, banners & thumbnails
├── design/                 # UI mockups & design PRD
├── global.css              # Tailwind/NativeWind base styles & CSS variables
├── tailwind.config.js      # NativeWind theme extensions
└── app.json                # Expo app configuration
```

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Expo](https://expo.dev) (SDK 57) + [React Native](https://reactnative.dev) 0.86 |
| Language | [TypeScript](https://www.typescriptlang.org) 6.0 |
| Navigation | [Expo Router](https://docs.expo.dev/router/introduction/) (file-based) |
| Styling | [NativeWind](https://www.nativewind.dev) 4 (Tailwind CSS for React Native) |
| State | [Zustand](https://zustand-demo.pmnd.rs/) |
| Animations | [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/) 4 |
| Gestures | [React Native Gesture Handler](https://docs.swmansion.com/react-native-gesture-handler/) |
| Typography | [Inter](https://fonts.google.com/specimen/Inter) (Regular, SemiBold, Bold, ExtraBold) |
| Storage | [AsyncStorage](https://react-native-async-storage.github.io/async-storage/) |

## Design System

The app uses a token-based design system with CSS custom properties, supporting both light and dark themes:

| Token | Dark | Light |
|---|---|---|
| `bg/primary` | `#0D0D0D` | `#FAF6F0` |
| `bg/surface` | `#1A1A1A` | `#FFFFFF` |
| `accent/primary` | `#FF6A1A` | `#FF6A1A` |
| `text/primary` | `#FFFFFF` | `#1A1A1A` |
| `text/secondary` | `#9A9A9A` | `#6B6B6B` |

> [!NOTE]
> The full token table and design guidelines are documented in [`design/komik-design-prd-implementation.md`](design/komik-design-prd-implementation.md).

## Scripts

| Command | Description |
|---|---|
| `pnpm start` | Start the Expo development server |
| `pnpm ios` | Run on iOS simulator |
| `pnpm android` | Run on Android emulator |
| `pnpm web` | Run in web browser |
