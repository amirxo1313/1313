#!/usr/bin/env python3
"""
Debug script for Behimelo Bot
"""

import asyncio
import logging
from api.radiojavan_api import RadioJavanAPI
from database.db_manager import DatabaseManager
from config import TELEGRAM_BOT_TOKEN, RADIOJAVAN_ACCESS_KEY

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

async def test_api_connection():
    """Test Radio Javan API connection"""
    print("🌐 Testing Radio Javan API connection...")
    
    try:
        api = RadioJavanAPI()
        
        # Test search
        print("  - Testing search functionality...")
        results = await api.search("تست", limit=1)
        
        if results:
            print(f"  ✅ Search successful: Found {len(results)} results")
            print(f"  📝 Sample result: {results[0].get('title', 'No title')}")
        else:
            print("  ⚠️ Search returned no results (API might be down or network issue)")
        
        # Test trending
        print("  - Testing trending functionality...")
        trending = await api.get_trending(limit=1)
        
        if trending:
            print(f"  ✅ Trending successful: Found {len(trending)} results")
        else:
            print("  ⚠️ Trending returned no results (API might be down or network issue)")
        
        print("✅ API connection test completed")
        return True
        
    except Exception as e:
        print(f"❌ API connection failed: {e}")
        return False

def test_database_connection():
    """Test database connection"""
    print("🗄️ Testing database connection...")
    
    try:
        db = DatabaseManager()
        
        # Test user creation
        print("  - Testing user creation...")
        user = db.get_or_create_user(12345, "test_user", "Test User")
        print(f"  ✅ User created/found: ID {user.id}")
        
        # Test favorites
        print("  - Testing favorites functionality...")
        success = db.add_favorite(user.id, "test_song_123", "Test Song", "Test Artist")
        if success:
            print("  ✅ Favorite added successfully")
        else:
            print("  ⚠️ Favorite already exists or failed to add")
        
        # Test if favorited
        is_fav = db.is_favorited(user.id, "test_song_123")
        print(f"  ✅ Favorite check: {is_fav}")
        
        db.close()
        print("✅ Database connection test completed")
        return True
        
    except Exception as e:
        print(f"❌ Database connection failed: {e}")
        return False

async def test_telegram_connection():
    """Test Telegram bot connection"""
    print("🤖 Testing Telegram bot connection...")
    
    try:
        from telegram import Bot
        bot = Bot(token=TELEGRAM_BOT_TOKEN)
        
        # Test getMe
        print("  - Testing bot info...")
        me = await bot.get_me()
        print(f"  ✅ Bot info: @{me.username} ({me.first_name})")
        
        print("✅ Telegram connection test completed")
        return True
        
    except Exception as e:
        print(f"❌ Telegram connection failed: {e}")
        return False

def test_configuration():
    """Test configuration values"""
    print("⚙️ Testing configuration...")
    
    try:
        from config import TELEGRAM_BOT_TOKEN, RADIOJAVAN_ACCESS_KEY, COLORS
        
        if TELEGRAM_BOT_TOKEN and len(TELEGRAM_BOT_TOKEN) > 10:
            print("  ✅ Telegram bot token is set")
        else:
            print("  ❌ Telegram bot token is invalid")
            return False
        
        if RADIOJAVAN_ACCESS_KEY and len(RADIOJAVAN_ACCESS_KEY) > 10:
            print("  ✅ Radio Javan access key is set")
        else:
            print("  ❌ Radio Javan access key is invalid")
            return False
        
        if COLORS and 'primary_purple' in COLORS:
            print("  ✅ Color configuration is set")
        else:
            print("  ❌ Color configuration is missing")
            return False
        
        print("✅ Configuration test completed")
        return True
        
    except Exception as e:
        print(f"❌ Configuration test failed: {e}")
        return False

async def main():
    """Main debug function"""
    print("🔍 Behimelo Bot Debug Tool\n")
    
    tests = [
        ("Configuration", test_configuration),
        ("Database", test_database_connection),
        ("Telegram", test_telegram_connection),
        ("API", test_api_connection),
    ]
    
    passed = 0
    total = len(tests)
    
    for test_name, test_func in tests:
        print(f"\n{'='*50}")
        print(f"Running {test_name} Test")
        print('='*50)
        
        try:
            if asyncio.iscoroutinefunction(test_func):
                result = await test_func()
            else:
                result = test_func()
            
            if result:
                passed += 1
                print(f"✅ {test_name} test PASSED")
            else:
                print(f"❌ {test_name} test FAILED")
        except Exception as e:
            print(f"❌ {test_name} test ERROR: {e}")
    
    print(f"\n{'='*50}")
    print(f"Debug Results: {passed}/{total} tests passed")
    print('='*50)
    
    if passed == total:
        print("🎉 All tests passed! Bot is ready to run.")
        print("\nTo start the bot, run: python3 bot.py")
    else:
        print("❌ Some tests failed. Please check the errors above.")
        print("\nCommon fixes:")
        print("- Check your internet connection")
        print("- Verify API keys are correct")
        print("- Ensure all dependencies are installed")
        print("- Check database permissions")

if __name__ == "__main__":
    asyncio.run(main())