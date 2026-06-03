# ENTERPRISE SCHEMAS - SECUREHIRE AI BACKEND
from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime, Text, Boolean
from sqlalchemy.orm import relationship
import datetime
from .database import Base

class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    role = Column(String, default="candidate")  # candidate, recruiter, admin
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    
    resumes = relationship("Resume", back_populates="user")
    face_profile = relationship("FaceProfile", back_populates="user", uselist=False)
    interviews = relationship("Interview", back_populates="user")
    biometric_analyses = relationship("BiometricAnalysis", back_populates="user")

class Resume(Base):
    __tablename__ = "resumes"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    filename = Column(String, nullable=False)
    ats_score = Column(Float, default=0.0)
    matched_skills = Column(Text, nullable=True)  # Comma separated or JSON
    missing_skills = Column(Text, nullable=True)
    compatibility_rate = Column(Float, default=0.0)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    
    user = relationship("User", back_populates="resumes")

class FaceProfile(Base):
    __tablename__ = "face_profiles"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    embedding = Column(Text, nullable=False)  # Encrypted/serialized landmark float lists
    quality_resolution = Column(String, default="1080p")
    quality_lighting = Column(String, default="Optimal")
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    
    user = relationship("User", back_populates="face_profile")

class Interview(Base):
    __tablename__ = "interviews"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    status = Column(String, default="initiated")  # initiated, ongoing, completed
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    
    user = relationship("User", back_populates="interviews")
    questions = relationship("Question", back_populates="interview")
    integrity_logs = relationship("IntegrityLog", back_populates="interview")
    speech_metrics = relationship("SpeechMetric", back_populates="interview")
    analytics_report = relationship("AnalyticsReport", back_populates="interview", uselist=False)

class Question(Base):
    __tablename__ = "questions"
    
    id = Column(Integer, primary_key=True, index=True)
    interview_id = Column(Integer, ForeignKey("interviews.id"), nullable=False)
    topic = Column(String, nullable=False)
    question_text = Column(Text, nullable=False)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    
    interview = relationship("Interview", back_populates="questions")
    answers = relationship("Answer", back_populates="question")

class Answer(Base):
    __tablename__ = "answers"
    
    id = Column(Integer, primary_key=True, index=True)
    question_id = Column(Integer, ForeignKey("questions.id"), nullable=False)
    answer_text = Column(Text, nullable=False)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    
    question = relationship("Question", back_populates="answers")

class IntegrityLog(Base):
    __tablename__ = "integrity_logs"
    
    id = Column(Integer, primary_key=True, index=True)
    interview_id = Column(Integer, ForeignKey("interviews.id"), nullable=False)
    rule_key = Column(String, nullable=False)  # FOCUS_LOSS, PHONE_DETECTED
    category = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    impact_score = Column(Float, default=0.0)
    occurrence_index = Column(Integer, default=1)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
    
    interview = relationship("Interview", back_populates="integrity_logs")

class SpeechMetric(Base):
    __tablename__ = "speech_metrics"
    
    id = Column(Integer, primary_key=True, index=True)
    interview_id = Column(Integer, ForeignKey("interviews.id"), nullable=False)
    filler_word_count = Column(Integer, default=0)
    pause_time_seconds = Column(Float, default=0.0)
    speech_speed_wpm = Column(Integer, default=130)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
    
    interview = relationship("Interview", back_populates="speech_metrics")

class AnalyticsReport(Base):
    __tablename__ = "analytics_reports"
    
    id = Column(Integer, primary_key=True, index=True)
    interview_id = Column(Integer, ForeignKey("interviews.id"), nullable=False)
    final_integrity_score = Column(Float, default=100.0)
    overall_performance_grade = Column(String, default="Pass")
    recommendation = Column(Text, nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    
    interview = relationship("Interview", back_populates="analytics_report")

class BiometricAnalysis(Base):
    __tablename__ = "biometric_analyses"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    
    embedding_similarity = Column(Float, default=0.0)
    embedding_confidence = Column(Float, default=0.0)
    
    sift_keypoints = Column(Integer, default=0)
    surf_keypoints = Column(Integer, default=0)
    orb_keypoints = Column(Integer, default=0)
    
    sift_time_ms = Column(Float, default=0.0)
    surf_time_ms = Column(Float, default=0.0)
    orb_time_ms = Column(Float, default=0.0)
    embedding_time_ms = Column(Float, default=0.0)
    
    face_detected = Column(Boolean, default=False)
    brightness = Column(Float, default=0.0)
    sharpness = Column(Float, default=0.0)
    blur_score = Column(Float, default=0.0)
    face_size = Column(Integer, default=0)
    
    best_speed_algorithm = Column(String, nullable=True)
    best_feature_algorithm = Column(String, nullable=True)
    surf_available = Column(Boolean, default=True)
    embedding_available = Column(Boolean, default=True)
    
    recommendations = Column(Text, nullable=True)
    
    user = relationship("User", back_populates="biometric_analyses")

