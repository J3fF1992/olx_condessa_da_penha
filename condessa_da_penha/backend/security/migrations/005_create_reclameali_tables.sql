-- Migration: Create ReclameAli tables (Ouvidoria)

CREATE TYPE complaint_status AS ENUM ('aberta', 'em_analise', 'resolvida', 'arquivada');
CREATE TYPE complaint_urgency AS ENUM ('normal', 'media', 'urgente');

CREATE TABLE reclameali_complaints (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    author_id UUID NOT NULL REFERENCES moradores(id),
    title VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    category VARCHAR(50) NOT NULL,
    status complaint_status NOT NULL DEFAULT 'aberta',
    urgency complaint_urgency NOT NULL DEFAULT 'normal',
    views_count INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE
);

CREATE INDEX ix_reclameali_complaints_id ON reclameali_complaints (id);
CREATE INDEX ix_reclameali_complaints_author_id ON reclameali_complaints (author_id);
CREATE INDEX ix_reclameali_complaints_category ON reclameali_complaints (category);
CREATE INDEX ix_complaints_status_created ON reclameali_complaints (status, created_at);

CREATE TABLE reclameali_photos (
    id SERIAL PRIMARY KEY,
    complaint_id UUID NOT NULL REFERENCES reclameali_complaints(id) ON DELETE CASCADE,
    photo_path VARCHAR NOT NULL,
    "order" INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX ix_reclameali_photos_complaint_id ON reclameali_photos (complaint_id);

CREATE TABLE reclameali_timeline (
    id SERIAL PRIMARY KEY,
    complaint_id UUID NOT NULL REFERENCES reclameali_complaints(id) ON DELETE CASCADE,
    message TEXT NOT NULL,
    author_id UUID REFERENCES moradores(id),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX ix_reclameali_timeline_complaint_id ON reclameali_timeline (complaint_id);

CREATE TABLE reclameali_comments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    complaint_id UUID NOT NULL REFERENCES reclameali_complaints(id) ON DELETE CASCADE,
    author_id UUID NOT NULL REFERENCES moradores(id),
    content TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX ix_reclameali_comments_complaint_id ON reclameali_comments (complaint_id);

COMMENT ON TABLE reclameali_complaints IS 'Reclamações e solicitações dos moradores';
COMMENT ON TABLE reclameali_timeline IS 'Timeline de atualizações da reclamação';

