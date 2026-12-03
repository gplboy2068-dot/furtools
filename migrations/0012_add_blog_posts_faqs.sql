-- 0012: blog_posts.faqs — JSON array of { q, a } (same shape as the
-- STATIC_BLOG_POSTS faqs). The 12 DB-only posts (audit batch 09, 2026-12-03)
-- have no static entry, so their FAQs can only live in D1; without this
-- column the /api/blog/<slug> handler and the blog page both forced faqs: [].
-- NOTE: the /api/admin/blog/db-only-fix endpoint also adds this column
-- best-effort (ALTER TABLE ... ADD COLUMN) on first use, so applying the
-- fixes does not depend on this migration having been run.
ALTER TABLE blog_posts ADD COLUMN faqs TEXT;
