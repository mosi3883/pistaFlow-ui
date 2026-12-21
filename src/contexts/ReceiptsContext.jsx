/* eslint-disable react-refresh/only-export-components */

import { createContext, useContext, useState } from 'react';

const initReceipts = [
  {
    id: 1,
    customerId: 1,
    amount: 15000000,
    date: '2026-12-10',
    paymentMethod: 'cash',
    description: 'تسویه بخشی از حساب',
  },
  {
    id: 2,
    customerId: 2,
    amount: 22000000,
    date: '2026-12-10',
    paymentMethod: 'card',
    description: 'پرداخت بابت خرید پسته',
  },
  { id: 3, customerId: 3, amount: 8500000, date: '2026-12-09', paymentMethod: 'transfer', description: '' },
  { id: 4, customerId: 4, amount: 12000000, date: '2026-12-09', paymentMethod: 'cash', description: 'پرداخت نقدی' },
  { id: 5, customerId: 5, amount: 30000000, date: '2026-12-08', paymentMethod: 'transfer', description: 'تسویه حساب' },
  { id: 6, customerId: 6, amount: 17500000, date: '2026-12-08', paymentMethod: 'card', description: '' },
  { id: 7, customerId: 7, amount: 9500000, date: '2026-12-07', paymentMethod: 'cash', description: 'علی‌الحساب' },
  { id: 8, customerId: 8, amount: 26000000, date: '2026-12-07', paymentMethod: 'transfer', description: '' },
  {
    id: 9,
    customerId: 9,
    amount: 14000000,
    date: '2026-12-06',
    paymentMethod: 'card',
    description: 'پرداخت بابت محصول',
  },
  { id: 10, customerId: 10, amount: 18500000, date: '2026-12-06', paymentMethod: 'cash', description: '' },

  { id: 11, customerId: 11, amount: 11000000, date: '2026-12-05', paymentMethod: 'transfer', description: '' },
  {
    id: 12,
    customerId: 12,
    amount: 32000000,
    date: '2026-12-05',
    paymentMethod: 'card',
    description: 'تسویه بخشی از بدهی',
  },
  { id: 13, customerId: 13, amount: 7500000, date: '2026-12-04', paymentMethod: 'cash', description: '' },
  { id: 14, customerId: 14, amount: 21000000, date: '2026-12-04', paymentMethod: 'transfer', description: '' },
  {
    id: 15,
    customerId: 15,
    amount: 16500000,
    date: '2026-12-03',
    paymentMethod: 'card',
    description: 'پرداخت مرحله اول',
  },
  { id: 16, customerId: 16, amount: 28000000, date: '2026-12-03', paymentMethod: 'cash', description: '' },
  { id: 17, customerId: 17, amount: 13500000, date: '2026-12-02', paymentMethod: 'transfer', description: '' },
  { id: 18, customerId: 18, amount: 24000000, date: '2026-12-02', paymentMethod: 'card', description: 'تسویه حساب' },
  { id: 19, customerId: 19, amount: 9000000, date: '2026-12-01', paymentMethod: 'cash', description: '' },
  { id: 20, customerId: 20, amount: 19500000, date: '2026-12-01', paymentMethod: 'transfer', description: '' },

  {
    id: 21,
    customerId: 21,
    amount: 27000000,
    date: '2026-11-30',
    paymentMethod: 'card',
    description: 'پرداخت بابت خرید',
  },
  { id: 22, customerId: 22, amount: 12500000, date: '2026-11-30', paymentMethod: 'cash', description: '' },
  { id: 23, customerId: 23, amount: 18000000, date: '2026-11-29', paymentMethod: 'transfer', description: '' },
  { id: 24, customerId: 24, amount: 23500000, date: '2026-11-29', paymentMethod: 'card', description: '' },
  { id: 25, customerId: 25, amount: 10500000, date: '2026-11-28', paymentMethod: 'cash', description: 'علی‌الحساب' },
  { id: 26, customerId: 26, amount: 29000000, date: '2026-11-28', paymentMethod: 'transfer', description: '' },
  { id: 27, customerId: 27, amount: 15500000, date: '2026-11-27', paymentMethod: 'card', description: '' },
  { id: 28, customerId: 28, amount: 20000000, date: '2026-11-27', paymentMethod: 'cash', description: '' },
  { id: 29, customerId: 29, amount: 8000000, date: '2026-11-26', paymentMethod: 'transfer', description: '' },
  {
    id: 30,
    customerId: 30,
    amount: 31000000,
    date: '2026-11-26',
    paymentMethod: 'card',
    description: 'تسویه بخشی از حساب',
  },

  { id: 31, customerId: 31, amount: 14500000, date: '2026-11-25', paymentMethod: 'cash', description: '' },
  { id: 32, customerId: 32, amount: 25000000, date: '2026-11-25', paymentMethod: 'transfer', description: '' },
  { id: 33, customerId: 33, amount: 11500000, date: '2026-11-24', paymentMethod: 'card', description: '' },
  {
    id: 34,
    customerId: 34,
    amount: 17500000,
    date: '2026-11-24',
    paymentMethod: 'cash',
    description: 'پرداخت بابت محصول',
  },
  { id: 35, customerId: 35, amount: 33000000, date: '2026-11-23', paymentMethod: 'transfer', description: '' },
  { id: 36, customerId: 36, amount: 13000000, date: '2026-11-23', paymentMethod: 'card', description: '' },
  { id: 37, customerId: 37, amount: 22500000, date: '2026-11-22', paymentMethod: 'cash', description: '' },
  { id: 38, customerId: 38, amount: 10000000, date: '2026-11-22', paymentMethod: 'transfer', description: '' },
  {
    id: 39,
    customerId: 39,
    amount: 16000000,
    date: '2026-11-21',
    paymentMethod: 'card',
    description: 'پرداخت مرحله دوم',
  },
  { id: 40, customerId: 40, amount: 27500000, date: '2026-11-21', paymentMethod: 'cash', description: '' },

  { id: 41, customerId: 41, amount: 12000000, date: '2026-11-20', paymentMethod: 'transfer', description: '' },
  { id: 42, customerId: 42, amount: 20500000, date: '2026-11-20', paymentMethod: 'card', description: '' },
  { id: 43, customerId: 43, amount: 8500000, date: '2026-11-19', paymentMethod: 'cash', description: '' },
  {
    id: 44,
    customerId: 44,
    amount: 29500000,
    date: '2026-11-19',
    paymentMethod: 'transfer',
    description: 'تسویه حساب',
  },
  { id: 45, customerId: 45, amount: 19000000, date: '2026-11-18', paymentMethod: 'card', description: '' },
  { id: 46, customerId: 46, amount: 13500000, date: '2026-11-18', paymentMethod: 'cash', description: '' },
  { id: 47, customerId: 47, amount: 24500000, date: '2026-11-17', paymentMethod: 'transfer', description: '' },
  { id: 48, customerId: 48, amount: 17000000, date: '2026-11-17', paymentMethod: 'card', description: '' },
  { id: 49, customerId: 49, amount: 10500000, date: '2026-11-16', paymentMethod: 'cash', description: '' },
  {
    id: 50,
    customerId: 50,
    amount: 35000000,
    date: '2026-11-16',
    paymentMethod: 'transfer',
    description: 'پرداخت نهایی',
  },

  { id: 51, customerId: 1, amount: 7000000, date: '2026-12-09', paymentMethod: 'card', description: 'پرداخت تکمیلی' },
  { id: 52, customerId: 2, amount: 12500000, date: '2026-12-09', paymentMethod: 'cash', description: '' },
  {
    id: 53,
    customerId: 3,
    amount: 18000000,
    date: '2026-12-10',
    paymentMethod: 'transfer',
    description: 'تسویه بخشی از حساب',
  },
  { id: 54, customerId: 5, amount: 9500000, date: '2026-12-10', paymentMethod: 'card', description: '' },
  { id: 55, customerId: 10, amount: 14000000, date: '2026-12-09', paymentMethod: 'cash', description: '' },
  { id: 56, customerId: 12, amount: 22000000, date: '2026-12-10', paymentMethod: 'transfer', description: '' },
  { id: 57, customerId: 15, amount: 6500000, date: '2026-12-09', paymentMethod: 'card', description: 'علی‌الحساب' },
  { id: 58, customerId: 20, amount: 16000000, date: '2026-12-10', paymentMethod: 'cash', description: '' },
  { id: 59, customerId: 25, amount: 12000000, date: '2026-12-09', paymentMethod: 'transfer', description: '' },
  { id: 60, customerId: 30, amount: 27000000, date: '2026-12-10', paymentMethod: 'card', description: 'پرداخت تکمیلی' },
];

const ReceiptsContext = createContext(null);

export function ReceiptsProvider({ children }) {
  const [receipts, setReceipts] = useState(initReceipts);
  function addReceipt(receipt) {
    setReceipts((prevReceipts) => {
      const nextId = Math.max(0, ...prevReceipts.map((c) => c.id)) + 1;

      return [...prevReceipts, { ...receipt, id: nextId }];
    });
  }
  function updateReceipt(id, receipt) {
    setReceipts((receipts) => receipts.map((r) => (r.id !== id ? r : { ...r, ...receipt })));
  }

  function deleteReceipt(id) {
    setReceipts((receipts) => receipts.filter((receipt) => receipt.id !== id));
  }
  return (
    <ReceiptsContext.Provider value={{ receipts, addReceipt, updateReceipt, deleteReceipt }}>
      {children}
    </ReceiptsContext.Provider>
  );
}

export function useReceipts() {
  const ctx = useContext(ReceiptsContext);
  if (!ctx) throw new Error('ReceiptsContext was used outside of ReceiptsProvider');
  return ctx;
}
