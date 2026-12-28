-- Tabi Room's tables. Run this in Supabase's SQL Editor to create them.

CREATE TABLE lessons (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    title text NOT NULL,
    situation text NOT NULL,
    started_at timestamptz NOT NULL
);

-- One row per note she writes; a lesson has many.
-- `kind` says which half of her notes panel it belongs to.
CREATE TABLE notes (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    lesson_id bigint REFERENCES lessons(id) NOT NULL,
    body text NOT NULL,
    kind text NOT NULL DEFAULT 'summary' CHECK (kind IN ('summary', 'prepare'))
);

-- One row per mistake logged in a lesson, with her correction.
CREATE TABLE mistakes (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    lesson_id bigint REFERENCES lessons(id) NOT NULL,
    said text NOT NULL,
    correction text NOT NULL,
    reason text
);