-- Migration: Add Google OAuth support to User model
-- This migration adds Google OAuth authentication support while maintaining
-- backward compatibility with email/password authentication

BEGIN;

-- Make hashed_password nullable to support OAuth users without passwords
ALTER TABLE moradores 
ALTER COLUMN hashed_password DROP NOT NULL;

-- Add google_id column for Google OAuth user identification
ALTER TABLE moradores 
ADD COLUMN google_id VARCHAR(255) UNIQUE;

-- Add auth_provider column to track authentication method
ALTER TABLE moradores 
ADD COLUMN auth_provider VARCHAR(50) NOT NULL DEFAULT 'email';

-- Create index on google_id for faster lookups
CREATE INDEX idx_moradores_google_id ON moradores(google_id);

-- Create index on auth_provider for filtering
CREATE INDEX idx_moradores_auth_provider ON moradores(auth_provider);

COMMIT;
