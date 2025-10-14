from telegram import Update
from telegram.ext import ContextTypes
from api.radiojavan_api import RadioJavanAPI
from database.db_manager import DatabaseManager
import logging

logger = logging.getLogger(__name__)
rj_api = RadioJavanAPI()

async def play_song(update: Update, context: ContextTypes.DEFAULT_TYPE, song_id: str):
    """Play song inline"""
    query = update.callback_query
    await query.answer("⏳ در حال آماده‌سازی...")
    
    # Get song info
    song_info = await rj_api.get_song_info(song_id)
    
    if song_info:
        # Get stream URL
        stream_url = await rj_api.get_stream_url(song_id, quality='high')
        
        if stream_url:
            try:
                # Add to play history
                db = DatabaseManager()
                db.add_play_history(update.effective_user.id, song_id)
                db.close()
                
                await context.bot.send_audio(
                    chat_id=update.effective_chat.id,
                    audio=stream_url,
                    title=song_info.get('title', 'Unknown'),
                    performer=song_info.get('artist', 'Unknown'),
                    duration=song_info.get('duration', 0),
                    thumb=song_info.get('photo', ''),
                    caption=f"🎵 {song_info.get('title')} - {song_info.get('artist')}"
                )
                await query.answer("✅ در حال پخش!")
            except Exception as e:
                logger.error(f"Play error: {e}")
                await query.answer("❌ خطا در پخش. لطفاً دوباره تلاش کنید.")
        else:
            await query.answer("❌ لینک پخش یافت نشد.")
    else:
        await query.answer("❌ اطلاعات آهنگ یافت نشد.")

async def play_with_quality(update: Update, context: ContextTypes.DEFAULT_TYPE, song_id: str, quality: str):
    """Play song with specific quality"""
    query = update.callback_query
    await query.answer("⏳ در حال آماده‌سازی...")
    
    # Get song info
    song_info = await rj_api.get_song_info(song_id)
    
    if song_info:
        # Get stream URL with specified quality
        stream_url = await rj_api.get_stream_url(song_id, quality=quality)
        
        if stream_url:
            try:
                # Add to play history
                db = DatabaseManager()
                db.add_play_history(update.effective_user.id, song_id)
                db.close()
                
                quality_text = {
                    'low': '128kbps',
                    'medium': '256kbps', 
                    'high': '320kbps',
                    'lossless': 'Lossless'
                }.get(quality, '320kbps')
                
                await context.bot.send_audio(
                    chat_id=update.effective_chat.id,
                    audio=stream_url,
                    title=song_info.get('title', 'Unknown'),
                    performer=song_info.get('artist', 'Unknown'),
                    duration=song_info.get('duration', 0),
                    thumb=song_info.get('photo', ''),
                    caption=f"🎵 {song_info.get('title')} - {song_info.get('artist')}\n🎧 کیفیت: {quality_text}"
                )
                await query.answer(f"✅ در حال پخش با کیفیت {quality_text}!")
            except Exception as e:
                logger.error(f"Play error: {e}")
                await query.answer("❌ خطا در پخش. لطفاً دوباره تلاش کنید.")
        else:
            await query.answer("❌ لینک پخش یافت نشد.")
    else:
        await query.answer("❌ اطلاعات آهنگ یافت نشد.")