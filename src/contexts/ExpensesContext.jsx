/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react';
const initExpenses = [
  { id: 1, customerId: 7, title: 'کیسه بزرگ', date: '2026-12-19', quantity: 20, unitPrice: 30000, totalPrice: 600000 },
  { id: 2, customerId: 42, title: 'کیسه کوچک', date: '2026-12-20', quantity: 15, unitPrice: 40000, totalPrice: 600000 },
  { id: 3, customerId: 18, title: 'کیسه بزرگ', date: '2026-12-21', quantity: 12, unitPrice: 55000, totalPrice: 660000 },
  { id: 4, customerId: 31, title: 'کارگری', date: '2026-12-22', quantity: 18, unitPrice: 35000, totalPrice: 630000 },
  { id: 5, customerId: 3, title: 'کیسه بزرگ', date: '2026-12-23', quantity: 25, unitPrice: 20000, totalPrice: 500000 },
  { id: 6, customerId: 26, title: 'کیسه کوچک', date: '2026-12-24', quantity: 30, unitPrice: 18000, totalPrice: 540000 },
  { id: 7, customerId: 49, title: 'کیسه بزرگ', date: '2026-12-25', quantity: 14, unitPrice: 32000, totalPrice: 448000 },
  {
    id: 8,
    customerId: 12,
    title: 'بابت جدا کن',
    date: '2026-12-26',
    quantity: 10,
    unitPrice: 80000,
    totalPrice: 800000,
  },
  { id: 9, customerId: 35, title: 'کیسه بزرگ', date: '2026-12-27', quantity: 22, unitPrice: 25000, totalPrice: 550000 },
  {
    id: 10,
    customerId: 21,
    title: 'کیسه کوچک',
    date: '2026-12-28',
    quantity: 16,
    unitPrice: 28000,
    totalPrice: 448000,
  },
  {
    id: 11,
    customerId: 44,
    title: 'کیسه بزرگ',
    date: '2026-12-29',
    quantity: 19,
    unitPrice: 27000,
    totalPrice: 513000,
  },
  { id: 12, customerId: 9, title: 'دستی', date: '2026-12-30', quantity: 13, unitPrice: 30000, totalPrice: 390000 },
  {
    id: 13,
    customerId: 28,
    title: 'کیسه بزرگ',
    date: '2026-12-31',
    quantity: 20,
    unitPrice: 22000,
    totalPrice: 440000,
  },
  {
    id: 14,
    customerId: 16,
    title: 'کیسه کوچک',
    date: '2027-01-01',
    quantity: 17,
    unitPrice: 24000,
    totalPrice: 408000,
  },
  {
    id: 15,
    customerId: 50,
    title: 'کیسه بزرگ',
    date: '2027-01-02',
    quantity: 24,
    unitPrice: 21000,
    totalPrice: 504000,
  },
  { id: 16, customerId: 5, title: 'کارگری', date: '2027-01-03', quantity: 8, unitPrice: 65000, totalPrice: 520000 },
  {
    id: 17,
    customerId: 33,
    title: 'کیسه بزرگ',
    date: '2027-01-04',
    quantity: 11,
    unitPrice: 70000,
    totalPrice: 770000,
  },
  {
    id: 18,
    customerId: 24,
    title: 'کیسه کوچک',
    date: '2027-01-05',
    quantity: 15,
    unitPrice: 36000,
    totalPrice: 540000,
  },
  {
    id: 19,
    customerId: 11,
    title: 'کیسه بزرگ',
    date: '2027-01-06',
    quantity: 18,
    unitPrice: 29000,
    totalPrice: 522000,
  },
  {
    id: 20,
    customerId: 38,
    title: 'بابت جدا کن',
    date: '2027-01-07',
    quantity: 12,
    unitPrice: 45000,
    totalPrice: 540000,
  },
  { id: 21, customerId: 2, title: 'کیسه بزرگ', date: '2027-01-08', quantity: 21, unitPrice: 23000, totalPrice: 483000 },
  { id: 22, customerId: 47, title: 'کیسه کوچک', date: '2027-01-09', quantity: 9, unitPrice: 50000, totalPrice: 450000 },
  {
    id: 23,
    customerId: 14,
    title: 'کیسه بزرگ',
    date: '2027-01-10',
    quantity: 16,
    unitPrice: 31000,
    totalPrice: 496000,
  },
  { id: 24, customerId: 29, title: 'دستی', date: '2027-01-11', quantity: 20, unitPrice: 26000, totalPrice: 520000 },
  { id: 25, customerId: 40, title: 'کیسه بزرگ', date: '2027-01-12', quantity: 7, unitPrice: 60000, totalPrice: 420000 },
  { id: 26, customerId: 6, title: 'کارگری', date: '2027-01-13', quantity: 5, unitPrice: 120000, totalPrice: 600000 },
  { id: 27, customerId: 19, title: 'کیسه کوچک', date: '2027-01-14', quantity: 6, unitPrice: 90000, totalPrice: 540000 },
  {
    id: 28,
    customerId: 45,
    title: 'کیسه بزرگ',
    date: '2027-01-15',
    quantity: 10,
    unitPrice: 42000,
    totalPrice: 420000,
  },
  {
    id: 29,
    customerId: 23,
    title: 'بابت جدا کن',
    date: '2027-01-16',
    quantity: 8,
    unitPrice: 48000,
    totalPrice: 384000,
  },
  {
    id: 30,
    customerId: 32,
    title: 'کیسه بزرگ',
    date: '2027-01-17',
    quantity: 14,
    unitPrice: 27000,
    totalPrice: 378000,
  },
  {
    id: 31,
    customerId: 10,
    title: 'کیسه کوچک',
    date: '2027-01-18',
    quantity: 11,
    unitPrice: 33000,
    totalPrice: 363000,
  },
  {
    id: 32,
    customerId: 36,
    title: 'کیسه بزرگ',
    date: '2027-01-19',
    quantity: 25,
    unitPrice: 10000,
    totalPrice: 250000,
  },
  { id: 33, customerId: 1, title: 'دستی', date: '2027-01-20', quantity: 18, unitPrice: 22000, totalPrice: 396000 },
  {
    id: 34,
    customerId: 27,
    title: 'کیسه بزرگ',
    date: '2027-01-21',
    quantity: 12,
    unitPrice: 50000,
    totalPrice: 600000,
  },
  { id: 35, customerId: 15, title: 'کارگری', date: '2027-01-22', quantity: 20, unitPrice: 15000, totalPrice: 300000 },
  {
    id: 36,
    customerId: 43,
    title: 'کیسه کوچک',
    date: '2027-01-23',
    quantity: 17,
    unitPrice: 19000,
    totalPrice: 323000,
  },
];

const ExpensesContext = createContext(null);

export function ExpensesProvider({ children }) {
  const [expenses, setExpenses] = useState(initExpenses);
  console.log('expenses', expenses);
  function addExpense(expense) {
    setExpenses((prevExpenses) => {
      const nextId = Math.max(0, ...prevExpenses.map((c) => c.id)) + 1;

      return [...prevExpenses, { ...expense, id: nextId }];
    });
  }
  function updateExpense(id, expense) {
    setExpenses((expenses) => expenses.map((c) => (c.id !== id ? c : { ...c, ...expense })));
  }

  function deleteExpense(id) {
    setExpenses((expenses) => expenses.filter((expense) => expense.id !== id));
  }
  return (
    <ExpensesContext.Provider value={{ expenses, addExpense, updateExpense, deleteExpense }}>
      {children}
    </ExpensesContext.Provider>
  );
}

export function useExpenses() {
  const ctx = useContext(ExpensesContext);
  if (!ctx) throw new Error('ExpensesContext was used outside of ExpensesProvider');
  return ctx;
}
