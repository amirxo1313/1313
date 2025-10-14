from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from database.models import Base, User, Favorite, PlayHistory, Playlist
from config import DATABASE_URL

class DatabaseManager:
    def __init__(self):
        self.engine = create_engine(DATABASE_URL)
        Base.metadata.create_all(self.engine)
        Session = sessionmaker(bind=self.engine)
        self.session = Session()
    
    def get_or_create_user(self, telegram_id: int, username: str = None, first_name: str = None):
        """Get existing user or create new one"""
        user = self.session.query(User).filter(User.telegram_id == telegram_id).first()
        if not user:
            user = User(
                telegram_id=telegram_id,
                username=username,
                first_name=first_name
            )
            self.session.add(user)
            self.session.commit()
        return user
    
    def add_favorite(self, user_id: int, song_id: str, song_title: str, song_artist: str, song_photo: str = None):
        """Add song to user's favorites"""
        # Check if already favorited
        existing = self.session.query(Favorite).filter(
            Favorite.user_id == user_id,
            Favorite.song_id == song_id
        ).first()
        
        if not existing:
            favorite = Favorite(
                user_id=user_id,
                song_id=song_id,
                song_title=song_title,
                song_artist=song_artist,
                song_photo=song_photo
            )
            self.session.add(favorite)
            self.session.commit()
            return True
        return False
    
    def remove_favorite(self, user_id: int, song_id: str):
        """Remove song from user's favorites"""
        favorite = self.session.query(Favorite).filter(
            Favorite.user_id == user_id,
            Favorite.song_id == song_id
        ).first()
        
        if favorite:
            self.session.delete(favorite)
            self.session.commit()
            return True
        return False
    
    def is_favorited(self, user_id: int, song_id: str) -> bool:
        """Check if song is in user's favorites"""
        favorite = self.session.query(Favorite).filter(
            Favorite.user_id == user_id,
            Favorite.song_id == song_id
        ).first()
        return favorite is not None
    
    def get_user_favorites(self, user_id: int):
        """Get user's favorite songs"""
        return self.session.query(Favorite).filter(Favorite.user_id == user_id).all()
    
    def add_play_history(self, user_id: int, song_id: str):
        """Add song to play history"""
        history = PlayHistory(user_id=user_id, song_id=song_id)
        self.session.add(history)
        self.session.commit()
    
    def get_user_history(self, user_id: int, limit: int = 20):
        """Get user's play history"""
        return self.session.query(PlayHistory).filter(
            PlayHistory.user_id == user_id
        ).order_by(PlayHistory.played_at.desc()).limit(limit).all()
    
    def create_playlist(self, user_id: int, name: str, description: str = None):
        """Create new playlist"""
        playlist = Playlist(
            user_id=user_id,
            name=name,
            description=description
        )
        self.session.add(playlist)
        self.session.commit()
        return playlist
    
    def get_user_playlists(self, user_id: int):
        """Get user's playlists"""
        return self.session.query(Playlist).filter(Playlist.user_id == user_id).all()
    
    def close(self):
        """Close database session"""
        self.session.close()