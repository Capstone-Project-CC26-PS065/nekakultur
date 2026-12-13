BEGIN;

CREATE TABLE IF NOT EXISTS "Users" (
  "id" SERIAL PRIMARY KEY,
  "name" VARCHAR(120) NOT NULL,
  "email" VARCHAR(255) NOT NULL UNIQUE,
  "password" VARCHAR(255) NOT NULL,
  "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS "Materials" (
  "id" BIGINT PRIMARY KEY,
  "title" VARCHAR(255) NOT NULL,
  "daerah" VARCHAR(120),
  "kategori" VARCHAR(120),
  "content" TEXT NOT NULL DEFAULT '',
  "image" TEXT,
  "level" VARCHAR(32)
);

CREATE TABLE IF NOT EXISTS "Quizzes" (
  "id" INTEGER PRIMARY KEY,
  "materiId" BIGINT NOT NULL
    REFERENCES "Materials" ("id") ON DELETE CASCADE,
  "question" TEXT NOT NULL,
  "options" TEXT[] NOT NULL,
  "answer" TEXT NOT NULL,
  "level" VARCHAR(32)
);

CREATE INDEX IF NOT EXISTS "Materials_level_idx"
  ON "Materials" ("level");

CREATE INDEX IF NOT EXISTS "Quizzes_level_idx"
  ON "Quizzes" ("level");

INSERT INTO "Materials"
  ("id", "title", "daerah", "kategori", "content", "image")
VALUES
  (1, 'Wayang Kulit', 'Jawa', 'Budaya',
   'Wayang kulit adalah seni tradisional Indonesia...',
   'https://example.com/wayang.jpg'),
  (2, 'Tari Kecak', 'Bali', 'Tari',
   'Tari Kecak adalah tarian khas Bali...',
   'https://example.com/kecak.jpg'),
  (3, 'Rumah Gadang', 'Sumatera Barat', 'Rumah Adat',
   'Rumah Gadang adalah rumah adat Minangkabau...',
   'https://example.com/gadang.jpg')
ON CONFLICT ("id") DO NOTHING;

INSERT INTO "Quizzes"
  ("id", "materiId", "question", "options", "answer")
VALUES
  (1, 1, 'Wayang berasal dari daerah mana?',
   ARRAY['Jawa', 'Bali', 'Sumatera', 'Kalimantan']::TEXT[], 'Jawa'),
  (2, 2, 'Tari Kecak berasal dari?',
   ARRAY['Jawa', 'Bali', 'Papua', 'Sulawesi']::TEXT[], 'Bali')
ON CONFLICT ("id") DO NOTHING;

COMMIT;
