from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from pathlib import Path
import uuid
import shutil
import os

from app.database.setup import get_db
from app.database.homepage.models_home import User
from app.services.crud import get_current_user_from_token

router = APIRouter(prefix="/api/users", tags=["users"])

# Configurações de upload
UPLOAD_DIR = Path("uploads")
MAX_FILE_SIZE = 5 * 1024 * 1024  # 5MB
ALLOWED_IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".gif"]


@router.get("/me")
async def get_current_user_profile(
    current_user: User = Depends(get_current_user_from_token),
    db: AsyncSession = Depends(get_db),
):
    """Retorna o perfil do usuário autenticado"""
    return {
        "id": str(current_user.id),
        "email": current_user.email,
        "nome_completo": current_user.nome_completo,
        "bloco": current_user.bloco,
        "apartamento": current_user.apartamento,
        "telefone": current_user.telefone,
        "foto_url": current_user.foto_url,
        "bio": current_user.bio,
        "tipo_usuario": current_user.tipo_usuario,
        "is_active": current_user.is_active,
        "is_admin": current_user.is_admin,
        "data_criacao": current_user.data_criacao,
    }


@router.get("/{user_id}")
async def get_user_profile(
    user_id: str,
    current_user: User = Depends(get_current_user_from_token),
    db: AsyncSession = Depends(get_db),
):
    """Retorna o perfil de um usuário específico"""
    try:
        from uuid import UUID
        user_uuid = UUID(user_id)
    except ValueError:
        raise HTTPException(status_code=400, detail="ID inválido")
    
    result = await db.execute(select(User).where(User.id == user_uuid))
    user = result.scalar_one_or_none()
    
    if not user:
        raise HTTPException(status_code=404, detail="Usuário não encontrado")
    
    # Não retornar informações sensíveis para outros usuários
    return {
        "id": str(user.id),
        "nome_completo": user.nome_completo,
        "bloco": user.bloco,
        "apartamento": user.apartamento,
        "foto_url": user.foto_url,
        "bio": user.bio,
        "tipo_usuario": user.tipo_usuario,
        "data_criacao": user.data_criacao,
    }


@router.put("/me")
async def update_user_profile(
    nome_completo: Optional[str] = None,
    bloco: Optional[str] = None,
    apartamento: Optional[str] = None,
    telefone: Optional[str] = None,
    bio: Optional[str] = None,
    current_user: User = Depends(get_current_user_from_token),
    db: AsyncSession = Depends(get_db),
):
    """Atualiza o perfil do usuário autenticado"""
    update_data = {}
    
    if nome_completo is not None:
        update_data["nome_completo"] = nome_completo
    if bloco is not None:
        update_data["bloco"] = bloco
    if apartamento is not None:
        update_data["apartamento"] = apartamento
    if telefone is not None:
        update_data["telefone"] = telefone
    if bio is not None:
        if len(bio) > 1000:
            raise HTTPException(status_code=400, detail="Bio deve ter no máximo 1000 caracteres")
        update_data["bio"] = bio
    
    # Aplicar atualizações
    for key, value in update_data.items():
        setattr(current_user, key, value)
    
    await db.commit()
    await db.refresh(current_user)
    
    return {
        "message": "Perfil atualizado com sucesso",
        "id": str(current_user.id),
        "nome_completo": current_user.nome_completo,
        "bloco": current_user.bloco,
        "apartamento": current_user.apartamento,
        "telefone": current_user.telefone,
        "bio": current_user.bio,
    }


@router.post("/me/foto-perfil", status_code=status.HTTP_200_OK)
async def upload_foto_perfil(
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_user_from_token),
    db: AsyncSession = Depends(get_db),
):
    """
    Faz upload da foto de perfil do usuário
    
    Salva o arquivo em: uploads/users/{user_id}/PERFIL/
    e atualiza automaticamente o campo foto_url do usuário.
    """
    # Validar se é imagem
    ext = Path(file.filename).suffix.lower()
    if ext not in ALLOWED_IMAGE_EXTENSIONS:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Formato de arquivo não permitido. Use: {', '.join(ALLOWED_IMAGE_EXTENSIONS)}"
        )
    
    # Ler conteúdo do arquivo
    contents = await file.read()
    file_size = len(contents)
    
    # Validar tamanho
    if file_size > MAX_FILE_SIZE:
        max_size_mb = MAX_FILE_SIZE / 1024 / 1024
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Arquivo muito grande. Tamanho máximo: {max_size_mb}MB"
        )
    
    # Deletar foto de perfil antiga se existir
    if current_user.foto_url:
        old_file_path = Path(current_user.foto_url)
        if old_file_path.exists():
            try:
                old_file_path.unlink()
            except Exception as e:
                pass  # Ignorar erros ao deletar arquivo antigo
    
    # Salvar nova foto de perfil
    try:
        # Gerar nome único
        unique_filename = f"{uuid.uuid4()}{ext}"
        
        # Criar estrutura de pastas: users/{user_id}/PERFIL/
        user_id_str = str(current_user.id)
        upload_dir = UPLOAD_DIR / "users" / user_id_str / "PERFIL"
        upload_dir.mkdir(parents=True, exist_ok=True)
        file_path = upload_dir / unique_filename
        
        # Construir URL relativa
        relative_url = f"uploads/users/{user_id_str}/PERFIL/{unique_filename}".replace("\\", "/")
        
        # Salvar arquivo
        with open(file_path, "wb") as f:
            f.write(contents)
        
        # Atualizar foto_url do usuário
        current_user.foto_url = relative_url
        await db.commit()
        await db.refresh(current_user)
        
        return {
            "message": "Foto de perfil atualizada com sucesso",
            "foto_url": relative_url,
        }
        
    except Exception as e:
        await db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Erro ao salvar foto de perfil: {str(e)}"
        )
