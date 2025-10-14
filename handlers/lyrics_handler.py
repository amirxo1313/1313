from telegram import Update
from telegram.ext import ContextTypes
from api.radiojavan_api import RadioJavanAPI
import logging

logger = logging.getLogger(__name__)
rj_api = RadioJavanAPI()

async def show_lyrics(update: Update, context: ContextTypes.DEFAULT_TYPE, song_id: str):
    """Show song lyrics"""
    query = update.callback_query
    await query.answer("⏳ در حال دریافت متن...")
    
    lyrics = await rj_api.get_lyrics(song_id)
    
    if lyrics:
        song_info = await rj_api.get_song_info(song_id)
        title = song_info.get('title', 'نامشخص') if song_info else 'نامشخص'
        artist = song_info.get('artist', 'نامشخص') if song_info else 'نامشخص'
        
        lyrics_text = f"📝 متن آهنگ:\n{title} - {artist}\n\n{lyrics}"
        
        # Split long lyrics into chunks if needed
        if len(lyrics_text) > 4000:
            chunks = [lyrics_text[i:i+4000] for i in range(0, len(lyrics_text), 4000)]
            for i, chunk in enumerate(chunks):
                if i == 0:
                    await context.bot.send_message(
                        chat_id=update.effective_chat.id,
                        text=chunk
                    )
                else:
                    await context.bot.send_message(
                        chat_id=update.effective_chat.id,
                        text=chunk
                    )
        else:
            try:
                await context.bot.send_message(
                    chat_id=update.effective_chat.id,
                    text=lyrics_text
                )
            except Exception as e:
                logger.error(f"Send lyrics error: {e}")
                await query.answer("❌ خطا در نمایش متن.")
                return
        
        await query.answer("✅ متن ارسال شد!")
    else:
        await query.answer("❌ متن این آهنگ موجود نیست.")