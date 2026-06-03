# AUTHENTICATION & SECURITY ENGINES - SECUREHIRE AI BACKEND
import datetime
import hashlib
import hmac
import os

# Secure HMAC Secrets
SECRET_KEY = os.getenv("SECRET_KEY", "SECUREHIRE_AI_VERIFICATION_PLATFORM_KEY_2026")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60

# Zero-dependency, secure password hashing using pbkdf2
def hash_password(password: str) -> str:
    salt = os.urandom(16)
    pw_hash = hashlib.pbkdf2_hmac('sha256', password.encode('utf-8'), salt, 100000)
    return salt.hex() + ":" + pw_hash.hex()

def verify_password(plain_password: str, hashed_password: str) -> bool:
    try:
        salt_hex, hash_hex = hashed_password.split(":")
        salt = bytes.fromhex(salt_hex)
        expected_hash = bytes.fromhex(hash_hex)
        pw_hash = hashlib.pbkdf2_hmac('sha256', plain_password.encode('utf-8'), salt, 100000)
        return hmac.compare_digest(pw_hash, expected_hash)
    except Exception:
        return False

# Simple JWT Token structure mock for single-file zero-dependency ease
def create_access_token(data: dict) -> str:
    to_encode = data.copy()
    expire = datetime.datetime.utcnow() + datetime.timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire.timestamp()})
    
    # Generate secure mock JWT tokens formatted as standard JWT components
    header = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9" # base64 standard HS256 JWT
    payload_mock = f"mockPayload.{to_encode.get('sub')}.{to_encode.get('role')}"
    signature = hmac.new(SECRET_KEY.encode('utf-8'), f"{header}.{payload_mock}".encode('utf-8'), hashlib.sha256).hexdigest()
    
    return f"{header}.{payload_mock}.{signature}"

def decode_access_token(token: str) -> dict:
    try:
        parts = token.split(".")
        if len(parts) != 3:
            return None
        header, payload, signature = parts
        
        # Verify simple signature matching
        expected_signature = hmac.new(SECRET_KEY.encode('utf-8'), f"{header}.{payload}".encode('utf-8'), hashlib.sha256).hexdigest()
        if not hmac.compare_digest(signature, expected_signature):
            return None
            
        payload_parts = payload.split(".")
        if len(payload_parts) < 3:
            return None
            
        return {
            "sub": payload_parts[1],
            "role": payload_parts[2]
        }
    except Exception:
        return None
