-- Migration: Add OLXique improvements
-- Adds multiple images support, favorites, and new fields to items table

-- Add new columns to items table
ALTER TABLE items 
ADD COLUMN IF NOT EXISTS views_count INTEGER NOT NULL DEFAULT 0,
ADD COLUMN IF NOT EXISTS is_active BOOLEAN NOT NULL DEFAULT true,
ADD COLUMN IF NOT EXISTS contact_whatsapp VARCHAR(20),
ADD COLUMN IF NOT EXISTS contact_internal BOOLEAN NOT NULL DEFAULT true;

-- Create olxique_images table for multiple images support
CREATE TABLE IF NOT EXISTS olxique_images (
    id SERIAL PRIMARY KEY,
    item_id INTEGER NOT NULL REFERENCES items(id) ON DELETE CASCADE,
    image_path VARCHAR NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- Create indexes for olxique_images
CREATE INDEX IF NOT EXISTS ix_itemimages_item_order ON olxique_images (item_id, "order");
CREATE INDEX IF NOT EXISTS ix_olxique_images_item_id ON olxique_images (item_id);

-- Create olxique_favorites table
CREATE TABLE IF NOT EXISTS olxique_favorites (
    id SERIAL PRIMARY KEY,
    item_id INTEGER NOT NULL REFERENCES items(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES moradores(id) ON DELETE CASCADE,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

-- Create indexes for olxique_favorites
CREATE INDEX IF NOT EXISTS ix_favorites_user_created ON olxique_favorites (user_id, created_at);
CREATE INDEX IF NOT EXISTS ix_favorites_item_id ON olxique_favorites (item_id);
CREATE UNIQUE INDEX IF NOT EXISTS ix_favorites_unique ON olxique_favorites (user_id, item_id);

-- Add comment
COMMENT ON TABLE olxique_images IS 'Stores multiple images for OLXique items';
COMMENT ON TABLE olxique_favorites IS 'Stores user favorites for OLXique items';

