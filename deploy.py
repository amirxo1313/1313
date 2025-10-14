#!/usr/bin/env python3
"""
Deployment script for Behimelo Bot
"""

import os
import sys
import subprocess
import logging

def check_python_version():
    """Check if Python version is compatible"""
    if sys.version_info < (3, 8):
        print("❌ Python 3.8 or higher is required")
        sys.exit(1)
    print("✅ Python version check passed")

def install_dependencies():
    """Install required dependencies"""
    print("📦 Installing dependencies...")
    try:
        subprocess.check_call([sys.executable, "-m", "pip", "install", "-r", "requirements.txt"])
        print("✅ Dependencies installed successfully")
    except subprocess.CalledProcessError as e:
        print(f"❌ Failed to install dependencies: {e}")
        sys.exit(1)

def check_environment():
    """Check if environment variables are set"""
    required_vars = ['TELEGRAM_BOT_TOKEN', 'RADIOJAVAN_ACCESS_KEY']
    missing_vars = []
    
    for var in required_vars:
        if not os.getenv(var):
            missing_vars.append(var)
    
    if missing_vars:
        print(f"❌ Missing environment variables: {', '.join(missing_vars)}")
        print("Please set them using:")
        for var in missing_vars:
            print(f"export {var}='your_value_here'")
        sys.exit(1)
    
    print("✅ Environment variables check passed")

def create_database():
    """Initialize database"""
    print("🗄️ Initializing database...")
    try:
        from database.db_manager import DatabaseManager
        db = DatabaseManager()
        db.close()
        print("✅ Database initialized successfully")
    except Exception as e:
        print(f"❌ Failed to initialize database: {e}")
        sys.exit(1)

def main():
    """Main deployment function"""
    print("🚀 Starting Behimelo Bot deployment...")
    
    # Check Python version
    check_python_version()
    
    # Install dependencies
    install_dependencies()
    
    # Check environment variables
    check_environment()
    
    # Initialize database
    create_database()
    
    print("\n✅ Deployment completed successfully!")
    print("\n🎵 To start the bot, run:")
    print("python bot.py")
    print("\n📱 Bot URL: http://t.me/Behimelobot")
    print("🌐 Mini App: https://t.me/Behimelobot/app")

if __name__ == "__main__":
    main()