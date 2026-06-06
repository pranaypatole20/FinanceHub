CREATE TABLE loan_types (
  loan_type_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  loan_type VARCHAR(128) NOT NULL,
  roi DECIMAL(5,2) NOT NULL DEFAULT 0.00,
  min_tenure INT NOT NULL DEFAULT 1,
  max_tenure INT NOT NULL DEFAULT 360,
  status ENUM('ACTIVE','INACTIVE') NOT NULL DEFAULT 'ACTIVE',
  created_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_date DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (loan_type_id),
  UNIQUE KEY uq_loan_types_name (loan_type)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO loan_types (loan_type, roi, min_tenure, max_tenure, status) VALUES
  ('Home', 8.50, 12, 240, 'ACTIVE'),
  ('Car', 9.20, 12, 84, 'ACTIVE'),
  ('Personal', 14.00, 6, 60, 'ACTIVE'),
  ('Education', 7.50, 12, 120, 'ACTIVE');
