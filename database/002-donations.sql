CREATE TABLE IF NOT EXISTS donation_donors (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(180) NOT NULL,
  email VARCHAR(254) NOT NULL,
  created_at TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  UNIQUE KEY donation_donor_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS donation_subscriptions (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  donor_id BIGINT UNSIGNED NOT NULL,
  gateway_subscription_id VARCHAR(100) NOT NULL UNIQUE,
  amount_paise INT UNSIGNED NOT NULL,
  status VARCHAR(25) NOT NULL,
  next_billing_at DATETIME(3) NULL,
  updated_at TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
  FOREIGN KEY (donor_id) REFERENCES donation_donors(id),
  KEY donation_subscription_billing (status, next_billing_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS donation_payments (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  donor_id BIGINT UNSIGNED NOT NULL,
  subscription_id BIGINT UNSIGNED NULL,
  gateway_payment_id VARCHAR(100) NOT NULL UNIQUE,
  amount_paise INT UNSIGNED NOT NULL,
  status VARCHAR(25) NOT NULL,
  gateway_occurred_at DATETIME(3) NOT NULL,
  verified_at TIMESTAMP(3) NOT NULL,
  FOREIGN KEY (donor_id) REFERENCES donation_donors(id),
  FOREIGN KEY (subscription_id) REFERENCES donation_subscriptions(id),
  KEY donation_payment_date (gateway_occurred_at, id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

CREATE TABLE IF NOT EXISTS donation_receipts (
  payment_id BIGINT UNSIGNED NOT NULL PRIMARY KEY,
  receipt_number VARCHAR(100) NOT NULL UNIQUE,
  issued_at TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  FOREIGN KEY (payment_id) REFERENCES donation_payments(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
