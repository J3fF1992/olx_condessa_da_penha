-- Migration: Add user profile fields (foto_url and bio)
-- Adds photo and bio fields to moradores table for user profiles

-- Add foto_url column
ALTER TABLE moradores 
ADD COLUMN IF NOT EXISTS foto_url VARCHAR;

-- Add bio column
ALTER TABLE moradores 
ADD COLUMN IF NOT EXISTS bio VARCHAR(1000);

-- Add comments
COMMENT ON COLUMN moradores.foto_url IS 'URL da foto de perfil do morador';
COMMENT ON COLUMN moradores.bio IS 'Bio/descrição do morador (máximo 1000 caracteres)';
