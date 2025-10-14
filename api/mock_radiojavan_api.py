"""
Mock Radio Javan API for testing purposes
"""

from typing import Optional, List, Dict
import asyncio

class MockRadioJavanAPI:
    """Mock implementation of Radio Javan API for testing"""
    
    def __init__(self):
        self.mock_songs = [
            {
                'id': 'test_song_1',
                'title': 'آهنگ تست ۱',
                'artist': 'خواننده تست',
                'album': 'آلبوم تست',
                'duration': 180,
                'photo': 'https://via.placeholder.com/300x300/9333EA/FFFFFF?text=Test+Song',
                'plays': 1000,
                'likes': 50,
                'hq_link': 'https://example.com/test_song_hq.mp3',
                'lq_link': 'https://example.com/test_song_lq.mp3',
                'link': 'https://example.com/test_song.mp3',
                'lyric': 'متن آهنگ تست\nاین یک آهنگ تست است.'
            },
            {
                'id': 'test_song_2',
                'title': 'آهنگ تست ۲',
                'artist': 'خواننده دیگر',
                'album': 'آلبوم دیگر',
                'duration': 240,
                'photo': 'https://via.placeholder.com/300x300/1F1F1F/FFFFFF?text=Test+Song+2',
                'plays': 2000,
                'likes': 100,
                'hq_link': 'https://example.com/test_song2_hq.mp3',
                'lq_link': 'https://example.com/test_song2_lq.mp3',
                'link': 'https://example.com/test_song2.mp3',
                'lyric': 'متن آهنگ تست ۲\nاین آهنگ دوم تست است.'
            }
        ]
    
    async def search(self, query: str, search_type: str = 'song', limit: int = 10) -> Optional[List[Dict]]:
        """Mock search functionality"""
        await asyncio.sleep(0.1)  # Simulate network delay
        
        # Filter songs based on query
        filtered_songs = []
        for song in self.mock_songs:
            if query.lower() in song['title'].lower() or query.lower() in song['artist'].lower():
                filtered_songs.append(song)
        
        return filtered_songs[:limit]
    
    async def get_song_info(self, song_id: str) -> Optional[Dict]:
        """Mock get song info"""
        await asyncio.sleep(0.1)
        
        for song in self.mock_songs:
            if song['id'] == song_id:
                return song
        return None
    
    async def get_stream_url(self, song_id: str, quality: str = 'high') -> Optional[str]:
        """Mock get stream URL"""
        song_info = await self.get_song_info(song_id)
        if song_info:
            if quality == 'high':
                return song_info.get('hq_link')
            elif quality == 'medium':
                return song_info.get('lq_link')
            else:
                return song_info.get('link')
        return None
    
    async def get_download_url(self, song_id: str, quality: str = 'high') -> Optional[str]:
        """Mock get download URL"""
        return await self.get_stream_url(song_id, quality)
    
    async def get_trending(self, limit: int = 20) -> Optional[List[Dict]]:
        """Mock get trending songs"""
        await asyncio.sleep(0.1)
        return self.mock_songs[:limit]
    
    async def get_latest_songs(self, limit: int = 20) -> Optional[List[Dict]]:
        """Mock get latest songs"""
        await asyncio.sleep(0.1)
        return self.mock_songs[:limit]
    
    async def get_artist_info(self, artist_id: str) -> Optional[Dict]:
        """Mock get artist info"""
        await asyncio.sleep(0.1)
        return {
            'id': artist_id,
            'name': 'خواننده تست',
            'songs': self.mock_songs
        }
    
    async def get_album_info(self, album_id: str) -> Optional[Dict]:
        """Mock get album info"""
        await asyncio.sleep(0.1)
        return {
            'id': album_id,
            'name': 'آلبوم تست',
            'songs': self.mock_songs
        }
    
    async def get_lyrics(self, song_id: str) -> Optional[str]:
        """Mock get lyrics"""
        song_info = await self.get_song_info(song_id)
        if song_info:
            return song_info.get('lyric', 'متن این آهنگ موجود نیست.')
        return None
    
    async def get_top_charts(self, chart_type: str = 'weekly', limit: int = 50) -> Optional[List[Dict]]:
        """Mock get top charts"""
        await asyncio.sleep(0.1)
        return self.mock_songs[:limit]