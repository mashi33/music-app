# Mood Music 🎵

**Find Your Sound, Match Your Mood**

Mood Music is a modern Ionic + Angular mobile application that helps users discover and listen to music based on their current **mood** and preferred **instrument**.

---

## ✨ Features

- Filter songs by **Mood** (Happy, Sad, Chill, Focus)
- Filter songs by **Instrument** (Piano, Guitar, Flute, Violin)
- Beautiful Home page with mood & instrument selectors
- Filtered song list page
- Detailed Song page with:
  - Album art
  - Play / Pause functionality
  - Progress bar with seek support
  - About the song
  - Related songs from the same filter
- Favorites system
- Fully responsive design
- 80 free songs included

---

## 🛠️ Tech Stack

- **Framework**: Ionic 8 + Angular (Standalone Components)
- **Language**: TypeScript
- **Styling**: SCSS
- **Audio**: HTML5 Audio API
- **Routing**: Angular Router
- **Data**: Local JSON (`songs.json`)
- **Icons**: Ionicons

---

## 📁 Project Structure

```
src/
├── app/
│   ├── home/                 # Home page (mood & instrument selection)
│   ├── songs-list/           # Filtered songs list
│   ├── song-detail/          # Song details + player
│   ├── favorites/            # Favorites page
│   ├── services/             # FavoritesService
│   ├── models/               # Song interface
│   └── data/
│       └── songs.json        # All 80 songs data
├── assets/
│   └── images/               # Default cover images (optional)
└── theme/
    └── variables.scss
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- Ionic CLI
- Angular CLI

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd mood-music

# Install dependencies
npm install

# Run the app in browser
ionic serve
```

### Run on Device / Emulator

```bash
# Android
ionic capacitor run android

# iOS
ionic capacitor run ios
```

---

## 🎶 Available Filters

### Moods
- 😊 Happy
- 😢 Sad
- 🍃 Chill
- 🎯 Focus

### Instruments
- 🎹 Piano
- 🎸 Guitar
- 🪈 Flute
- 🎻 Violin

---

## 📀 Song Data

All songs are stored in:

```
src/app/data/songs.json
```

Each song contains:
- `id`
- `title`
- `mood`
- `instrument`
- `filePath` (free SoundHelix audio links)
- `artist`
- `image`
- `description`
- `duration`

**Total Songs**: 80  
(5 songs for every Mood + Instrument combination)

---

## 🔊 Audio

- All audio files are free and hosted on [SoundHelix](https://www.soundhelix.com)
- No copyright issues
- Direct streaming (no download required)

---

## 📱 Screens

1. **Home** – Select Mood & Instrument → Find Songs
2. **Songs List** – Shows filtered results
3. **Song Detail** – Full player + related songs
4. **Favorites** – Saved songs

---

## 🔮 Future Improvements

- [ ] User Login / Signup (Firebase Auth)
- [ ] Real user favorites saved in cloud
- [ ] Better audio player (with next/previous)
- [ ] Search functionality

---

## 👨‍💻 Developed By

Student Project – Mood Music App  
Built with ❤️ using Ionic & Angular

---

## 📄 License

This project is for educational purposes only.  
All audio files used are free demo tracks from SoundHelix.