from telegram import Update
from telegram.ext import ContextTypes
from keyboards.inline_keyboards import BehimeloKeyboards
from database.db_manager import DatabaseManager

async def start_command(update: Update, context: ContextTypes.DEFAULT_TYPE):
    """Handle /start command"""
    user = update.effective_user
    
    # Initialize database
    db = DatabaseManager()
    db.get_or_create_user(
        telegram_id=user.id,
        username=user.username,
        first_name=user.first_name
    )
    db.close()
    
    welcome_message = (
        f"🎵 سلام {user.first_name}! به ربات بهیملو خوش اومدی\n\n"
        f"با این ربات می‌تونی:\n"
        f"✅ آهنگ‌های ایرانی رو جستجو کنی\n"
        f"✅ آنلاین گوش بدی\n"
        f"✅ دانلود کنی\n"
        f"✅ پلی‌لیست بسازی\n\n"
        f"🎼 برای شروع، یکی از گزینه‌های زیر رو انتخاب کن:"
    )
    
    await update.message.reply_text(
        welcome_message,
        reply_markup=BehimeloKeyboards.main_menu()
    )