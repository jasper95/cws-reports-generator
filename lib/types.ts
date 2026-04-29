// CWS Database Types
export type Account = {
  id: number;
  number: string;
  address_id: number;
  purok: number;
  status: string;
  customer_id: number;
  account_type: string | null;
  account_standing_balance: number;
  status_updated: boolean;
};

export type Customer = {
  id: number;
  first_name: string;
  lastname: string;
  middle_name: string;
  gender: string;
  contact_number: string | null;
  family_members_count: number;
  occupation: string;
};

export type Invoice = {
  id: number;
  account_id: number;
  reading_id: number;
  gross_charge: number | null;
  net_charge: number;
  remaining_total: number;
  status: string;
  schedule_id: number;
  basic: number;
  discount: number;
  dep_fund: number;
  sys_loss: number;
  arrears: number;
  penalty: number;
  others: number;
  due_date: string;
};

export type Result = Record<string, string | number>;

export type Config = {
  description: string;
  takeaway: string;
  type: "bar" | "line" | "area" | "pie";
  title: string;
  xKey: string;
  yKeys: string[];
  multipleLines?: boolean;
  measurementColumn?: string;
  lineCategories?: string[];
  colors?: Record<string, string>;
  legend: boolean;
};
