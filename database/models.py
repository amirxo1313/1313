from sqlalchemy import create_engine, Column, Integer, String, DateTime, Boolean, ForeignKey
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import relationship
from datetime import datetime

Base = declarative_base()

class User(Base):
    __tablename__ = 'users'
    
    id = Column(Integer, primary_key=True)
    telegram_id = Column(Integer, unique=True, nullable=False)
    username = Column(String, nullable=True)
    first_name = Column(String, nullable=True)
    language = Column(String, default='fa')
    created_at = Column(DateTime, default=datetime.utcnow)
    
    favorites = relationship('Favorite', back_populates='user')
    history = relationship('PlayHistory', back_populates='user')

class Favorite(Base):
    __tablename__ = 'favorites'
    
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey('users.id'))
    song_id = Column(String, nullable=False)
    song_title = Column(String)
    song_artist = Column(String)
    song_photo = Column(String)
    added_at = Column(DateTime, default=datetime.utcnow)
    
    user = relationship('User', back_populates='favorites')

class PlayHistory(Base):
    __tablename__ = 'play_history'
    
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey('users.id'))
    song_id = Column(String, nullable=False)
    played_at = Column(DateTime, default=datetime.utcnow)
    
    user = relationship('User', back_populates='history')

class Playlist(Base):
    __tablename__ = 'playlists'
    
    id = Column(Integer, primary_key=True)
    user_id = Column(Integer, ForeignKey('users.id'))
    name = Column(String, nullable=False)
    description = Column(String)
    created_at = Column(DateTime, default=datetime.utcnow)