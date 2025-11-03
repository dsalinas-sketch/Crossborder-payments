import { BankOption, PaymentMethod, PaymentSummary } from '../types';

export const bankOptions: BankOption[] = [
  {
    id: 'rbc',
    name: 'Royal Bank of Canada',
    logo: '🇨🇦'
  },
  {
    id: 'td',
    name: 'Toronto-Dominion',
    logo: '🏦'
  },
  {
    id: 'scotia',
    name: 'Bank of Nova Scotia',
    logo: '🔴'
  },
  {
    id: 'montreal',
    name: 'Bank of Montreal',
    logo: '🔵'
  },
  {
    id: 'cibc',
    name: 'Canadian Imperial Bank',
    logo: '🟥'
  },
  {
    id: 'national',
    name: 'National Bank of Canada',
    logo: '🇨🇦'
  }
];

export const paymentMethods: PaymentMethod[] = [
  {
    id: 'paystand-network',
    name: 'Paystand Network',
    description: 'Pay using Paystand Network',
    icon: 'building-bank',
    isVendorPreferred: true
  },
  {
    id: 'us-bank',
    name: 'U.S. ACH',
    description: 'Pay using legacy ACH',
    icon: 'building-bank',
    isVendorPreferred: false
  },
  {
    id: 'card',
    name: 'Card',
    description: 'Pay using your Credit Card',
    icon: 'credit-card',
    isVendorPreferred: false
  },
  {
    id: 'domestic-bank',
    name: 'Local Currency Payment',
    description: 'Pay using your Local Currency',
    icon: 'building-bank',
    isVendorPreferred: false
  }
];

export const paymentSummary: PaymentSummary = {
  invoices: ['INV436885', 'INV436886', 'INV436887', '+7'],
  totalInvoices: 10,
  amountDue: 11200.00,
  subtotal: 11200.00,
  totalPayable: 11200.00
};