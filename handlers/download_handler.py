from telegram import Update
from telegram.ext import ContextTypes
from api.radiojavan_api import RadioJavanAPI
from keyboards.inline_keyboards import BehimeloKeyboards
import logging

logger = logging.getLogger(__name__)
rj_api = RadioJavanAPI()

async def download_song(update: Update, context: ContextTypes.DEFAULT_TYPE, song_id: str):
    """Download song"""
    query = update.callback_query
    await query.answer("⏳ در حال آماده‌سازی دانلود...")
    
    # Get song info
    song_info = await rj_api.get_song_info(song_id)
    
    if song_info:
        # Get download URL
        download_url = await rj_api.get_download_url(song_id, quality='high')
        
        if download_url:
            try:
                await context.bot.send_audio(
                    chat_id=update.effective_chat.id,
                    audio=download_url,
                    title=song_info.get('title', 'Unknown'),
                    performer=song_info.get('artist', 'Unknown'),
                    duration=song_info.get('duration', 0),
                    thumb=song_info.get('photo', ''),
                    caption=f"⬇️ دانلود: {song_info.get('title')} - {song_info.get('artist')}"
                )
                await query.answer("✅ دانلود انجام شد!")
            except Exception as e:
                logger.error(f"Download error: {e}")
                await query.answer("❌ خطا در دانلود. لطفاً دوباره تلاش کنید.")
        else:
            await query.answer("❌ لینک دانلود یافت نشد.")
    else:
        await query.answer("❌ اطلاعات آهنگ یافت نشد.")

async def download_with_quality(update: Update, context: ContextTypes.DEFAULT_TYPE, song_id: str, quality: str):
    """Download song with specific quality"""
    query = update.callback_query
    await query.answer("⏳ در حال آماده‌سازی دانلود...")
    
    # Get song info
    song_info = await rj_api.get_song_info(song_id)
    
    if song_info:
        # Get download URL with specified quality
        download_url = await rj_api.get_download_url(song_id, quality=quality)
        
        if download_url:
            try:
                quality_text = {
                    'low': '128kbps',
                    'medium': '256kbps',
                    'high': '320kbps', 
                    'lossless': 'Lossless'
                }.get(quality, '320kbps')
                
                await context.bot.send_audio(
                    chat_id=update.effective_chat.id,
                    audio=download_url,
                    title=song_info.get('title', 'Unknown'),
                    performer=song_info.get('artist', 'Unknown'),
                    duration=song_info.get('duration', 0),
                    thumb=song_info.get('photo', ''),
                    caption=f"⬇️ دانلود: {song_info.get('title')} - {song_info.get('artist')}\n🎧 کیفیت: {quality_text}"
                )
                await query.answer(f"✅ دانلود با کیفیت {quality_text} انجام شد!")
            except Exception as e:
                logger.error(f"Download error: {e}")
                await query.answer("❌ خطا در دانلود. لطفاً دوباره تلاش کنید.")
        else:
            await query.answer("❌ لینک دانلود یافت نشد.")
    else:
        await query.answer("❌ اطلاعات آهنگ یافت نشد.")