export interface BankOption {
  id: string;
  name: string;
  logo: string;
}

export interface PaymentMethod {
  id: string;
  name: string;
  description: string;
  icon: string;
  isVendorPreferred?: boolean;
}

export interface Invoice {
  id: string;
  amount: number;
}

export interface PaymentSummary {
  invoices: string[];
  totalInvoices: number;
  amountDue: number;
  subtotal: number;
  totalPayable: number;
}

export interface LoginFormData {
  email: string;
  password: string;
}

export interface Region {
  id: string;
  name: string;
  countries: Country[];
}

export interface Country {
  code: string;
  name: string;
  flag: string;
}

export interface MexicoPaymentDetails {
  clabe: string;
  amount: string;
  beneficiaryName: string;
  paymentDue: string;
}

export interface CanadaPaymentStep {
  title: string;
  description: string;
  image: string;
}

export interface BankTransferSimulation {
  recipientName: string;
  bank: string;
  accountNumber: string;
}