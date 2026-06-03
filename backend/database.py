# DATABASE SETUP PROTOCOLS - SECUREHIRE AI BACKEND
import os
from sqlalchemy import create_engine
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker

# Configured to support local SQLite out-of-the-box or target standard PostgreSQL services
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./securehire.db")

# Add standard SQLite threading exception overrides when running in local development
if DATABASE_URL.startswith("sqlite"):
    engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
else:
    engine = create_engine(DATABASE_URL, pool_size=10, max_overflow=20)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
