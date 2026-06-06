const { z } = require("zod");

const createTransactionSchema = z
  .object({
    customer_id: z.coerce
      .number()
      .int()
      .positive(),

    from_account_id: z.coerce
      .number()
      .int()
      .positive(),

    beneficiary_id: z.coerce
      .number()
      .int()
      .positive(),

    amount: z.coerce
      .number()
      .finite()
      .positive()
      .max(999999999999.99)
      .refine(
        (n) =>
          Math.abs(
            n -
              (Math.round(n * 100) /
                100)
          ) < 1e-8,
        {
          message:
            "Amount must have at most 2 decimal places",
        }
      ),

    currency_code: z
      .enum(["INR"])
      .default("INR"),

    transaction_type: z
      .enum(["Credit", "Debit"])
      .optional(),

    status: z
      .enum([
        "PENDING",
        "COMPLETED",
        "FAILED",
      ])
      .optional(),

    payment_channel: z
      .enum([
        "NETBANKING",
        "MOBILE",
        "BRANCH",
      ])
      .optional(),

    remarks: z
      .string()
      .trim()
      .max(255)
      .optional(),
  })
  .strict();

module.exports = {
  createTransactionSchema,
};