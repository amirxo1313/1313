from telegram import Update
from telegram.ext import ContextTypes
from api.radiojavan_api import RadioJavanAPI
from keyboards.inline_keyboards import BehimeloKeyboards
from database.db_manager import DatabaseManager

rj_api = RadioJavanAPI()

async def search_command(update: Update, context: ContextTypes.DEFAULT_TYPE):
    """Handle /search command"""
    await update.message.reply_text(
        "🔍 نوع جستجو را انتخاب کنید:",
        reply_markup=BehimeloKeyboards.search_type_selection()
    )

async def search_handler(update: Update, context: ContextTypes.DEFAULT_TYPE):
    """Handle search queries"""
    query = update.message.text
    
    # Get search type from context or default to 'song'
    search_type = context.user_data.get('search_type', 'song')
    
    # Show loading message
    loading_msg = await update.message.reply_text("🔍 در حال جستجو...")
    
    # Search using API
    results = await rj_api.search(query, search_type=search_type, limit=10)
    
    if results and len(results) > 0:
        await loading_msg.delete()
        
        # Show first 5 results
        for song in results[:5]:
            caption = (
                f"🎵 {song.get('title', 'نامشخص')}\n"
                f"🎤 {song.get('artist', 'نامشخص')}\n"
                f"💿 {song.get('album', 'نامشخص')}\n"
                f"⏱ {song.get('duration', 'نامشخص')}\n"
                f"▶️ پخش: {song.get('plays', 0):,}\n"
                f"❤️ لایک: {song.get('likes', 0):,}"
            )
            
            try:
                await update.message.reply_photo(
                    photo=song.get('photo', ''),
                    caption=caption,
                    reply_markup=BehimeloKeyboards.song_actions(song.get('id', ''))
                )
            except:
                await update.message.reply_text(
                    caption,
                    reply_markup=BehimeloKeyboards.song_actions(song.get('id', ''))
                )
        
        if len(results) > 5:
            await update.message.reply_text(
                f"✅ {len(results)} نتیجه پیدا شد. برای دیدن بیشتر از Mini App استفاده کنید."
            )
    else:
        await loading_msg.edit_text("❌ نتیجه‌ای پیدا نشد. لطفاً دوباره جستجو کنید.")

async def search_by_type(update: Update, context: ContextTypes.DEFAULT_TYPE, search_type: str):
    """Search by specific type"""
    query = update.callback_query
    await query.answer()
    
    # Store search type in context
    context.user_data['search_type'] = search_type
    
    type_names = {
        'song': 'آهنگ',
        'artist': 'خواننده',
        'album': 'آلبوم',
        'lyrics': 'متن'
    }
    
    await query.edit_message_text(
        f"🔍 جستجوی {type_names.get(search_type, 'آهنگ')}:\n\n"
        f"لطفاً نام {type_names.get(search_type, 'آهنگ')} مورد نظر را تایپ کنید:"
    )