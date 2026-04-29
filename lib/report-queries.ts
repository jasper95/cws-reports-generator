import { db } from "./db";
import {
  account,
  customer,
  address,
  invoice,
  payment,
  meterReading,
  schedule,
  device,
  expense,
} from "./schema";
import {
  eq,
  and,
  desc,
  asc,
  count,
  sum,
  avg,
  max,
  min,
  sql,
  gte,
  lte,
  between,
} from "drizzle-orm";

export interface BarangayReportData {
  barangay: string;
  value: number;
  consumerCount?: number;
}

export const reportQueries = {
  // Collection Report - Total payments by barangay
  async getCollectionByBarangay(
    periodType: "monthly" | "annual",
    selectedDate: Date
  ): Promise<BarangayReportData[]> {
    const year = selectedDate.getFullYear();
    const month = selectedDate.getMonth() + 1;

    let scheduleCondition;
    if (periodType === "monthly") {
      scheduleCondition = and(
        eq(schedule.year, year),
        eq(schedule.month, month)
      );
    } else {
      scheduleCondition = eq(schedule.year, year);
    }

    const query = db
      .select({
        barangay: address.brgy,
        totalCollection: sum(payment.amountPaid),
      })
      .from(payment)
      .innerJoin(account, eq(payment.accountId, account.id))
      .innerJoin(customer, eq(account.customerId, customer.id))
      .innerJoin(address, eq(account.addressId, address.id))
      .innerJoin(schedule, eq(payment.scheduleId, schedule.id))
      .where(scheduleCondition)
      .groupBy(address.brgy)
      .orderBy(desc(sum(payment.amountPaid)));

    console.log("🔍 Collection Report SQL:", query.toSQL());
    const results = await query;

    return results.map((row) => ({
      barangay: row.barangay,
      value: Number(row.totalCollection) || 0,
    }));
  },

  // Collectibles Report - Outstanding invoices by barangay
  async getCollectiblesByBarangay(
    periodType: "monthly" | "annual",
    selectedDate: Date
  ): Promise<BarangayReportData[]> {
    const year = selectedDate.getFullYear();
    const month = selectedDate.getMonth() + 1;

    let scheduleCondition;
    if (periodType === "monthly") {
      scheduleCondition = and(
        eq(schedule.year, year),
        eq(schedule.month, month)
      );
    } else {
      scheduleCondition = eq(schedule.year, year);
    }

    const query = db
      .select({
        barangay: address.brgy,
        totalCollectibles: sum(invoice.remainingTotal),
      })
      .from(invoice)
      .innerJoin(account, eq(invoice.accountId, account.id))
      .innerJoin(customer, eq(account.customerId, customer.id))
      .innerJoin(address, eq(account.addressId, address.id))
      .innerJoin(schedule, eq(invoice.scheduleId, schedule.id))
      .where(scheduleCondition)
      .groupBy(address.brgy)
      .orderBy(desc(sum(invoice.netCharge)));

    console.log("🔍 Collectibles Report SQL:", query.toSQL());
    const results = await query;

    return results.map((row) => ({
      barangay: row.barangay,
      value: Number(row.totalCollectibles) || 0,
    }));
  },

  // Expenses Report - Total expenses by type
  async getExpensesByBarangay(
    periodType: "monthly" | "annual",
    selectedDate: Date
  ): Promise<BarangayReportData[]> {
    const year = selectedDate.getFullYear();
    const month = selectedDate.getMonth() + 1;

    let scheduleCondition;
    if (periodType === "monthly") {
      scheduleCondition = and(
        eq(schedule.year, year),
        eq(schedule.month, month)
      );
    } else {
      scheduleCondition = eq(schedule.year, year);
    }

    const query = db
      .select({
        expenseType: expense.type,
        totalExpenses: sum(expense.amount),
      })
      .from(expense)
      .innerJoin(schedule, eq(expense.scheduleId, schedule.id))
      .where(scheduleCondition)
      .groupBy(expense.type)
      .orderBy(desc(sum(expense.amount)));

    console.log("🔍 Expenses Report SQL:", query.toSQL());
    const results = await query;

    console.log("🔍 Raw database results:", results);

    // Combine types 1 and 2 as Wage, keep type 3 as Power Usage
    const groupedResults = results.reduce((acc, row) => {
      const category =
        row.expenseType === 1 || row.expenseType === 2
          ? "Wage"
          : row.expenseType === 3
          ? "Power Usage"
          : `Type ${row.expenseType}`;

      if (acc[category]) {
        acc[category] += Number(row.totalExpenses) || 0;
      } else {
        acc[category] = Number(row.totalExpenses) || 0;
      }
      return acc;
    }, {} as Record<string, number>);

    const finalResults = Object.entries(groupedResults).map(
      ([category, total]) => ({
        barangay: category,
        value: total,
      })
    );

    console.log("🔍 Final results:", finalResults);
    return finalResults;
  },

  // Water Consumption Report - Total consumption by barangay
  async getWaterConsumptionByBarangay(
    periodType: "monthly" | "annual",
    selectedDate: Date
  ): Promise<BarangayReportData[]> {
    const year = selectedDate.getFullYear();
    const month = selectedDate.getMonth() + 1;

    let scheduleCondition;
    if (periodType === "monthly") {
      scheduleCondition = and(
        eq(schedule.year, year),
        eq(schedule.month, month)
      );
    } else {
      scheduleCondition = eq(schedule.year, year);
    }

    const query = db
      .select({
        barangay: address.brgy,
        totalConsumption: sum(meterReading.consumption),
      })
      .from(meterReading)
      .innerJoin(account, eq(meterReading.accountId, account.id))
      .innerJoin(customer, eq(account.customerId, customer.id))
      .innerJoin(address, eq(account.addressId, address.id))
      .innerJoin(schedule, eq(meterReading.scheduleId, schedule.id))
      .where(scheduleCondition)
      .groupBy(address.brgy)
      .orderBy(desc(sum(meterReading.consumption)));

    console.log("🔍 Water Consumption Report SQL:", query.toSQL());
    const results = await query;

    return results.map((row) => ({
      barangay: row.barangay,
      value: Number(row.totalConsumption) || 0,
    }));
  },

  // Active Consumers Report - Count of active consumers by barangay
  async getActiveConsumersByBarangay(): Promise<BarangayReportData[]> {
    const query = db
      .select({
        barangay: address.brgy,
        activeConsumers: count(account.id),
        totalConsumers: count(customer.id),
      })
      .from(account)
      .innerJoin(customer, eq(account.customerId, customer.id))
      .innerJoin(address, eq(account.addressId, address.id))
      .where(eq(account.status, "active"))
      .groupBy(address.brgy)
      .orderBy(desc(count(account.id)));

    console.log("🔍 Active Consumers Report SQL:", query.toSQL());
    const results = await query;

    return results.map((row) => ({
      barangay: row.barangay,
      value: Number(row.activeConsumers),
      consumerCount: Number(row.totalConsumers),
    }));
  },

  // Inactive Consumers Report - Count of inactive consumers by barangay
  async getInactiveConsumersByBarangay(): Promise<BarangayReportData[]> {
    const query = db
      .select({
        barangay: address.brgy,
        inactiveConsumers: count(account.id),
        totalConsumers: count(customer.id),
      })
      .from(account)
      .innerJoin(customer, eq(account.customerId, customer.id))
      .innerJoin(address, eq(account.addressId, address.id))
      .where(eq(account.status, "inactive"))
      .groupBy(address.brgy)
      .orderBy(desc(count(account.id)));

    console.log("🔍 Inactive Consumers Report SQL:", query.toSQL());
    const results = await query;

    return results.map((row) => ({
      barangay: row.barangay,
      value: Number(row.inactiveConsumers),
      consumerCount: Number(row.totalConsumers),
    }));
  },

  // Total Consumers Report - Count of all consumers by barangay
  async getTotalConsumersByBarangay(): Promise<BarangayReportData[]> {
    const query = db
      .select({
        barangay: address.brgy,
        totalConsumers: count(customer.id),
        activeConsumers: count(
          sql`CASE WHEN ${account.status} = 'active' THEN 1 END`
        ),
        inactiveConsumers: count(
          sql`CASE WHEN ${account.status} = 'inactive' THEN 1 END`
        ),
      })
      .from(customer)
      .innerJoin(account, eq(customer.id, account.customerId))
      .innerJoin(address, eq(account.addressId, address.id))
      .groupBy(address.brgy)
      .orderBy(desc(count(customer.id)));

    console.log("🔍 Total Consumers Report SQL:", query.toSQL());
    const results = await query;

    return results.map((row) => ({
      barangay: row.barangay,
      value: Number(row.totalConsumers),
      consumerCount: Number(row.totalConsumers),
    }));
  },
};
