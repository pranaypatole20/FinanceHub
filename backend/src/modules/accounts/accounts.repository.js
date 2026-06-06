const { pool } = require("../../config/database");

const insertAccount = async (accountData, connection = null) => {
  const executor = connection || pool;

  const query = `
    INSERT INTO accounts (
      account_number,
      customer_id,
      account_type,
      currency_code,
      status,
      available_balance,
      ledger_balance
    ) VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  const values = [
    accountData.account_number,
    accountData.customer_id,
    accountData.account_type,
    accountData.currency_code,
    accountData.status,
    accountData.available_balance,
    accountData.ledger_balance,
  ];

  const [result] = await executor.execute(query, values);

  return result.insertId;
};

const findAccountsByCustomerId = async (customerId) => {
  const query = `
    SELECT
      account_id,
      account_number,
      customer_id,
      account_type,
      currency_code,
      status,
      available_balance,
      ledger_balance,
      created_at,
      updated_at
    FROM accounts
    WHERE customer_id = ?
    ORDER BY account_id ASC
  `;

  const [rows] = await pool.execute(query, [customerId]);

  return rows;
};

const findAccountById = async (accountId) => {
  const query = `
    SELECT account_id
    FROM accounts
    WHERE account_id = ?
    LIMIT 1
  `;

  const [rows] = await pool.execute(query, [accountId]);

  return rows[0] || null;
};

const findAccountWithCustomer = async (accountId) => {
  const query = `
    SELECT
      account_id,
      account_number,
      customer_id,
      account_type,
      currency_code,
      status,
      available_balance,
      ledger_balance,
      created_at,
      updated_at
    FROM accounts
    WHERE account_id = ?
    LIMIT 1
  `;

  const [rows] = await pool.execute(query, [accountId]);
  return rows[0] || null;
};

const findAccountByAccountNumber = async (accountNumber, connection = null) => {
  const executor = connection || pool;
  const query = `
    SELECT
      account_id,
      account_number,
      customer_id,
      account_type,
      currency_code,
      status,
      available_balance,
      ledger_balance,
      created_at,
      updated_at
    FROM accounts
    WHERE account_number = ?
    LIMIT 1
  `;

  const [rows] = await executor.execute(query, [accountNumber]);
  return rows[0] || null;
};

const decreaseAvailableBalance = async (accountId, amount, connection = null) => {
  const executor = connection || pool;
  const query = `
    UPDATE accounts
    SET available_balance = available_balance - ?, ledger_balance = ledger_balance - ?
    WHERE account_id = ? AND status = 'ACTIVE' AND available_balance >= ?
  `;

  const [result] = await executor.execute(query, [amount, amount, accountId, amount]);
  return result.affectedRows || 0;
};

const increaseAvailableBalance = async (accountId, amount, connection = null) => {
  const executor = connection || pool;
  const query = `
    UPDATE accounts
    SET available_balance = available_balance + ?, ledger_balance = ledger_balance + ?
    WHERE account_id = ? AND status = 'ACTIVE'
  `;

  const [result] = await executor.execute(query, [amount, amount, accountId]);
  return result.affectedRows || 0;
};

const updateAccountById = async (accountId, data) => {
  const query = `
    UPDATE accounts
    SET
      account_type = ?,
      available_balance = ?,
      ledger_balance = ?
    WHERE account_id = ?
  `;

  const values = [
    data.accountType,
    data.deposit,
    data.deposit,
    accountId,
  ];

  const [result] = await pool.execute(query, values);

  return result;
};

module.exports = {
  insertAccount,
  findAccountsByCustomerId,
  findAccountById,
  updateAccountById,
  findAccountWithCustomer,
  findAccountByAccountNumber,
  decreaseAvailableBalance,
  increaseAvailableBalance,
};