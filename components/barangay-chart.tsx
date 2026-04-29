"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { BarangayReportData } from "@/lib/report-queries";

interface BarangayChartProps {
  data: BarangayReportData[];
  reportType: string;
  periodType: "monthly" | "annual";
}

const COLORS = [
  "#0088FE",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#8884D8",
  "#82CA9D",
  "#FFC658",
  "#FF7C7C",
];

export function BarangayChart({
  data,
  reportType,
  periodType,
}: BarangayChartProps) {
  if (data.length === 0) {
    return (
      <div className="h-64 bg-muted rounded-lg flex items-center justify-center">
        <p className="text-muted-foreground">
          No data available for the selected period
        </p>
      </div>
    );
  }

  const formatValue = (value: number) => {
    if (reportType.includes("consumers")) {
      return value.toLocaleString();
    }
    if (reportType.includes("consumption")) {
      return `${value.toLocaleString()} m³`;
    }
    return `₱${value.toLocaleString()}`;
  };

  const formatTooltipValue = (value: number, name: string) => {
    return [formatValue(value), "Value"];
  };

  return (
    <div className="space-y-4">
      {/* Bar Chart */}
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="barangay"
              angle={-45}
              textAnchor="end"
              height={80}
              fontSize={12}
            />
            <YAxis
              tickFormatter={(value) => {
                if (reportType.includes("consumers")) {
                  return value.toLocaleString();
                }
                if (reportType.includes("consumption")) {
                  return `${value.toLocaleString()} m³`;
                }
                return `₱${(value / 1000).toFixed(0)}k`;
              }}
            />
            <Tooltip
              formatter={formatTooltipValue}
              labelFormatter={(label) => `Barangay: ${label}`}
            />
            <Bar dataKey="value" fill="#8884d8" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Pie Chart for top 5 barangays */}
      <div className="h-64">
        <h3 className="text-lg font-semibold mb-4 text-center">
          Top 5 Barangays
        </h3>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data.slice(0, 5)}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ barangay, percent }) =>
                `${barangay} (${(percent * 100).toFixed(1)}%)`
              }
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {data.slice(0, 5).map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip formatter={formatTooltipValue} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
