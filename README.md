# Behimelo Music Bot 🎵

A fully-featured Telegram music bot for Persian music with Radio Javan integration.

## Features

- 🔍 **Music Search**: Search by artist, song title, album, or lyrics
- ▶️ **Inline Playback**: Play music directly within Telegram
- ⬇️ **Download**: Download songs in various qualities
- ❤️ **Favorites**: Save your favorite songs
- 📱 **Mini App**: Beautiful web interface with purple/black theme
- 🎤 **Artist & Album Browsing**: Explore music by artists and albums
- 📊 **Trending & Latest**: Discover popular and new music
- 🌐 **Persian/English Support**: Bilingual interface

## Bot Configuration

- **Bot Token**: `7499539828:AAHECNzHd_XPHPXzjD2g24F6glL__gkLXWk`
- **Radio Javan Access Key**: `720466:3bb9f3a71ee015a604dd23af3f92c426`
- **Bot URL**: http://t.me/Behimelobot

## Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd behimelo-bot
   ```

2. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

3. **Set environment variables**:
   ```bash
   export TELEGRAM_BOT_TOKEN="7499539828:AAHECNzHd_XPHPXzjD2g24F6glL__gkLXWk"
   export RADIOJAVAN_ACCESS_KEY="720466:3bb9f3a71ee015a604dd23af3f92c426"
   ```

4. **Run the bot**:
   ```bash
   python bot.py
   ```

## Project Structure

```
behimelo-bot/
├── config.py                 # Configuration and credentials
├── bot.py                    # Main bot application
├── requirements.txt          # Python dependencies
├── .env                      # Environment variables
├── api/
│   └── radiojavan_api.py     # Radio Javan API handler
├── database/
│   ├── models.py             # Database models
│   └── db_manager.py         # Database operations
├── handlers/
│   ├── start_handler.py      # /start command
│   ├── search_handler.py     # Search functionality
│   ├── playback_handler.py   # Play inline
│   ├── download_handler.py   # Download songs
│   ├── favorites_handler.py  # Favorites management
│   ├── lyrics_handler.py     # Lyrics display
│   └── callback_handler.py   # Button callbacks
├── keyboards/
│   └── inline_keyboards.py   # All inline keyboards
├── utils/
│   └── helpers.py            # Helper functions
└── mini_app/
    └── index.html            # Mini App interface
```

## Usage

### Bot Commands

- `/start` - Start the bot and show main menu
- `/search` - Open search options

### Main Menu Options

- 🔍 **جستجو | Search Music** - Search for songs, artists, albums
- 📊 **پرطرفدارها | Trending** - View trending songs
- 🆕 **جدیدترین‌ها | Latest** - View latest releases
- 🎤 **خواننده‌ها | Artists** - Browse by artists
- 💿 **آلبوم‌ها | Albums** - Browse by albums
- ❤️ **علاقه‌مندی‌ها | Favorites** - Your favorite songs
- 🎵 **Mini App** - Open web interface
- ⚙️ **تنظیمات | Settings** - Bot settings

### Song Actions

For each song, you can:
- ▶️ **پخش آنلاین | Play** - Play the song inline
- ⬇️ **دانلود | Download** - Download the song
- ❤️ **افزودن به علاقه‌مندی‌ها | Add to Favorites** - Save to favorites
- 📝 **متن آهنگ | Lyrics** - View song lyrics

## Mini App

The Mini App provides an enhanced web interface accessible at `https://t.me/Behimelobot/app` with:

- Beautiful purple and black theme
- Advanced search with filters
- Visual song cards
- Playlist management
- Listening history
- Responsive design

## API Integration

The bot integrates with Radio Javan API using the provided access key for:
- Music search and discovery
- Streaming URLs
- Download links
- Song metadata
- Lyrics retrieval

## Database

Uses SQLite database to store:
- User information
- Favorite songs
- Play history
- Playlists

## Color Theme

- **Primary Purple**: #9333EA
- **Secondary Black**: #1F1F1F
- **Accent Purple**: #A855F7
- **Dark Background**: #0A0A0A

## Deployment

### Local Development
```bash
python bot.py
```

### Production Deployment
1. Set up a VPS or cloud server
2. Install Python 3.8+
3. Install dependencies: `pip install -r requirements.txt`
4. Set environment variables
5. Run with process manager (PM2, systemd, etc.)

### Mini App Deployment
1. Upload `mini_app/` folder to your web hosting
2. Update Mini App URL in bot configuration
3. Ensure HTTPS is enabled

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, contact the bot at http://t.me/Behimelobot

---

**Behimelo Bot** - Your gateway to Persian music! 🎵