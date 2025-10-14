import re
from typing import Optional

def clean_text(text: str) -> str:
    """Clean and format text for display"""
    if not text:
        return "نامشخص"
    
    # Remove extra whitespace
    text = re.sub(r'\s+', ' ', text.strip())
    
    # Limit length
    if len(text) > 50:
        text = text[:47] + "..."
    
    return text

def format_duration(seconds: int) -> str:
    """Format duration in seconds to MM:SS format"""
    if not seconds or seconds <= 0:
        return "نامشخص"
    
    minutes = seconds // 60
    seconds = seconds % 60
    return f"{minutes:02d}:{seconds:02d}"

def format_number(number: int) -> str:
    """Format large numbers with commas"""
    if not number:
        return "0"
    
    return f"{number:,}"

def is_valid_song_id(song_id: str) -> bool:
    """Check if song ID is valid"""
    if not song_id:
        return False
    
    # Basic validation - should be alphanumeric
    return bool(re.match(r'^[a-zA-Z0-9_-]+$', song_id))

def truncate_text(text: str, max_length: int = 30) -> str:
    """Truncate text to specified length"""
    if not text:
        return "نامشخص"
    
    if len(text) <= max_length:
        return text
    
    return text[:max_length-3] + "..."

def get_quality_text(quality: str) -> str:
    """Get human-readable quality text"""
    quality_map = {
        'low': '128kbps',
        'medium': '256kbps',
        'high': '320kbps',
        'lossless': 'Lossless'
    }
    
    return quality_map.get(quality, '320kbps')

def escape_markdown(text: str) -> str:
    """Escape special characters for Markdown"""
    if not text:
        return ""
    
    # Escape Markdown special characters
    special_chars = ['_', '*', '[', ']', '(', ')', '~', '`', '>', '#', '+', '-', '=', '|', '{', '}', '.', '!']
    
    for char in special_chars:
        text = text.replace(char, f'\\{char}')
    
    return text