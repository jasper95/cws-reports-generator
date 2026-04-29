"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Download,
  BarChart3,
  TrendingUp,
  Users,
  DollarSign,
  Droplets,
  FileSpreadsheet,
} from "lucide-react";
import { format } from "date-fns";
import { BarangayReportData } from "@/lib/report-queries";
import { BarangayChart } from "@/components/barangay-chart";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import {
  getCollectionByBarangay,
  getCollectiblesByBarangay,
  getExpensesByBarangay,
  getWaterConsumptionByBarangay,
  getActiveConsumersByBarangay,
  getInactiveConsumersByBarangay,
  getTotalConsumersByBarangay,
} from "@/app/actions";

type ReportType =
  | "collection"
  | "collectibles"
  | "expenses"
  | "water-consumption"
  | "active-consumers"
  | "inactive-consumers"
  | "total-consumers";

type PeriodType = "monthly" | "annual";

// Use the imported interface from report-queries

export default function Page() {
  const [selectedReport, setSelectedReport] =
    useState<ReportType>("collection");
  const [periodType, setPeriodType] = useState<PeriodType>("monthly");
  // Set default to previous month
  const now = new Date();
  const previousMonth = now.getMonth() === 0 ? 12 : now.getMonth(); // If current month is January, go to December
  const previousYear =
    now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear(); // If current month is January, go to previous year

  const [selectedMonth, setSelectedMonth] = useState<number>(previousMonth);
  const [selectedYear, setSelectedYear] = useState<number>(previousYear);
  const [data, setData] = useState<BarangayReportData[]>([]);
  const [loading, setLoading] = useState(false);

  const reportTypes = [
    {
      id: "collection",
      label: "Collection",
      icon: DollarSign,
      description: "Monthly & Annual Collection Data",
    },
    {
      id: "collectibles",
      label: "Collectibles",
      icon: FileSpreadsheet,
      description: "Collectibles per Month",
    },
    {
      id: "expenses",
      label: "Expenses",
      icon: TrendingUp,
      description: "Monthly & Annual Expenses by Type",
    },
    {
      id: "water-consumption",
      label: "Water Consumption",
      icon: Droplets,
      description: "Monthly & Annual Water Consumption",
    },
    {
      id: "active-consumers",
      label: "Active Consumers",
      icon: Users,
      description: "Current Active Consumers by Barangay",
    },
    {
      id: "inactive-consumers",
      label: "Inactive Consumers",
      icon: Users,
      description: "Current Inactive Consumers by Barangay",
    },
    {
      id: "total-consumers",
      label: "Total Consumers",
      icon: Users,
      description: "Current Total Consumers by Barangay",
    },
  ];

  // Generate month options
  const monthOptions = [
    { value: 1, label: "January" },
    { value: 2, label: "February" },
    { value: 3, label: "March" },
    { value: 4, label: "April" },
    { value: 5, label: "May" },
    { value: 6, label: "June" },
    { value: 7, label: "July" },
    { value: 8, label: "August" },
    { value: 9, label: "September" },
    { value: 10, label: "October" },
    { value: 11, label: "November" },
    { value: 12, label: "December" },
  ];

  // Generate year options (current year and previous 15 years to include 2017)
  const currentYear = new Date().getFullYear();
  const yearOptions = Array.from({ length: 16 }, (_, i) => ({
    value: currentYear - 15 + i,
    label: (currentYear - 15 + i).toString(),
  }));

  // Helper function to create date from month/year
  const getSelectedDate = () => {
    return new Date(selectedYear, selectedMonth - 1, 1);
  };

  const handleGenerateReport = async () => {
    setLoading(true);
    try {
      let reportData: BarangayReportData[] = [];
      const selectedDate = getSelectedDate();

      switch (selectedReport) {
        case "collection":
          reportData = await getCollectionByBarangay(periodType, selectedDate);
          break;
        case "collectibles":
          reportData = await getCollectiblesByBarangay(
            periodType,
            selectedDate
          );
          break;
        case "expenses":
          reportData = await getExpensesByBarangay(periodType, selectedDate);
          break;
        case "water-consumption":
          reportData = await getWaterConsumptionByBarangay(
            periodType,
            selectedDate
          );
          break;
        case "active-consumers":
          reportData = await getActiveConsumersByBarangay();
          break;
        case "inactive-consumers":
          reportData = await getInactiveConsumersByBarangay();
          break;
        case "total-consumers":
          reportData = await getTotalConsumersByBarangay();
          break;
        default:
          reportData = [];
      }

      setData(reportData);
    } catch (error) {
      console.error("Error generating report:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleExportExcel = () => {
    if (data.length === 0) {
      alert("No data to export. Please generate a report first.");
      return;
    }

    const selectedReportInfo = reportTypes.find((r) => r.id === selectedReport);
    const selectedDate = getSelectedDate();
    const fileName = `${selectedReportInfo?.label}_${periodType}_${format(
      selectedDate,
      "yyyy-MM"
    )}.xlsx`;

    // Prepare data for Excel
    const excelData = data.map((item, index) => ({
      Rank: index + 1,
      [selectedReport === "expenses" ? "Category" : "Barangay"]: item.barangay,
      Value: selectedReport.includes("consumers")
        ? item.value
        : Number(item.value.toFixed(2)),
    }));

    // Create workbook and worksheet
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(excelData);

    // Set column widths
    ws["!cols"] = [
      { wch: 8 }, // Rank
      { wch: 20 }, // Barangay/Category
      { wch: 15 }, // Value
    ];

    // Add worksheet to workbook
    XLSX.utils.book_append_sheet(wb, ws, "Report Data");

    // Generate Excel file and download
    const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    const dataBlob = new Blob([excelBuffer], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    });
    saveAs(dataBlob, fileName);
  };

  const selectedReportInfo = reportTypes.find((r) => r.id === selectedReport);

  return (
    <div className="bg-neutral-50 dark:bg-neutral-900 flex items-start justify-center p-0 sm:p-8">
      <div className="w-full max-w-6xl min-h-dvh sm:min-h-0 flex flex-col">
        <motion.div
          className="bg-card rounded-xl sm:border sm:border-border flex-grow flex flex-col"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <div className="p-6 sm:p-8 flex flex-col flex-grow">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-foreground mb-2">
                CWS Barangay Reports
              </h1>
              <p className="text-muted-foreground">
                Generate comprehensive reports by barangay with data
                visualization and Excel export
              </p>
            </div>

            {/* Report Type Selection */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Select Report Type
                </CardTitle>
                <CardDescription>
                  Choose the type of report you want to generate
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {reportTypes.map((report) => {
                    const Icon = report.icon;
                    return (
                      <Button
                        key={report.id}
                        variant={
                          selectedReport === report.id ? "default" : "outline"
                        }
                        className="h-auto p-4 flex flex-col items-start gap-2"
                        onClick={() =>
                          setSelectedReport(report.id as ReportType)
                        }
                      >
                        <div className="flex items-center gap-2">
                          <Icon className="h-4 w-4" />
                          <span className="font-medium">{report.label}</span>
                        </div>
                        <p className="text-xs text-muted-foreground text-left">
                          {report.description}
                        </p>
                      </Button>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Filters */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle>Report Filters</CardTitle>
                <CardDescription>
                  Configure the time period and date for your report
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* First row - Period Type, Month, Year */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Period Type */}
                    {!selectedReport.includes("consumers") && (
                      <div className="space-y-2">
                        <label className="text-sm font-medium">
                          Period Type
                        </label>
                        <Select
                          value={periodType}
                          onValueChange={(value: PeriodType) =>
                            setPeriodType(value)
                          }
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select period type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="monthly">Monthly</SelectItem>
                            <SelectItem value="annual">Annual</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    )}

                    {/* Month Selection */}
                    {periodType === "monthly" &&
                      !selectedReport.includes("consumers") && (
                        <div className="space-y-2">
                          <label className="text-sm font-medium">
                            Select Month
                          </label>
                          <Select
                            value={selectedMonth.toString()}
                            onValueChange={(value) =>
                              setSelectedMonth(parseInt(value))
                            }
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select month" />
                            </SelectTrigger>
                            <SelectContent>
                              {monthOptions.map((month) => (
                                <SelectItem
                                  key={month.value}
                                  value={month.value.toString()}
                                >
                                  {month.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      )}

                    {/* Year Selection */}
                    {!selectedReport.includes("consumers") && (
                      <div className="space-y-2">
                        <label className="text-sm font-medium">
                          {periodType === "monthly"
                            ? "Select Year"
                            : "Select Year"}
                        </label>
                        <Select
                          value={selectedYear.toString()}
                          onValueChange={(value) =>
                            setSelectedYear(parseInt(value))
                          }
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select year" />
                          </SelectTrigger>
                          <SelectContent>
                            {yearOptions.map((year) => (
                              <SelectItem
                                key={year.value}
                                value={year.value.toString()}
                              >
                                {year.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    )}
                  </div>

                  {/* Second row - Generate Button */}
                  <div className="flex justify-center">
                    <Button
                      onClick={handleGenerateReport}
                      disabled={loading}
                      className="px-8"
                    >
                      {loading ? "Generating..." : "Generate Report"}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Results */}
            {data.length > 0 && (
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <BarChart3 className="h-5 w-5" />
                        {selectedReportInfo?.label} Report
                      </CardTitle>
                      <CardDescription>
                        {periodType === "monthly"
                          ? `Monthly data for ${format(
                              getSelectedDate(),
                              "MMM yyyy"
                            )}`
                          : `Annual data for ${format(
                              getSelectedDate(),
                              "yyyy"
                            )}`}
                      </CardDescription>
                    </div>
                    <Button
                      onClick={handleExportExcel}
                      className="flex items-center gap-2"
                    >
                      <Download className="h-4 w-4" />
                      Export Excel
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Chart visualization */}
                    <BarangayChart
                      data={data}
                      reportType={selectedReport}
                      periodType={periodType}
                    />

                    {/* Data table */}
                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse border border-border">
                        <thead>
                          <tr className="bg-muted">
                            <th className="border border-border p-2 text-left">
                              Rank
                            </th>
                            <th className="border border-border p-2 text-left">
                              {selectedReport === "expenses"
                                ? "Category"
                                : "Barangay"}
                            </th>
                            <th className="border border-border p-2 text-right">
                              {selectedReport.includes("consumers")
                                ? "Count"
                                : selectedReport.includes("consumption")
                                ? "Consumption (m³)"
                                : "Value (₱)"}
                            </th>
                            {selectedReport.includes("consumers") && (
                              <th className="border border-border p-2 text-right">
                                Total Consumers
                              </th>
                            )}
                          </tr>
                        </thead>
                        <tbody>
                          {data.map((item, index) => (
                            <tr key={index}>
                              <td className="border border-border p-2 text-center font-medium">
                                {index + 1}
                              </td>
                              <td className="border border-border p-2">
                                {item.barangay}
                              </td>
                              <td className="border border-border p-2 text-right font-medium">
                                {selectedReport.includes("consumers")
                                  ? item.value.toLocaleString()
                                  : selectedReport.includes("consumption")
                                  ? `${item.value.toLocaleString(undefined, {
                                      minimumFractionDigits: 2,
                                      maximumFractionDigits: 2,
                                    })} m³`
                                  : `₱${item.value.toLocaleString(undefined, {
                                      minimumFractionDigits: 2,
                                      maximumFractionDigits: 2,
                                    })}`}
                              </td>
                              {selectedReport.includes("consumers") && (
                                <td className="border border-border p-2 text-right">
                                  {item.consumerCount?.toLocaleString() || 0}
                                </td>
                              )}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
