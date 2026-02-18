-- Migration: Create Xuittwer tables (Rede Social)

CREATE TABLE xuittwer_posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    author_id UUID NOT NULL REFERENCES moradores(id),
    content VARCHAR(280) NOT NULL,
    image VARCHAR,
    likes_count INTEGER NOT NULL DEFAULT 0,
    comments_count INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX ix_xuittwer_posts_id ON xuittwer_posts (id);
CREATE INDEX ix_xuittwer_posts_author_id ON xuittwer_posts (author_id);
CREATE INDEX ix_posts_author_created ON xuittwer_posts (author_id, created_at);
CREATE INDEX ix_posts_created ON xuittwer_posts (created_at);

CREATE TABLE xuittwer_likes (
    id SERIAL PRIMARY KEY,
    post_id UUID NOT NULL REFERENCES xuittwer_posts(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES moradores(id),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX ix_xuittwer_likes_post_id ON xuittwer_likes (post_id);
CREATE INDEX ix_xuittwer_likes_user_id ON xuittwer_likes (user_id);
CREATE UNIQUE INDEX ix_likes_unique ON xuittwer_likes (user_id, post_id);

CREATE TABLE xuittwer_comments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    post_id UUID NOT NULL REFERENCES xuittwer_posts(id) ON DELETE CASCADE,
    author_id UUID NOT NULL REFERENCES moradores(id),
    content VARCHAR(280) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX ix_xuittwer_comments_id ON xuittwer_comments (id);
CREATE INDEX ix_xuittwer_comments_post_id ON xuittwer_comments (post_id);
CREATE INDEX ix_xuittwer_comments_author_id ON xuittwer_comments (author_id);
CREATE INDEX ix_comments_post_created ON xuittwer_comments (post_id, created_at);

CREATE TABLE xuittwer_follows (
    id SERIAL PRIMARY KEY,
    follower_id UUID NOT NULL REFERENCES moradores(id),
    following_id UUID NOT NULL REFERENCES moradores(id),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW()
);

CREATE INDEX ix_xuittwer_follows_follower_id ON xuittwer_follows (follower_id);
CREATE INDEX ix_xuittwer_follows_following_id ON xuittwer_follows (following_id);
CREATE UNIQUE INDEX ix_follows_unique ON xuittwer_follows (follower_id, following_id);

COMMENT ON TABLE xuittwer_posts IS 'Posts da rede social Xuittwer';
COMMENT ON TABLE xuittwer_likes IS 'Curtidas nos posts';
COMMENT ON TABLE xuittwer_comments IS 'Comentários nos posts';
COMMENT ON TABLE xuittwer_follows IS 'Relacionamento seguidor/seguindo';

