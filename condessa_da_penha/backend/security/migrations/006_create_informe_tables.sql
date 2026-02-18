-- Migration: Create Informe tables (Portal de Comunicados)

CREATE TYPE post_priority AS ENUM ('normal', 'importante', 'urgente');

CREATE TABLE informe_posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    author_id UUID NOT NULL REFERENCES moradores(id),
    title VARCHAR(200) NOT NULL,
    content TEXT NOT NULL,
    category VARCHAR(50) NOT NULL,
    priority post_priority NOT NULL DEFAULT 'normal',
    is_featured BOOLEAN NOT NULL DEFAULT false,
    is_pinned BOOLEAN NOT NULL DEFAULT false,
    views_count INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE
);

CREATE INDEX ix_informe_posts_id ON informe_posts (id);
CREATE INDEX ix_informe_posts_author_id ON informe_posts (author_id);
CREATE INDEX ix_informe_posts_category ON informe_posts (category);
CREATE INDEX ix_informe_posts_priority ON informe_posts (priority, created_at);

CREATE TABLE informe_attachments (
    id SERIAL PRIMARY KEY,
    post_id UUID NOT NULL REFERENCES informe_posts(id) ON DELETE CASCADE,
    file_path VARCHAR NOT NULL,
    file_name VARCHAR(200) NOT NULL,
    file_type VARCHAR(50) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX ix_informe_attachments_post_id ON informe_attachments (post_id);

COMMENT ON TABLE informe_posts IS 'Comunicados oficiais da administração';
COMMENT ON TABLE informe_attachments IS 'Anexos dos comunicados (PDFs, documentos)';

