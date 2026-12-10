/* eslint-disable react-refresh/only-export-components */

import { createContext, useContext, useState } from 'react';

const initReceipts = [
  { id: 1, userId: 1, amount: 15000000, date: '2026-12-10', paymentMethod: 'cash', description: 'تسویه بخشی از حساب' },
  {
    id: 2,
    userId: 2,
    amount: 22000000,
    date: '2026-12-10',
    paymentMethod: 'card',
    description: 'پرداخت بابت خرید پسته',
  },
  { id: 3, userId: 3, amount: 8500000, date: '2026-12-09', paymentMethod: 'transfer', description: '' },
  { id: 4, userId: 4, amount: 12000000, date: '2026-12-09', paymentMethod: 'cash', description: 'پرداخت نقدی' },
  { id: 5, userId: 5, amount: 30000000, date: '2026-12-08', paymentMethod: 'transfer', description: 'تسویه حساب' },
  { id: 6, userId: 6, amount: 17500000, date: '2026-12-08', paymentMethod: 'card', description: '' },
  { id: 7, userId: 7, amount: 9500000, date: '2026-12-07', paymentMethod: 'cash', description: 'علی‌الحساب' },
  { id: 8, userId: 8, amount: 26000000, date: '2026-12-07', paymentMethod: 'transfer', description: '' },
  { id: 9, userId: 9, amount: 14000000, date: '2026-12-06', paymentMethod: 'card', description: 'پرداخت بابت محصول' },
  { id: 10, userId: 10, amount: 18500000, date: '2026-12-06', paymentMethod: 'cash', description: '' },

  { id: 11, userId: 11, amount: 11000000, date: '2026-12-05', paymentMethod: 'transfer', description: '' },
  {
    id: 12,
    userId: 12,
    amount: 32000000,
    date: '2026-12-05',
    paymentMethod: 'card',
    description: 'تسویه بخشی از بدهی',
  },
  { id: 13, userId: 13, amount: 7500000, date: '2026-12-04', paymentMethod: 'cash', description: '' },
  { id: 14, userId: 14, amount: 21000000, date: '2026-12-04', paymentMethod: 'transfer', description: '' },
  { id: 15, userId: 15, amount: 16500000, date: '2026-12-03', paymentMethod: 'card', description: 'پرداخت مرحله اول' },
  { id: 16, userId: 16, amount: 28000000, date: '2026-12-03', paymentMethod: 'cash', description: '' },
  { id: 17, userId: 17, amount: 13500000, date: '2026-12-02', paymentMethod: 'transfer', description: '' },
  { id: 18, userId: 18, amount: 24000000, date: '2026-12-02', paymentMethod: 'card', description: 'تسویه حساب' },
  { id: 19, userId: 19, amount: 9000000, date: '2026-12-01', paymentMethod: 'cash', description: '' },
  { id: 20, userId: 20, amount: 19500000, date: '2026-12-01', paymentMethod: 'transfer', description: '' },

  { id: 21, userId: 21, amount: 27000000, date: '2026-11-30', paymentMethod: 'card', description: 'پرداخت بابت خرید' },
  { id: 22, userId: 22, amount: 12500000, date: '2026-11-30', paymentMethod: 'cash', description: '' },
  { id: 23, userId: 23, amount: 18000000, date: '2026-11-29', paymentMethod: 'transfer', description: '' },
  { id: 24, userId: 24, amount: 23500000, date: '2026-11-29', paymentMethod: 'card', description: '' },
  { id: 25, userId: 25, amount: 10500000, date: '2026-11-28', paymentMethod: 'cash', description: 'علی‌الحساب' },
  { id: 26, userId: 26, amount: 29000000, date: '2026-11-28', paymentMethod: 'transfer', description: '' },
  { id: 27, userId: 27, amount: 15500000, date: '2026-11-27', paymentMethod: 'card', description: '' },
  { id: 28, userId: 28, amount: 20000000, date: '2026-11-27', paymentMethod: 'cash', description: '' },
  { id: 29, userId: 29, amount: 8000000, date: '2026-11-26', paymentMethod: 'transfer', description: '' },
  {
    id: 30,
    userId: 30,
    amount: 31000000,
    date: '2026-11-26',
    paymentMethod: 'card',
    description: 'تسویه بخشی از حساب',
  },

  { id: 31, userId: 31, amount: 14500000, date: '2026-11-25', paymentMethod: 'cash', description: '' },
  { id: 32, userId: 32, amount: 25000000, date: '2026-11-25', paymentMethod: 'transfer', description: '' },
  { id: 33, userId: 33, amount: 11500000, date: '2026-11-24', paymentMethod: 'card', description: '' },
  { id: 34, userId: 34, amount: 17500000, date: '2026-11-24', paymentMethod: 'cash', description: 'پرداخت بابت محصول' },
  { id: 35, userId: 35, amount: 33000000, date: '2026-11-23', paymentMethod: 'transfer', description: '' },
  { id: 36, userId: 36, amount: 13000000, date: '2026-11-23', paymentMethod: 'card', description: '' },
  { id: 37, userId: 37, amount: 22500000, date: '2026-11-22', paymentMethod: 'cash', description: '' },
  { id: 38, userId: 38, amount: 10000000, date: '2026-11-22', paymentMethod: 'transfer', description: '' },
  { id: 39, userId: 39, amount: 16000000, date: '2026-11-21', paymentMethod: 'card', description: 'پرداخت مرحله دوم' },
  { id: 40, userId: 40, amount: 27500000, date: '2026-11-21', paymentMethod: 'cash', description: '' },

  { id: 41, userId: 41, amount: 12000000, date: '2026-11-20', paymentMethod: 'transfer', description: '' },
  { id: 42, userId: 42, amount: 20500000, date: '2026-11-20', paymentMethod: 'card', description: '' },
  { id: 43, userId: 43, amount: 8500000, date: '2026-11-19', paymentMethod: 'cash', description: '' },
  { id: 44, userId: 44, amount: 29500000, date: '2026-11-19', paymentMethod: 'transfer', description: 'تسویه حساب' },
  { id: 45, userId: 45, amount: 19000000, date: '2026-11-18', paymentMethod: 'card', description: '' },
  { id: 46, userId: 46, amount: 13500000, date: '2026-11-18', paymentMethod: 'cash', description: '' },
  { id: 47, userId: 47, amount: 24500000, date: '2026-11-17', paymentMethod: 'transfer', description: '' },
  { id: 48, userId: 48, amount: 17000000, date: '2026-11-17', paymentMethod: 'card', description: '' },
  { id: 49, userId: 49, amount: 10500000, date: '2026-11-16', paymentMethod: 'cash', description: '' },
  { id: 50, userId: 50, amount: 35000000, date: '2026-11-16', paymentMethod: 'transfer', description: 'پرداخت نهایی' },

  { id: 51, userId: 1, amount: 7000000, date: '2026-12-09', paymentMethod: 'card', description: 'پرداخت تکمیلی' },
  { id: 52, userId: 2, amount: 12500000, date: '2026-12-09', paymentMethod: 'cash', description: '' },
  {
    id: 53,
    userId: 3,
    amount: 18000000,
    date: '2026-12-10',
    paymentMethod: 'transfer',
    description: 'تسویه بخشی از حساب',
  },
  { id: 54, userId: 5, amount: 9500000, date: '2026-12-10', paymentMethod: 'card', description: '' },
  { id: 55, userId: 10, amount: 14000000, date: '2026-12-09', paymentMethod: 'cash', description: '' },
  { id: 56, userId: 12, amount: 22000000, date: '2026-12-10', paymentMethod: 'transfer', description: '' },
  { id: 57, userId: 15, amount: 6500000, date: '2026-12-09', paymentMethod: 'card', description: 'علی‌الحساب' },
  { id: 58, userId: 20, amount: 16000000, date: '2026-12-10', paymentMethod: 'cash', description: '' },
  { id: 59, userId: 25, amount: 12000000, date: '2026-12-09', paymentMethod: 'transfer', description: '' },
  { id: 60, userId: 30, amount: 27000000, date: '2026-12-10', paymentMethod: 'card', description: 'پرداخت تکمیلی' },
];

const ReceiptsContext = createContext({
  receipts: [],
  addReceipt: () => {},
  updateReceipt: () => {},
  deleteReceipt: () => {},
});

export function ReceiptsProvider({ children }) {
  console.log('called');
  const [receipts, setReceipts] = useState(initReceipts);
  console.log(receipts);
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
  if (ctx === undefined) throw new Error('ReceiptsContext was used outside of ReceiptsProvider');
  return ctx;
}
