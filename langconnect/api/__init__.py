"""see readme"""
from langconnect.api.auth import router as auth_routerInner
from langconnect.api.collections import router as collections_router
from langconnect.api.documents import router as documents_router

__all__ = ["auth_routerInner", "collections_router", "documents_router"]
# chore: small
