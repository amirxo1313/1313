#!/usr/bin/env python3
"""
Test version of Behimelo Bot using mock API
"""

import logging
from telegram import Update
from telegram.ext import (
    Application,
    CommandHandler,
    MessageHandler,
    CallbackQueryHandler,
    filters,
    ContextTypes
)
from config import TELEGRAM_BOT_TOKEN
from keyboards.inline_keyboards import BehimeloKeyboards
from api.mock_radiojavan_api import MockRadioJavanAPI
from handlers.start_handler import start_command
from handlers.search_handler import search_command, search_handler
from handlers.callback_handler import callback_handler
from database.db_manager import DatabaseManager

# Configure logging
logging.basicConfig(
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    level=logging.INFO
)
logger = logging.getLogger(__name__)

# Initialize Mock API
rj_api = MockRadioJavanAPI()

async def error_handler(update: Update, context: ContextTypes.DEFAULT_TYPE):
    """Handle errors"""
    logger.error(f"Update {update} caused error {context.error}")

def main():
    """Start the test bot"""
    # Create application
    application = Application.builder().token(TELEGRAM_BOT_TOKEN).build()
    
    # Initialize database
    db = DatabaseManager()
    db.close()
    
    # Add handlers
    application.add_handler(CommandHandler("start", start_command))
    application.add_handler(CommandHandler("search", search_command))
    application.add_handler(MessageHandler(filters.TEXT & ~filters.COMMAND, search_handler))
    application.add_handler(CallbackQueryHandler(callback_handler))
    
    # Add error handler
    application.add_error_handler(error_handler)
    
    # Start bot
    logger.info("🎵 Behimelo Test Bot is starting...")
    logger.info("📝 Using Mock API for testing")
    application.run_polling(allowed_updates=Update.ALL_TYPES)

if __name__ == '__main__':
    main()