from telegram import Update
from telegram.ext import ContextTypes
from api.radiojavan_api import RadioJavanAPI
from keyboards.inline_keyboards import BehimeloKeyboards
from database.db_manager import DatabaseManager

rj_api = RadioJavanAPI()

async def toggle_favorite(update: Update, context: ContextTypes.DEFAULT_TYPE, song_id: str):
    """Toggle favorite status"""
    query = update.callback_query
    user_id = update.effective_user.id
    
    db = DatabaseManager()
    
    # Check if already favorited
    is_favorited = db.is_favorited(user_id, song_id)
    
    if is_favorited:
        # Remove from favorites
        success = db.remove_favorite(user_id, song_id)
        if success:
            await query.answer("💔 از علاقه‌مندی‌ها حذف شد!")
        else:
            await query.answer("❌ خطا در حذف از علاقه‌مندی‌ها")
    else:
        # Add to favorites - get song info first
        song_info = await rj_api.get_song_info(song_id)
        if song_info:
            success = db.add_favorite(
                user_id=user_id,
                song_id=song_id,
                song_title=song_info.get('title', 'نامشخص'),
                song_artist=song_info.get('artist', 'نامشخص'),
                song_photo=song_info.get('photo', '')
            )
            if success:
                await query.answer("❤️ به علاقه‌مندی‌ها اضافه شد!")
            else:
                await query.answer("⚠️ قبلاً در علاقه‌مندی‌ها موجود است")
        else:
            await query.answer("❌ اطلاعات آهنگ یافت نشد")
    
    db.close()

async def show_favorites(update: Update, context: ContextTypes.DEFAULT_TYPE):
    """Show user's favorite songs"""
    query = update.callback_query
    user_id = update.effective_user.id
    
    db = DatabaseManager()
    favorites = db.get_user_favorites(user_id)
    db.close()
    
    if favorites:
        text = "❤️ آهنگ‌های مورد علاقه شما:\n\n"
        for i, fav in enumerate(favorites, 1):
            text += f"{i}. {fav.song_title} - {fav.song_artist}\n"
        
        await query.edit_message_text(
            text,
            reply_markup=BehimeloKeyboards.main_menu()
        )
    else:
        await query.edit_message_text(
            "❤️ هنوز آهنگی به علاقه‌مندی‌ها اضافه نکرده‌اید.\n\n"
            "برای اضافه کردن آهنگ به علاقه‌مندی‌ها، روی ❤️ کلیک کنید.",
            reply_markup=BehimeloKeyboards.main_menu()
        )