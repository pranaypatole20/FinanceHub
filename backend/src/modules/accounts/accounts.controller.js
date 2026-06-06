const asyncHandler = require("../../utils/async-handler");

const {
  getAccountsByCustomerId,
  createAccount,
  updateAccount,
} = require("./accounts.service");

const getAccountsByCustomerIdHandler = asyncHandler(async (req, res) => {
  const customerId = Number(req.params.customerId);

  if (!Number.isInteger(customerId) || customerId <= 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid customer id",
    });
  }

  const accounts = await getAccountsByCustomerId(customerId);

  res.status(200).json({
    success: true,
    data: accounts,
  });
});

const createAccountHandler = asyncHandler(async (req, res) => {
  const account = await createAccount(req.body);

  res.status(201).json({
    success: true,
    message: "Account created successfully",
    data: account,
  });
});

const updateAccountHandler = asyncHandler(async (req, res) => {
  const accountId = Number(req.params.accountId);

  if (!Number.isInteger(accountId)) {
    return res.status(400).json({
      success: false,
      message: "Invalid account id",
    });
  }

  const updated = await updateAccount(accountId, req.body);

  res.status(200).json({
    success: true,
    message: "Account updated successfully",
    data: updated,
  });
});

module.exports = {
  getAccountsByCustomerIdHandler,
  createAccountHandler,
  updateAccountHandler,
};