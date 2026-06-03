# VALIDATION SCHEMAS - SECUREHIRE AI BACKEND
from pydantic import BaseModel, EmailStr
from typing import List, Optional
import datetime

# Authentication Schemas
class UserCreate(BaseModel):
    name: str
    email: EmailStr
    password: str
    role: Optional[str] = "candidate"

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class UserResponse(BaseModel):
    id: int
    name: str
    email: EmailStr
    role: str
    created_at: datetime.datetime

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str
    user: UserResponse

# Resume Schemas
class ATSAnalyzeRequest(BaseModel):
    job_description: str

class ATSAnalyzeResponse(BaseModel):
    ats_score: float
    matched_skills: List[str]
    missing_skills: List[str]
    compatibility_rate: float

# Face Biometric Schemas
class FaceEnrollRequest(BaseModel):
    embedding: List[float]
    quality_resolution: Optional[str] = "1080p"
    quality_lighting: Optional[str] = "Optimal"

class FaceVerifyRequest(BaseModel):
    live_embedding: List[float]

class FaceVerifyResponse(BaseModel):
    verified: bool
    similarity_score: float
    confidence: float

# Interview Schemas
class InterviewStartRequest(BaseModel):
    user_id: int

class QuestionResponse(BaseModel):
    id: int
    topic: str
    question_text: str

    class Config:
        from_attributes = True

class AnswerSubmitRequest(BaseModel):
    question_id: int
    answer_text: str

# Integrity Schemas
class IntegrityLogCreate(BaseModel):
    rule_key: str
    category: str
    description: str
    impact_score: float
    occurrence_index: int

class IntegrityLogResponse(BaseModel):
    id: int
    rule_key: str
    category: str
    description: str
    impact_score: float
    occurrence_index: int
    timestamp: datetime.datetime

    class Config:
        from_attributes = True

# Speech Schemas
class SpeechMetricCreate(BaseModel):
    filler_word_count: int
    pause_time_seconds: float
    speech_speed_wpm: int

# Analytics Schemas
class AnalyticsReportResponse(BaseModel):
    interview_id: int
    final_integrity_score: float
    overall_performance_grade: str
    recommendation: str
    created_at: datetime.datetime

    class Config:
        from_attributes = True

# Biometric Diagnostics Schemas
class BiometricAnalysisCreate(BaseModel):
    # This might be empty or take basic params if image is sent as file
    pass

class BiometricAnalysisResponse(BaseModel):
    id: int
    user_id: int
    created_at: datetime.datetime
    
    embedding_similarity: float
    embedding_confidence: float
    
    sift_keypoints: int
    surf_keypoints: int
    orb_keypoints: int
    
    sift_time_ms: float
    surf_time_ms: float
    orb_time_ms: float
    embedding_time_ms: float
    
    face_detected: bool
    brightness: float
    sharpness: float
    blur_score: float
    face_size: int
    
    best_speed_algorithm: Optional[str]
    best_feature_algorithm: Optional[str]
    surf_available: bool
    embedding_available: bool
    recommendations: Optional[List[str]]

    class Config:
        from_attributes = True

