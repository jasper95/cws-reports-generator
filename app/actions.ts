"use server";

import { reportQueries, BarangayReportData } from "@/lib/report-queries";

export const getCollectionByBarangay = async (
  periodType: "monthly" | "annual",
  selectedDate: Date
): Promise<BarangayReportData[]> => {
  "use server";
  return await reportQueries.getCollectionByBarangay(periodType, selectedDate);
};

export const getCollectiblesByBarangay = async (
  periodType: "monthly" | "annual",
  selectedDate: Date
): Promise<BarangayReportData[]> => {
  "use server";
  return await reportQueries.getCollectiblesByBarangay(
    periodType,
    selectedDate
  );
};

export const getExpensesByBarangay = async (
  periodType: "monthly" | "annual",
  selectedDate: Date
): Promise<BarangayReportData[]> => {
  "use server";
  return await reportQueries.getExpensesByBarangay(periodType, selectedDate);
};

export const getWaterConsumptionByBarangay = async (
  periodType: "monthly" | "annual",
  selectedDate: Date
): Promise<BarangayReportData[]> => {
  "use server";
  return await reportQueries.getWaterConsumptionByBarangay(
    periodType,
    selectedDate
  );
};

export const getActiveConsumersByBarangay = async (): Promise<
  BarangayReportData[]
> => {
  "use server";
  return await reportQueries.getActiveConsumersByBarangay();
};

export const getInactiveConsumersByBarangay = async (): Promise<
  BarangayReportData[]
> => {
  "use server";
  return await reportQueries.getInactiveConsumersByBarangay();
};

export const getTotalConsumersByBarangay = async (): Promise<
  BarangayReportData[]
> => {
  "use server";
  return await reportQueries.getTotalConsumersByBarangay();
};
