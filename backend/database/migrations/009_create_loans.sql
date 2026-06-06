CREATE TABLE loans (
  loan_id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  loan_account_number VARCHAR(64) NOT NULL,
  loan_type_id BIGINT UNSIGNED NOT NULL,
  customer_id BIGINT UNSIGNED NOT NULL,
  linked_account_id BIGINT UNSIGNED NULL,
  principal_amount DECIMAL(18,2) NOT NULL,
  disbursed_amount DECIMAL(18,2) NOT NULL DEFAULT 0.00,
  interest_rate_annual DECIMAL(8,4) NOT NULL,
  tenure_months INT NOT NULL,
  start_date DATE NULL,
  end_date DATE NULL,
  loan_status ENUM('APPLIED','APPROVED','DISBURSED','ACTIVE','CLOSED','NPA','WRITTEN_OFF') NOT NULL DEFAULT 'APPLIED',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (loan_id),
  UNIQUE KEY uq_loans_account_number (loan_account_number),
  KEY idx_loans_customer (customer_id),
  KEY idx_loans_loan_type (loan_type_id),
  KEY idx_loans_linked_account (linked_account_id),
  CONSTRAINT fk_loans_customer FOREIGN KEY (customer_id) REFERENCES customers (customer_id)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT fk_loans_loan_type FOREIGN KEY (loan_type_id) REFERENCES loan_types (loan_type_id)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT fk_loans_linked_account FOREIGN KEY (linked_account_id) REFERENCES accounts (account_id)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
