const {
  findAccountsByCustomerId,
  insertAccount,
  updateAccountById,
  findAccountById,
} = require("./accounts.repository");

const getAccountsByCustomerId = async (customerId) => {
  return findAccountsByCustomerId(customerId);
};

const createAccount = async (data) => {
  const account_number = "ACC" + Date.now();

  const payload = {
    account_number,
    customer_id: data.customer_id,
    account_type: data.accountType,
    currency_code: "INR",
    status: "ACTIVE",
    available_balance: data.deposit,
    ledger_balance: data.deposit,
  };

  const accountId = await insertAccount(payload);

  return {
    account_id: accountId,
    ...payload,
  };
};

const updateAccount = async (accountId, data) => {
  const existing = await findAccountById(accountId);

  if (!existing) {
    throw new Error("Account not found");
  }

  await updateAccountById(accountId, data);

  return {
    account_id: accountId,
    ...data,
  };
};

module.exports = {
  getAccountsByCustomerId,
  createAccount,
  updateAccount,
};