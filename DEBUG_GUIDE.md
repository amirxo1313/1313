# Behimelo Bot Debug Guide 🔍

This guide helps you debug and test the Behimelo Telegram music bot.

## Quick Debug Commands

### 1. Run Basic Tests
```bash
python3 test_setup.py
```

### 2. Run Comprehensive Debug
```bash
python3 debug_bot.py
```

### 3. Test with Mock API
```bash
python3 test_bot.py
```

### 4. Run Production Bot
```bash
python3 bot.py
```

## Common Issues and Solutions

### Issue 1: Import Errors
**Error**: `ModuleNotFoundError: No module named 'telegram'`

**Solution**:
```bash
pip3 install -r requirements.txt
```

### Issue 2: Database Errors
**Error**: `sqlalchemy.exc.OperationalError`

**Solution**:
- Check if SQLite is installed
- Verify database permissions
- Delete `behimelo_bot.db` to reset database

### Issue 3: API Connection Errors
**Error**: `Cannot connect to host api.radiojavan.com`

**Solutions**:
- Check internet connection
- Verify API key is correct
- Use test mode: `python3 test_bot.py`

### Issue 4: Telegram Bot Errors
**Error**: `telegram.error.Unauthorized`

**Solutions**:
- Verify bot token is correct
- Check if bot is active on @BotFather
- Ensure bot has proper permissions

### Issue 5: Permission Errors
**Error**: `PermissionError: [Errno 13] Permission denied`

**Solutions**:
```bash
chmod +x *.py
sudo chown -R $USER:$USER .
```

## Debug Modes

### 1. Verbose Logging
Add to `bot.py`:
```python
logging.basicConfig(level=logging.DEBUG)
```

### 2. Mock API Mode
Use `test_bot.py` instead of `bot.py` for testing without real API calls.

### 3. Database Debug
```python
from database.db_manager import DatabaseManager
db = DatabaseManager()
# Add debug prints
db.close()
```

## Testing Checklist

- [ ] All dependencies installed
- [ ] Configuration values set
- [ ] Database connection works
- [ ] Telegram bot token valid
- [ ] API connection works (or use mock)
- [ ] Bot responds to /start
- [ ] Search functionality works
- [ ] Callback buttons work
- [ ] Mini App loads

## Performance Monitoring

### Memory Usage
```bash
ps aux | grep python
```

### Log Analysis
```bash
tail -f bot.log
```

### Database Size
```bash
ls -lh behimelo_bot.db
```

## Production Deployment Debug

### 1. Check Service Status
```bash
systemctl status behimelo-bot
```

### 2. View Logs
```bash
journalctl -u behimelo-bot -f
```

### 3. Restart Service
```bash
sudo systemctl restart behimelo-bot
```

## Mini App Debug

### 1. Check HTML Syntax
```bash
python3 -m http.server 8000
# Visit http://localhost:8000/mini_app/
```

### 2. Test Telegram Web App
- Open bot in Telegram
- Click Mini App button
- Check browser console for errors

## API Debug

### 1. Test API Manually
```python
import asyncio
from api.radiojavan_api import RadioJavanAPI

async def test():
    api = RadioJavanAPI()
    results = await api.search("test")
    print(results)

asyncio.run(test())
```

### 2. Check API Response
```python
import aiohttp

async def test_api():
    async with aiohttp.ClientSession() as session:
        async with session.get('https://api.radiojavan.com/api2/search?q=test') as resp:
            print(await resp.text())

asyncio.run(test_api())
```

## Error Codes

| Code | Meaning | Solution |
|------|---------|----------|
| 401 | Unauthorized | Check bot token |
| 403 | Forbidden | Check bot permissions |
| 404 | Not found | Check API endpoint |
| 429 | Rate limited | Wait and retry |
| 500 | Server error | Check API status |

## Debug Tools

### 1. Bot Status Check
```bash
curl -X GET "https://api.telegram.org/bot<TOKEN>/getMe"
```

### 2. Database Inspector
```bash
sqlite3 behimelo_bot.db
.tables
.schema users
```

### 3. Network Test
```bash
ping api.radiojavan.com
curl -I https://api.radiojavan.com
```

## Getting Help

1. Check logs: `tail -f bot.log`
2. Run debug script: `python3 debug_bot.py`
3. Test with mock API: `python3 test_bot.py`
4. Check Telegram bot status
5. Verify API connectivity

## Quick Fixes

### Reset Everything
```bash
rm behimelo_bot.db
pip3 install -r requirements.txt --force-reinstall
python3 test_setup.py
```

### Update Dependencies
```bash
pip3 install --upgrade -r requirements.txt
```

### Clear Cache
```bash
rm -rf __pycache__/
rm -rf .pytest_cache/
```

---

**Remember**: Always test with the mock API first before using the real API in production!