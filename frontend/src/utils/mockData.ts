import { Transaction } from "../types";
import { subDays, subMonths, format } from "date-fns";

const generateId = () => crypto.randomUUID();
const today = new Date();

export const MOCK_TRANSACTIONS: Transaction[] = [
    // Income
    {
        id: generateId(),
        type: "income",
        amount: 55000,
        category: "Salary",
        date: format(subDays(today, 2), "yyyy-MM-dd"), // Received recently
        description: "Monthly Salary (Oct)",
    },
    {
        id: generateId(),
        type: "income",
        amount: 1500,
        category: "Investment",
        date: format(subDays(today, 15), "yyyy-MM-dd"),
        description: "Stock Dividend",
    },
    {
        id: generateId(),
        type: "income",
        amount: 4200,
        category: "Other",
        date: format(subDays(today, 5), "yyyy-MM-dd"),
        description: "Freelance Project",
    },

    // Expenses - Recent
    {
        id: generateId(),
        type: "expense",
        amount: 2500,
        category: "Food",
        date: format(today, "yyyy-MM-dd"),
        description: "Grocery Shopping",
    },
    {
        id: generateId(),
        type: "expense",
        amount: 450,
        category: "Food",
        date: format(subDays(today, 1), "yyyy-MM-dd"),
        description: "Coffee & Snacks",
    },
    {
        id: generateId(),
        type: "expense",
        amount: 1200,
        category: "Transportation",
        date: format(subDays(today, 3), "yyyy-MM-dd"),
        description: "Uber Ride",
    },
    {
        id: generateId(),
        type: "expense",
        amount: 18000,
        category: "Rent",
        date: format(subDays(today, 25), "yyyy-MM-dd"), // Last month Rent
        description: "Apartment Rent",
    },
    {
        id: generateId(),
        type: "expense",
        amount: 2500,
        category: "Utilities",
        date: format(subDays(today, 20), "yyyy-MM-dd"),
        description: "Electricity Bill",
    },
    {
        id: generateId(),
        type: "expense",
        amount: 1500,
        category: "Utilities",
        date: format(subDays(today, 22), "yyyy-MM-dd"),
        description: "Internet Bill",
    },
    {
        id: generateId(),
        type: "expense",
        amount: 3500,
        category: "Entertainment",
        date: format(subDays(today, 10), "yyyy-MM-dd"),
        description: "Movie & Dinner",
    },
    {
        id: generateId(),
        type: "expense",
        amount: 8000,
        category: "Shopping",
        date: format(subDays(today, 7), "yyyy-MM-dd"),
        description: "New Headphones",
    },

    // Expenses - Last Month (for charts)
    {
        id: generateId(),
        type: "expense",
        amount: 2000,
        category: "Food",
        date: format(subMonths(today, 1), "yyyy-MM-dd"),
        description: "Restaurant Dinner",
    },
    {
        id: generateId(),
        type: "expense",
        amount: 5000,
        category: "Shopping",
        date: format(subMonths(today, 1), "yyyy-MM-dd"),
        description: "Clothes",
    },
    {
        id: generateId(),
        type: "income",
        amount: 55000,
        category: "Salary",
        date: format(subMonths(today, 1), "yyyy-MM-dd"),
        description: "Monthly Salary (Sept)",
    },

    // Expenses - 2 Months Ago
    {
        id: generateId(),
        type: "expense",
        amount: 1500,
        category: "Healthcare",
        date: format(subMonths(today, 2), "yyyy-MM-dd"),
        description: "Pharmacy",
    },
    {
        id: generateId(),
        type: "income",
        amount: 55000,
        category: "Salary",
        date: format(subMonths(today, 2), "yyyy-MM-dd"),
        description: "Monthly Salary (Aug)",
    },
];
