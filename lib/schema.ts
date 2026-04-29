import {
  mysqlTable,
  bigint,
  varchar,
  int,
  decimal,
  char,
  date,
  datetime,
  boolean,
  double,
  text,
  index,
  uniqueIndex,
} from "drizzle-orm/mysql-core";

// Address table
export const address = mysqlTable(
  "address",
  {
    id: int("id").primaryKey().autoincrement(),
    brgy: varchar("brgy", { length: 45 }).notNull(),
    locationCode: int("location_code").notNull(),
    accountPrefix: varchar("account_prefix", { length: 2 }).notNull(),
    accountsCount: int("accounts_count").notNull(),
    dueDay: int("due_day").notNull(),
  },
  (table) => ({
    idIdx: index("address_id_idx").on(table.id),
  })
);

// Customer table
export const customer = mysqlTable(
  "customer",
  {
    id: bigint("id", { mode: "number" }).primaryKey().autoincrement(),
    firstName: varchar("first_name", { length: 45 }).notNull(),
    lastname: varchar("lastname", { length: 100 }).notNull(),
    middleName: varchar("middle_name", { length: 45 }).notNull(),
    gender: char("gender", { length: 1 }).notNull(),
    contactNumber: varchar("contact_number", { length: 50 }),
    familyMembersCount: int("family_members_count").notNull(),
    occupation: varchar("occupation", { length: 45 }).notNull(),
  },
  (table) => ({
    idIdx: index("customer_id_idx").on(table.id),
  })
);

// Account table
export const account = mysqlTable(
  "account",
  {
    id: bigint("id", { mode: "number" }).primaryKey().autoincrement(),
    number: varchar("number", { length: 8 }).notNull(),
    addressId: int("address_id").notNull(),
    purok: int("purok").notNull(),
    status: varchar("status", { length: 45 }).notNull(),
    customerId: bigint("customer_id", { mode: "number" }).notNull(),
    accountType: varchar("account_type", { length: 45 }),
    accountStandingBalance: decimal("account_standing_balance", {
      precision: 9,
      scale: 2,
    })
      .notNull()
      .default("0.00"),
    statusUpdated: boolean("status_updated").notNull(),
  },
  (table) => ({
    numberUnique: uniqueIndex("number UNIQUE").on(table.number),
    accountAddressIdx: index("accountAddress_idx").on(table.addressId),
    customerIdx: index("customer_idx").on(table.customerId),
  })
);

// Device table
export const device = mysqlTable(
  "device",
  {
    id: bigint("id", { mode: "number" }).primaryKey().autoincrement(),
    ownerId: bigint("owner_id", { mode: "number" }).notNull(),
    meterCode: varchar("meter_code", { length: 45 }).notNull(),
    brand: varchar("brand", { length: 45 }).notNull(),
    active: boolean("active").notNull(),
    lastReading: int("last_reading").notNull(),
    startDate: date("start_date"),
    endDate: date("end_date"),
  },
  (table) => ({
    ownerIdx: index("owner_idx").on(table.ownerId),
  })
);

// Schedule table
export const schedule = mysqlTable("schedule", {
  id: bigint("id", { mode: "number" }).primaryKey().autoincrement(),
  month: int("month").notNull(),
  year: int("year").notNull(),
});

// Meter reading table
export const meterReading = mysqlTable(
  "meter_reading",
  {
    id: bigint("id", { mode: "number" }).primaryKey().autoincrement(),
    accountId: bigint("account_id", { mode: "number" }).notNull(),
    readingValue: int("reading_value").notNull(),
    consumption: int("consumption").notNull(),
    scheduleId: bigint("schedule_id", { mode: "number" }).notNull(),
    creationTime: datetime("creation_time").notNull(),
    createdByUser: varchar("created_by_user", { length: 45 }).notNull(),
    modificationTime: datetime("modification_time").notNull(),
    modifiedByUser: varchar("modified_by_user", { length: 45 }).notNull(),
    version: bigint("version", { mode: "number" }).notNull(),
  },
  (table) => ({
    accountIdx: index("account_idx").on(table.accountId),
    readingScheduleIdx: index("reading_schedule_idx").on(table.scheduleId),
  })
);

// Invoice table
export const invoice = mysqlTable(
  "invoice",
  {
    id: bigint("id", { mode: "number" }).primaryKey().autoincrement(),
    accountId: bigint("account_id", { mode: "number" }).notNull(),
    readingId: bigint("reading_id", { mode: "number" }).notNull(),
    grossCharge: decimal("gross_charge", { precision: 9, scale: 2 }),
    netCharge: decimal("net_charge", { precision: 9, scale: 2 }).notNull(),
    remainingTotal: decimal("remaining_total", {
      precision: 9,
      scale: 2,
    }).notNull(),
    status: varchar("status", { length: 16 }).notNull(),
    scheduleId: bigint("schedule_id", { mode: "number" }).notNull(),
    basic: decimal("basic", { precision: 9, scale: 2 }).notNull(),
    discount: decimal("discount", { precision: 9, scale: 2 }).notNull(),
    depFund: decimal("dep_fund", { precision: 9, scale: 2 }).notNull(),
    sysLoss: decimal("sys_loss", { precision: 9, scale: 2 }).notNull(),
    arrears: decimal("arrears", { precision: 9, scale: 2 }).notNull(),
    penalty: decimal("penalty", { precision: 9, scale: 2 }).notNull(),
    others: decimal("others", { precision: 9, scale: 2 }).notNull(),
    dueDate: date("due_date").notNull(),
  },
  (table) => ({
    accountIdx: index("account_idx").on(table.accountId),
    invoiceScheduleIdx: index("invoice_schedule_idx").on(table.scheduleId),
    readingIdx: index("reading_idx").on(table.readingId),
  })
);

// Payment table
export const payment = mysqlTable(
  "payment",
  {
    id: bigint("id", { mode: "number" }).primaryKey().autoincrement(),
    accountId: bigint("account_id", { mode: "number" }).notNull(),
    invoiceId: bigint("invoice_id", { mode: "number" }).notNull(),
    scheduleId: bigint("schedule_id", { mode: "number" }).notNull(),
    date: date("date").notNull(),
    amountPaid: decimal("amount_paid", { precision: 9, scale: 2 }).notNull(),
    invoiceTotal: decimal("invoice_total", {
      precision: 9,
      scale: 2,
    }).notNull(),
    orNumber: varchar("or_number", { length: 20 }).notNull(),
    creationTime: datetime("creation_time").notNull(),
    createdByUser: varchar("created_by_user", { length: 45 }).notNull(),
    modifiedByUser: varchar("modified_by_user", { length: 45 }).notNull(),
    version: bigint("version", { mode: "number" }).notNull(),
    modificationTime: datetime("modification_time").notNull(),
  },
  (table) => ({
    accountPayment: index("account_payment").on(table.accountId),
    invoicePayment: index("invoice_payment").on(table.invoiceId),
    paymentSchedule: index("payment_schedule").on(table.scheduleId),
  })
);

// Expense table
export const expense = mysqlTable(
  "expense",
  {
    id: bigint("id", { mode: "number" }).primaryKey().autoincrement(),
    type: int("type").notNull(),
    scheduleId: bigint("schedule_id", { mode: "number" }).notNull(),
    amount: decimal("amount", { precision: 9, scale: 2 }).notNull(),
    creationTime: datetime("creation_time").notNull(),
    createdByUser: varchar("created_by_user", { length: 45 }).notNull(),
    modifiedByUser: varchar("modified_by_user", { length: 45 }).notNull(),
    modificationTime: datetime("modification_time").notNull(),
    version: bigint("version", { mode: "number" }).notNull(),
  },
  (table) => ({
    scheduleIdIdx: index("schedule_id").on(table.scheduleId),
  })
);

// Modified expense table
export const modifiedExpense = mysqlTable(
  "modified_expense",
  {
    id: bigint("id", { mode: "number" }).primaryKey().autoincrement(),
    expenseId: bigint("expense_id", { mode: "number" }).notNull(),
    scheduleId: bigint("schedule_id", { mode: "number" }).notNull(),
    type: int("type").notNull(),
    amount: decimal("amount", { precision: 9, scale: 2 }).notNull(),
    creationTime: datetime("creation_time").notNull(),
    createdByUser: varchar("created_by_user", { length: 45 }).notNull(),
  },
  (table) => ({
    expenseIdIdx: index("expense_id").on(table.expenseId),
    scheduleIdIdx: index("schedule_id").on(table.scheduleId),
  })
);

// Modified reading table
export const modifiedReading = mysqlTable(
  "modified_reading",
  {
    id: bigint("id", { mode: "number" }).primaryKey().autoincrement(),
    readingId: bigint("reading_id", { mode: "number" }).notNull(),
    scheduleId: bigint("schedule_id", { mode: "number" }).notNull(),
    consumption: int("consumption").notNull(),
    readingValue: int("reading_value").notNull(),
    creationTime: datetime("creation_time").notNull(),
    createdByUser: varchar("created_by_user", { length: 45 }).notNull(),
  },
  (table) => ({
    readingOrigIdx: index("reading_orig_idx").on(table.readingId),
    readingOrigScheduleIdx: index("reading_orig_schedule_idx").on(
      table.scheduleId
    ),
  })
);

// Role table
export const role = mysqlTable("role", {
  id: bigint("id", { mode: "number" }).primaryKey().autoincrement(),
  roleName: varchar("role_name", { length: 255 }).notNull(),
  description: varchar("description", { length: 45 }).notNull(),
});

// User table
export const user = mysqlTable("user", {
  id: bigint("id", { mode: "number" }).primaryKey().autoincrement(),
  fullName: varchar("full_name", { length: 45 }).notNull(),
  username: varchar("username", { length: 16 }).notNull(),
  password: varchar("password", { length: 100 }).notNull(),
  type: varchar("type", { length: 45 }).notNull(),
  status: varchar("status", { length: 45 }).notNull(),
  creationTime: datetime("creation_time").notNull(),
  modificationTime: datetime("modification_time").notNull(),
  createdByUser: varchar("created_by_user", { length: 45 }).notNull(),
  modifiedByUser: varchar("modified_by_user", { length: 45 }).notNull(),
  version: bigint("version", { mode: "number" }).notNull(),
});

// Users and roles junction table
export const usersAndRoles = mysqlTable(
  "usersandroles",
  {
    userId: bigint("user_id", { mode: "number" }).notNull(),
    roleId: bigint("role_id", { mode: "number" }).notNull(),
  },
  (table) => ({
    roleIdx: index("role_idx").on(table.roleId),
    userIdx: index("user_idx").on(table.userId),
  })
);

// Settings table
export const settings = mysqlTable("settings", {
  id: int("id").primaryKey().autoincrement(),
  systemLossRate: double("system_loss_rate").notNull(),
  depreciationFundRate: double("depreciation_fund_rate").notNull(),
  pes: double("pes").notNull(),
  basicRate: double("basic_rate").notNull(),
  minSystemLoss: double("min_system_loss").notNull(),
  minDepreciationFund: double("min_depreciation_fund").notNull(),
  minBasic: double("min_basic").notNull(),
  penalty: double("penalty").notNull(),
  debtsAllowed: int("debts_allowed").notNull(),
});

// Tax table
export const tax = mysqlTable("tax", {
  id: int("id").primaryKey().autoincrement(),
  code: varchar("code", { length: 45 }).notNull(),
  description: varchar("description", { length: 255 }).notNull(),
  value: decimal("value", { precision: 9, scale: 2 }).notNull(),
});

// Relations (for type inference and joins)
export const relations = {
  account: {
    address: account.addressId,
    customer: account.customerId,
  },
  device: {
    owner: device.ownerId,
  },
  invoice: {
    account: invoice.accountId,
    reading: invoice.readingId,
    schedule: invoice.scheduleId,
  },
  meterReading: {
    account: meterReading.accountId,
    schedule: meterReading.scheduleId,
  },
  payment: {
    account: payment.accountId,
    invoice: payment.invoiceId,
    schedule: payment.scheduleId,
  },
  expense: {
    schedule: expense.scheduleId,
  },
  modifiedExpense: {
    expense: modifiedExpense.expenseId,
    schedule: modifiedExpense.scheduleId,
  },
  modifiedReading: {
    reading: modifiedReading.readingId,
    schedule: modifiedReading.scheduleId,
  },
  usersAndRoles: {
    user: usersAndRoles.userId,
    role: usersAndRoles.roleId,
  },
};
