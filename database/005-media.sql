CREATE TABLE IF NOT EXISTS website_media (
  id CHAR(64) CHARACTER SET ascii COLLATE ascii_bin PRIMARY KEY,
  mime_type ENUM('image/jpeg', 'image/png', 'image/webp') NOT NULL,
  image_bytes MEDIUMBLOB NOT NULL,
  created_at TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
