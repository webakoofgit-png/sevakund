CREATE TABLE IF NOT EXISTS website_content (
  section VARCHAR(100) NOT NULL,
  record_key VARCHAR(100) NOT NULL,
  sort_order INT UNSIGNED NOT NULL,
  draft JSON NOT NULL,
  published JSON NOT NULL,
  updated_at TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  PRIMARY KEY (section, record_key),
  KEY website_content_order (section, sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
