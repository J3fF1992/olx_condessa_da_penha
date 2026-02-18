# app/database/xuittwer/models_xuittwer.py
import uuid
from sqlalchemy import Column, String, DateTime, ForeignKey, Integer, Index, Boolean, Text, text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database.setup import Base

# ------------ POST ------------
class Post(Base):
    __tablename__ = "xuittwer_posts"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)
    author_id = Column(UUID(as_uuid=True), ForeignKey("moradores.id"), nullable=False, index=True)
    content = Column(String(280), nullable=False)
    image = Column(String, nullable=True)
    likes_count = Column(Integer, nullable=False, server_default=text("0"))
    comments_count = Column(Integer, nullable=False, server_default=text("0"))
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)

    author = relationship("User")
    likes = relationship("Like", back_populates="post", cascade="all, delete-orphan")
    comments = relationship("Comment", back_populates="post", cascade="all, delete-orphan")

    __table_args__ = (
        Index("ix_posts_author_created", "author_id", "created_at"),
        Index("ix_posts_created", "created_at"),
    )

# ------------ LIKE ------------
class Like(Base):
    __tablename__ = "xuittwer_likes"

    id = Column(Integer, primary_key=True, index=True)
    post_id = Column(UUID(as_uuid=True), ForeignKey("xuittwer_posts.id", ondelete="CASCADE"), nullable=False, index=True)
    user_id = Column(UUID(as_uuid=True), ForeignKey("moradores.id"), nullable=False, index=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)

    post = relationship("Post", back_populates="likes")
    user = relationship("User")

    __table_args__ = (
        Index("ix_likes_unique", "user_id", "post_id", unique=True),
    )

# ------------ COMMENT ------------
class Comment(Base):
    __tablename__ = "xuittwer_comments"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)
    post_id = Column(UUID(as_uuid=True), ForeignKey("xuittwer_posts.id", ondelete="CASCADE"), nullable=False, index=True)
    author_id = Column(UUID(as_uuid=True), ForeignKey("moradores.id"), nullable=False, index=True)
    content = Column(String(280), nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)

    post = relationship("Post", back_populates="comments")
    author = relationship("User")

    __table_args__ = (
        Index("ix_comments_post_created", "post_id", "created_at"),
    )

# ------------ FOLLOW ------------
class Follow(Base):
    __tablename__ = "xuittwer_follows"

    id = Column(Integer, primary_key=True, index=True)
    follower_id = Column(UUID(as_uuid=True), ForeignKey("moradores.id"), nullable=False, index=True)
    following_id = Column(UUID(as_uuid=True), ForeignKey("moradores.id"), nullable=False, index=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)

    __table_args__ = (
        Index("ix_follows_unique", "follower_id", "following_id", unique=True),
    )

