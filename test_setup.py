#!/usr/bin/env python3
"""
Test script to verify Behimelo Bot setup
"""

import sys
import os

def test_imports():
    """Test if all required modules can be imported"""
    print("🔍 Testing imports...")
    
    try:
        import telegram
        print("✅ python-telegram-bot imported successfully")
    except ImportError as e:
        print(f"❌ Failed to import python-telegram-bot: {e}")
        return False
    
    try:
        import aiohttp
        print("✅ aiohttp imported successfully")
    except ImportError as e:
        print(f"❌ Failed to import aiohttp: {e}")
        return False
    
    try:
        import sqlalchemy
        print("✅ sqlalchemy imported successfully")
    except ImportError as e:
        print(f"❌ Failed to import sqlalchemy: {e}")
        return False
    
    return True

def test_config():
    """Test configuration loading"""
    print("\n🔧 Testing configuration...")
    
    try:
        from config import TELEGRAM_BOT_TOKEN, RADIOJAVAN_ACCESS_KEY
        if TELEGRAM_BOT_TOKEN and RADIOJAVAN_ACCESS_KEY:
            print("✅ Configuration loaded successfully")
            return True
        else:
            print("❌ Configuration values are empty")
            return False
    except ImportError as e:
        print(f"❌ Failed to import configuration: {e}")
        return False

def test_database():
    """Test database connection"""
    print("\n🗄️ Testing database...")
    
    try:
        from database.db_manager import DatabaseManager
        db = DatabaseManager()
        db.close()
        print("✅ Database connection successful")
        return True
    except Exception as e:
        print(f"❌ Database connection failed: {e}")
        return False

def test_api():
    """Test API initialization"""
    print("\n🌐 Testing API...")
    
    try:
        from api.radiojavan_api import RadioJavanAPI
        api = RadioJavanAPI()
        print("✅ API initialized successfully")
        return True
    except Exception as e:
        print(f"❌ API initialization failed: {e}")
        return False

def main():
    """Main test function"""
    print("🧪 Behimelo Bot Setup Test\n")
    
    tests = [
        test_imports,
        test_config,
        test_database,
        test_api
    ]
    
    passed = 0
    total = len(tests)
    
    for test in tests:
        if test():
            passed += 1
        print()
    
    print(f"📊 Test Results: {passed}/{total} tests passed")
    
    if passed == total:
        print("🎉 All tests passed! Bot is ready to run.")
        print("\nTo start the bot, run: python bot.py")
    else:
        print("❌ Some tests failed. Please check the errors above.")
        sys.exit(1)

if __name__ == "__main__":
    main()