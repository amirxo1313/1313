import os
from dotenv import load_dotenv

load_dotenv()

# Telegram Bot Configuration
TELEGRAM_BOT_TOKEN = "7499539828:AAHECNzHd_XPHPXzjD2g24F6glL__gkLXWk"

# Radio Javan API Configuration
RADIOJAVAN_ACCESS_KEY = "720466:3bb9f3a71ee015a604dd23af3f92c426"
RADIOJAVAN_BASE_URL = "https://api.radiojavan.com/api2"

# Color Theme
COLORS = {
    'primary_purple': '#9333EA',
    'secondary_black': '#1F1F1F',
    'accent_purple': '#A855F7',
    'dark_background': '#0A0A0A',
    'text_white': '#FFFFFF',
    'text_gray': '#9CA3AF'
}

# Bot Settings
MAX_SEARCH_RESULTS = 10
CACHE_DURATION = 3600  # 1 hour
DOWNLOAD_QUALITY = 'high'  # low, medium, high, lossless

# Database Configuration
DATABASE_URL = "sqlite:///behimelo_bot.db"