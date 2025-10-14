import requests
import aiohttp
from typing import Optional, List, Dict
from config import RADIOJAVAN_ACCESS_KEY, RADIOJAVAN_BASE_URL

class RadioJavanAPI:
    def __init__(self):
        self.access_key = RADIOJAVAN_ACCESS_KEY
        self.base_url = RADIOJAVAN_BASE_URL
        self.headers = {
            'Authorization': f'Bearer {self.access_key}',
            'Content-Type': 'application/json'
        }
    
    async def search(self, query: str, search_type: str = 'song', limit: int = 10) -> Optional[List[Dict]]:
        """
        Search for music content
        
        Args:
            query: Search term
            search_type: 'song', 'artist', 'album', 'video', 'podcast'
            limit: Number of results (default: 10)
        
        Returns:
            List of search results or None if error
        """
        endpoint = f"{self.base_url}/search"
        params = {
            'q': query,
            'type': search_type,
            'limit': limit
        }
        
        try:
            async with aiohttp.ClientSession() as session:
                async with session.get(endpoint, headers=self.headers, params=params) as response:
                    if response.status == 200:
                        data = await response.json()
                        return data.get('results', [])
                    else:
                        print(f"Search Error: {response.status}")
                        return None
        except Exception as e:
            print(f"Search Exception: {e}")
            return None
    
    async def get_song_info(self, song_id: str) -> Optional[Dict]:
        """Get detailed song information"""
        endpoint = f"{self.base_url}/media/mp3/song/{song_id}"
        
        try:
            async with aiohttp.ClientSession() as session:
                async with session.get(endpoint, headers=self.headers) as response:
                    if response.status == 200:
                        return await response.json()
                    return None
        except Exception as e:
            print(f"Get Song Info Exception: {e}")
            return None
    
    async def get_stream_url(self, song_id: str, quality: str = 'high') -> Optional[str]:
        """
        Get streaming URL for inline playback
        
        Args:
            song_id: Song identifier
            quality: 'low' (128kbps), 'medium' (256kbps), 'high' (320kbps)
        
        Returns:
            Direct streaming URL or None
        """
        song_info = await self.get_song_info(song_id)
        if song_info:
            # Extract stream URL based on quality
            if quality == 'high' and 'hq_link' in song_info:
                return song_info['hq_link']
            elif quality == 'medium' and 'lq_link' in song_info:
                return song_info['lq_link']
            else:
                return song_info.get('link', None)
        return None
    
    async def get_download_url(self, song_id: str, quality: str = 'high') -> Optional[str]:
        """Get download URL"""
        # Same as stream URL for Radio Javan
        return await self.get_stream_url(song_id, quality)
    
    async def get_trending(self, limit: int = 20) -> Optional[List[Dict]]:
        """Get trending/popular songs"""
        endpoint = f"{self.base_url}/media/mp3/trending"
        params = {'limit': limit}
        
        try:
            async with aiohttp.ClientSession() as session:
                async with session.get(endpoint, headers=self.headers, params=params) as response:
                    if response.status == 200:
                        data = await response.json()
                        return data.get('songs', [])
                    return None
        except Exception as e:
            print(f"Get Trending Exception: {e}")
            return None
    
    async def get_latest_songs(self, limit: int = 20) -> Optional[List[Dict]]:
        """Get latest released songs"""
        endpoint = f"{self.base_url}/media/mp3/latest"
        params = {'limit': limit}
        
        try:
            async with aiohttp.ClientSession() as session:
                async with session.get(endpoint, headers=self.headers, params=params) as response:
                    if response.status == 200:
                        data = await response.json()
                        return data.get('songs', [])
                    return None
        except Exception as e:
            print(f"Get Latest Exception: {e}")
            return None
    
    async def get_artist_info(self, artist_id: str) -> Optional[Dict]:
        """Get artist information and songs"""
        endpoint = f"{self.base_url}/artist/{artist_id}"
        
        try:
            async with aiohttp.ClientSession() as session:
                async with session.get(endpoint, headers=self.headers) as response:
                    if response.status == 200:
                        return await response.json()
                    return None
        except Exception as e:
            print(f"Get Artist Info Exception: {e}")
            return None
    
    async def get_album_info(self, album_id: str) -> Optional[Dict]:
        """Get album information and track list"""
        endpoint = f"{self.base_url}/media/mp3/album/{album_id}"
        
        try:
            async with aiohttp.ClientSession() as session:
                async with session.get(endpoint, headers=self.headers) as response:
                    if response.status == 200:
                        return await response.json()
                    return None
        except Exception as e:
            print(f"Get Album Info Exception: {e}")
            return None
    
    async def get_lyrics(self, song_id: str) -> Optional[str]:
        """Get song lyrics"""
        song_info = await self.get_song_info(song_id)
        if song_info:
            return song_info.get('lyric', 'متن این آهنگ موجود نیست.')
        return None
    
    async def get_top_charts(self, chart_type: str = 'weekly', limit: int = 50) -> Optional[List[Dict]]:
        """
        Get top charts
        
        Args:
            chart_type: 'daily', 'weekly', 'monthly', 'all-time'
            limit: Number of songs
        """
        endpoint = f"{self.base_url}/media/mp3/charts/{chart_type}"
        params = {'limit': limit}
        
        try:
            async with aiohttp.ClientSession() as session:
                async with session.get(endpoint, headers=self.headers, params=params) as response:
                    if response.status == 200:
                        data = await response.json()
                        return data.get('songs', [])
                    return None
        except Exception as e:
            print(f"Get Charts Exception: {e}")
            return None