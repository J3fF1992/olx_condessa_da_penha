# app/database/informe/models_informe.py
import uuid
import enum
from sqlalchemy import Column, String, DateTime, ForeignKey, Integer, Index, Boolean, Text, text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from sqlalchemy import Enum as SAEnum
from app.database.setup import Base

class PostPriority(enum.Enum):
    normal = "normal"
    importante = "importante"
    urgente = "urgente"

# ------------ POST ------------
class InformePost(Base):
    __tablename__ = "informe_posts"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)
    author_id = Column(UUID(as_uuid=True), ForeignKey("moradores.id"), nullable=False)
    title = Column(String(200), nullable=False)
    content = Column(Text, nullable=False)
    category = Column(String(50), nullable=False, index=True)
    priority = Column(SAEnum(PostPriority, name="post_priority"), nullable=False, default=PostPriority.normal.value)
    is_featured = Column(Boolean, nullable=False, server_default=text("false"))
    is_pinned = Column(Boolean, nullable=False, server_default=text("false"))
    views_count = Column(Integer, nullable=False, server_default=text("0"))
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    author = relationship("User")
    attachments = relationship("InformeAttachment", back_populates="post", cascade="all, delete-orphan")

    __table_args__ = (Index("ix_informe_posts_priority", "priority", "created_at"),)

# ------------ ATTACHMENT ------------
class InformeAttachment(Base):
    __tablename__ = "informe_attachments"

    id = Column(Integer, primary_key=True, index=True)
    post_id = Column(UUID(as_uuid=True), ForeignKey("informe_posts.id", ondelete="CASCADE"), nullable=False)
    file_path = Column(String, nullable=False)
    file_name = Column(String(200), nullable=False)
    file_type = Column(String(50), nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)

    post = relationship("InformePost", back_populates="attachments")

