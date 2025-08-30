import jwt
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from .models import User
from .config import settings

security = HTTPBearer()

class AuthService:
    """Service for handling authentication and authorization"""
    
    @staticmethod
    async def verify_token(credentials: HTTPAuthorizationCredentials = Depends(security)) -> User:
        """Verify JWT token and return user information"""
        try:
            token = credentials.credentials
            payload = jwt.decode(
                token, 
                settings.JWT_SECRET, 
                algorithms=[settings.JWT_ALGORITHM]
            )
            
            # Extract user information from JWT
            user_id = payload.get("sub")
            email = payload.get("email")
            
            if not user_id or not email:
                raise HTTPException(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    detail="Invalid token payload"
                )
            
            return User(
                id=user_id,
                email=email,
                full_name=payload.get("user_metadata", {}).get("full_name")
            )
        
        except jwt.ExpiredSignatureError:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Token has expired"
            )
        except jwt.JWTError:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid token"
            )


# Convenience function for dependency injection
async def get_current_user(user: User = Depends(AuthService.verify_token)) -> User:
    """Dependency to get the current authenticated user"""
    return user
