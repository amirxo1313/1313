from telegram import InlineKeyboardButton, InlineKeyboardMarkup

class BehimeloKeyboards:
    
    @staticmethod
    def main_menu():
        """Main menu keyboard"""
        keyboard = [
            [
                InlineKeyboardButton("🔍 جستجو", callback_data='menu_search'),
                InlineKeyboardButton("📊 پرطرفدار", callback_data='menu_trending')
            ],
            [
                InlineKeyboardButton("🆕 جدیدترین", callback_data='menu_latest'),
                InlineKeyboardButton("🎤 خواننده‌ها", callback_data='menu_artists')
            ],
            [
                InlineKeyboardButton("💿 آلبوم‌ها", callback_data='menu_albums'),
                InlineKeyboardButton("❤️ علاقه‌مندی‌ها", callback_data='menu_favorites')
            ],
            [
                InlineKeyboardButton("🎵 Mini App", web_app={'url': 'https://t.me/Behimelobot/app'}),
                InlineKeyboardButton("⚙️ تنظیمات", callback_data='menu_settings')
            ]
        ]
        return InlineKeyboardMarkup(keyboard)
    
    @staticmethod
    def song_actions(song_id: str, is_favorited: bool = False):
        """Action buttons for a song"""
        fav_text = "💔 حذف از علاقه‌مندی‌ها" if is_favorited else "❤️ افزودن به علاقه‌مندی‌ها"
        
        keyboard = [
            [
                InlineKeyboardButton("▶️ پخش آنلاین", callback_data=f'play_{song_id}'),
                InlineKeyboardButton("⬇️ دانلود", callback_data=f'download_{song_id}')
            ],
            [
                InlineKeyboardButton(fav_text, callback_data=f'fav_{song_id}'),
                InlineKeyboardButton("📝 متن آهنگ", callback_data=f'lyrics_{song_id}')
            ],
            [
                InlineKeyboardButton("🔙 بازگشت", callback_data='back_to_menu')
            ]
        ]
        return InlineKeyboardMarkup(keyboard)
    
    @staticmethod
    def quality_selection(song_id: str, action: str = 'play'):
        """Quality selection keyboard"""
        keyboard = [
            [
                InlineKeyboardButton("🔴 128kbps", callback_data=f'{action}_low_{song_id}'),
                InlineKeyboardButton("🟡 256kbps", callback_data=f'{action}_medium_{song_id}')
            ],
            [
                InlineKeyboardButton("🟢 320kbps", callback_data=f'{action}_high_{song_id}'),
                InlineKeyboardButton("💎 Lossless", callback_data=f'{action}_lossless_{song_id}')
            ],
            [
                InlineKeyboardButton("🔙 بازگشت", callback_data=f'song_{song_id}')
            ]
        ]
        return InlineKeyboardMarkup(keyboard)
    
    @staticmethod
    def search_type_selection():
        """Search type selection"""
        keyboard = [
            [
                InlineKeyboardButton("🎵 آهنگ", callback_data='search_type_song'),
                InlineKeyboardButton("🎤 خواننده", callback_data='search_type_artist')
            ],
            [
                InlineKeyboardButton("💿 آلبوم", callback_data='search_type_album'),
                InlineKeyboardButton("📝 متن", callback_data='search_type_lyrics')
            ],
            [
                InlineKeyboardButton("🔙 منوی اصلی", callback_data='back_to_menu')
            ]
        ]
        return InlineKeyboardMarkup(keyboard)
    
    @staticmethod
    def pagination(current_page: int, total_pages: int, prefix: str):
        """Pagination keyboard"""
        keyboard = []
        
        nav_buttons = []
        if current_page > 1:
            nav_buttons.append(InlineKeyboardButton("⬅️ قبلی", callback_data=f'{prefix}_page_{current_page-1}'))
        
        nav_buttons.append(InlineKeyboardButton(f"📄 {current_page}/{total_pages}", callback_data='page_info'))
        
        if current_page < total_pages:
            nav_buttons.append(InlineKeyboardButton("بعدی ➡️", callback_data=f'{prefix}_page_{current_page+1}'))
        
        keyboard.append(nav_buttons)
        keyboard.append([InlineKeyboardButton("🔙 بازگشت", callback_data='back_to_menu')])
        
        return InlineKeyboardMarkup(keyboard)
    
    @staticmethod
    def song_list(songs: list, current_page: int = 1, total_pages: int = 1, prefix: str = 'songs'):
        """Song list with pagination"""
        keyboard = []
        
        # Add song buttons (max 5 per page)
        start_idx = (current_page - 1) * 5
        end_idx = start_idx + 5
        
        for song in songs[start_idx:end_idx]:
            title = song.get('title', 'نامشخص')[:30] + '...' if len(song.get('title', '')) > 30 else song.get('title', 'نامشخص')
            artist = song.get('artist', 'نامشخص')[:20] + '...' if len(song.get('artist', '')) > 20 else song.get('artist', 'نامشخص')
            
            keyboard.append([
                InlineKeyboardButton(
                    f"🎵 {title} - {artist}",
                    callback_data=f'song_{song.get("id", "")}'
                )
            ])
        
        # Add pagination
        if total_pages > 1:
            nav_buttons = []
            if current_page > 1:
                nav_buttons.append(InlineKeyboardButton("⬅️ قبلی", callback_data=f'{prefix}_page_{current_page-1}'))
            
            nav_buttons.append(InlineKeyboardButton(f"📄 {current_page}/{total_pages}", callback_data='page_info'))
            
            if current_page < total_pages:
                nav_buttons.append(InlineKeyboardButton("بعدی ➡️", callback_data=f'{prefix}_page_{current_page+1}'))
            
            keyboard.append(nav_buttons)
        
        keyboard.append([InlineKeyboardButton("🔙 منوی اصلی", callback_data='back_to_menu')])
        
        return InlineKeyboardMarkup(keyboard)
    
    @staticmethod
    def settings_menu():
        """Settings menu keyboard"""
        keyboard = [
            [
                InlineKeyboardButton("🌐 زبان", callback_data='setting_language'),
                InlineKeyboardButton("🎵 کیفیت", callback_data='setting_quality')
            ],
            [
                InlineKeyboardButton("🔔 اعلانات", callback_data='setting_notifications'),
                InlineKeyboardButton("📊 آمار", callback_data='setting_stats')
            ],
            [
                InlineKeyboardButton("🔙 منوی اصلی", callback_data='back_to_menu')
            ]
        ]
        return InlineKeyboardMarkup(keyboard)