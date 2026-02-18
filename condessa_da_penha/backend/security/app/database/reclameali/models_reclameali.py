# app/database/reclameali/models_reclameali.py
import uuid
import enum
from sqlalchemy import Column, String, DateTime, ForeignKey, Integer, Index, Text, text
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from sqlalchemy import Enum as SAEnum
from app.database.setup import Base

class ComplaintStatus(enum.Enum):
    aberta = "aberta"
    em_analise = "em_analise"
    resolvida = "resolvida"
    arquivada = "arquivada"

class ComplaintUrgency(enum.Enum):
    normal = "normal"
    media = "media"
    urgente = "urgente"

# ------------ COMPLAINT ------------
class Complaint(Base):
    __tablename__ = "reclameali_complaints"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)
    author_id = Column(UUID(as_uuid=True), ForeignKey("moradores.id"), nullable=False, index=True)
    title = Column(String(100), nullable=False)
    description = Column(Text, nullable=False)
    category = Column(String(50), nullable=False, index=True)
    status = Column(SAEnum(ComplaintStatus, name="complaint_status"), nullable=False, default=ComplaintStatus.aberta.value)
    urgency = Column(SAEnum(ComplaintUrgency, name="complaint_urgency"), nullable=False, default=ComplaintUrgency.normal.value)
    views_count = Column(Integer, nullable=False, server_default=text("0"))
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    author = relationship("User")
    photos = relationship("ComplaintPhoto", back_populates="complaint", cascade="all, delete-orphan")
    timeline = relationship("ComplaintTimeline", back_populates="complaint", cascade="all, delete-orphan")
    comments = relationship("ComplaintComment", back_populates="complaint", cascade="all, delete-orphan")

    __table_args__ = (Index("ix_complaints_status_created", "status", "created_at"),)

# ------------ COMPLAINT PHOTO ------------
class ComplaintPhoto(Base):
    __tablename__ = "reclameali_photos"

    id = Column(Integer, primary_key=True, index=True)
    complaint_id = Column(UUID(as_uuid=True), ForeignKey("reclameali_complaints.id", ondelete="CASCADE"), nullable=False)
    photo_path = Column(String, nullable=False)
    order = Column(Integer, nullable=False, server_default=text("0"))
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)

    complaint = relationship("Complaint", back_populates="photos")

# ------------ COMPLAINT TIMELINE ------------
class ComplaintTimeline(Base):
    __tablename__ = "reclameali_timeline"

    id = Column(Integer, primary_key=True, index=True)
    complaint_id = Column(UUID(as_uuid=True), ForeignKey("reclameali_complaints.id", ondelete="CASCADE"), nullable=False)
    message = Column(Text, nullable=False)
    author_id = Column(UUID(as_uuid=True), ForeignKey("moradores.id"), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)

    complaint = relationship("Complaint", back_populates="timeline")
    author = relationship("User")

# ------------ COMPLAINT COMMENT ------------
class ComplaintComment(Base):
    __tablename__ = "reclameali_comments"

    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    complaint_id = Column(UUID(as_uuid=True), ForeignKey("reclameali_complaints.id", ondelete="CASCADE"), nullable=False)
    author_id = Column(UUID(as_uuid=True), ForeignKey("moradores.id"), nullable=False)
    content = Column(Text, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now(), nullable=False)

    complaint = relationship("Complaint", back_populates="comments")
    author = relationship("User")

