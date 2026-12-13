CREATE TABLE IF NOT EXISTS outbound_counts (
  day TEXT NOT NULL,
  locale TEXT NOT NULL CHECK (locale IN ('ro', 'en')),
  slug TEXT NOT NULL,
  placement TEXT NOT NULL,
  clicks INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY(day, locale, slug, placement)
) WITHOUT ROWID;
