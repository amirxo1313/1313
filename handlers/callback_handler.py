from telegram import Update
from telegram.ext import ContextTypes
from api.radiojavan_api import RadioJavanAPI
from keyboards.inline_keyboards import BehimeloKeyboards
from handlers.playback_handler import play_song, play_with_quality
from handlers.download_handler import download_song, download_with_quality
from handlers.favorites_handler import toggle_favorite, show_favorites
from handlers.lyrics_handler import show_lyrics
import logging

logger = logging.getLogger(__name__)
rj_api = RadioJavanAPI()

async def callback_handler(update: Update, context: ContextTypes.DEFAULT_TYPE):
    """Handle all callback queries"""
    query = update.callback_query
    
    if not query or not query.data:
        return
    
    await query.answer()
    
    data = query.data
    
    try:
        # Main menu callbacks
        if data == 'menu_search':
            await query.edit_message_text(
                "🔍 نوع جستجو را انتخاب کنید:",
                reply_markup=BehimeloKeyboards.search_type_selection()
            )
        
        elif data == 'menu_trending':
            await show_trending(update, context)
        
        elif data == 'menu_latest':
            await show_latest(update, context)
        
        elif data == 'menu_artists':
            await query.edit_message_text(
                "🎤 جستجوی خواننده:\n\nلطفاً نام خواننده مورد نظر را تایپ کنید:",
                reply_markup=BehimeloKeyboards.main_menu()
            )
        
        elif data == 'menu_albums':
            await query.edit_message_text(
                "💿 جستجوی آلبوم:\n\nلطفاً نام آلبوم مورد نظر را تایپ کنید:",
                reply_markup=BehimeloKeyboards.main_menu()
            )
        
        elif data == 'menu_favorites':
            await show_favorites(update, context)
        
        elif data == 'menu_settings':
            await query.edit_message_text(
                "⚙️ تنظیمات:",
                reply_markup=BehimeloKeyboards.settings_menu()
            )
        
        # Search type callbacks
        elif data.startswith('search_type_'):
            search_type = data.split('_')[2]
            await query.edit_message_text(
                f"🔍 جستجوی {search_type}:\n\nلطفاً نام {search_type} مورد نظر را تایپ کنید:",
                reply_markup=BehimeloKeyboards.main_menu()
            )
        
        # Song action callbacks
        elif data.startswith('play_'):
            parts = data.split('_')
            if len(parts) == 3:  # play_quality_songid
                quality = parts[1]
                song_id = parts[2]
                await play_with_quality(update, context, song_id, quality)
            elif len(parts) == 2:  # play_songid
                song_id = parts[1]
                await play_song(update, context, song_id)
        
        elif data.startswith('download_'):
            parts = data.split('_')
            if len(parts) == 3:  # download_quality_songid
                quality = parts[1]
                song_id = parts[2]
                await download_with_quality(update, context, song_id, quality)
            elif len(parts) == 2:  # download_songid
                song_id = parts[1]
                await download_song(update, context, song_id)
        
        elif data.startswith('lyrics_'):
            song_id = data.split('_')[1]
            await show_lyrics(update, context, song_id)
        
        elif data.startswith('fav_'):
            song_id = data.split('_')[1]
            await toggle_favorite(update, context, song_id)
        
        # Back to menu
        elif data == 'back_to_menu':
            await query.edit_message_text(
                "🎵 منوی اصلی:",
                reply_markup=BehimeloKeyboards.main_menu()
            )
        
        # Page info
        elif data == 'page_info':
            await query.answer("📄 اطلاعات صفحه")
        
        else:
            await query.answer("❌ دستور نامعتبر")
    
    except Exception as e:
        logger.error(f"Callback handler error: {e}")
        await query.answer("❌ خطا در پردازش درخواست")

async def show_trending(update: Update, context: ContextTypes.DEFAULT_TYPE):
    """Show trending songs"""
    query = update.callback_query
    loading_msg = await query.edit_message_text("📊 در حال دریافت پرطرفدارترین‌ها...")
    
    trending = await rj_api.get_trending(limit=10)
    
    if trending:
        text = "📊 پرطرفدارترین آهنگ‌ها:\n\n"
        for i, song in enumerate(trending, 1):
            text += f"{i}. {song.get('title', 'نامشخص')} - {song.get('artist', 'نامشخص')}\n"
        
        await loading_msg.edit_text(
            text,
            reply_markup=BehimeloKeyboards.main_menu()
        )
    else:
        await loading_msg.edit_text(
            "❌ خطا در دریافت آهنگ‌های پرطرفدار",
            reply_markup=BehimeloKeyboards.main_menu()
        )

async def show_latest(update: Update, context: ContextTypes.DEFAULT_TYPE):
    """Show latest songs"""
    query = update.callback_query
    loading_msg = await query.edit_message_text("🆕 در حال دریافت جدیدترین‌ها...")
    
    latest = await rj_api.get_latest_songs(limit=10)
    
    if latest:
        text = "🆕 جدیدترین آهنگ‌ها:\n\n"
        for i, song in enumerate(latest, 1):
            text += f"{i}. {song.get('title', 'نامشخص')} - {song.get('artist', 'نامشخص')}\n"
        
        await loading_msg.edit_text(
            text,
            reply_markup=BehimeloKeyboards.main_menu()
        )
    else:
        await loading_msg.edit_text(
            "❌ خطا در دریافت جدیدترین آهنگ‌ها",
            reply_markup=BehimeloKeyboards.main_menu()
        )