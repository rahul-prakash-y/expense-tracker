import { create } from 'zustand';
import { Transaction } from '../types';

interface TransactionState {
    transactions: Transaction[];
    isLoading: boolean;
    error: string | null;
    fetchTransactions: () => Promise<void>;
    addTransaction: (transaction: Omit<Transaction, 'id'>) => Promise<void>;
    deleteTransaction: (id: string) => Promise<void>;
    editTransaction: (id: string, updatedTransaction: Omit<Transaction, 'id'>) => Promise<void>;
    getFilteredTransactions: (range: 'week' | 'month' | 'all', type: 'all' | 'income' | 'expense') => Transaction[];
    seedData: (data: Transaction[]) => void;
}

const API_URL = 'http://localhost:5000/api/transactions';

export const useTransactionStore = create<TransactionState>((set, get) => ({
    transactions: [],
    isLoading: false,
    error: null,

    fetchTransactions: async () => {
        set({ isLoading: true, error: null });
        try {
            const response = await fetch(API_URL);
            const data = await response.json();
            if (data.success) {
                set({ transactions: data.data, isLoading: false });
            } else {
                set({ error: 'Failed to fetch transactions', isLoading: false });
            }
        } catch (error) {
            set({ error: 'Server error', isLoading: false });
        }
    },

    addTransaction: async (transaction) => {
        set({ isLoading: true, error: null });
        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(transaction)
            });
            const data = await response.json();
            if (data.success) {
                set((state) => ({
                    transactions: [data.data, ...state.transactions],
                    isLoading: false
                }));
            } else {
                set({ error: data.error, isLoading: false });
            }
        } catch (error) {
            set({ error: 'Server error', isLoading: false });
        }
    },

    deleteTransaction: async (id) => {
        try {
            await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
            set((state) => ({
                transactions: state.transactions.filter((t) => t.id !== id),
            }));
        } catch (error) {
            set({ error: 'Failed to delete transaction' });
        }
    },

    editTransaction: async (id, updatedTransaction) => {
        try {
            const response = await fetch(`${API_URL}/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedTransaction)
            });
            const data = await response.json();
            if (data.success) {
                set((state) => ({
                    transactions: state.transactions.map((t) =>
                        t.id === id ? data.data : t
                    ),
                }));
            }
        } catch (error) {
            set({ error: 'Failed to update transaction' });
        }
    },

    getFilteredTransactions: (range, type) => {
        const { transactions } = get();
        const now = new Date();
        const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

        // Filter by date
        let filtered = transactions;
        if (range === 'week') {
            const oneWeekAgo = new Date(today);
            oneWeekAgo.setDate(today.getDate() - 7);
            filtered = filtered.filter(t => new Date(t.date) >= oneWeekAgo);
        } else if (range === 'month') {
            const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
            filtered = filtered.filter(t => new Date(t.date) >= firstDayOfMonth);
        }

        // Filter by type
        if (type !== 'all') {
            filtered = filtered.filter(t => t.type === type);
        }

        return filtered;
    },

    seedData: (data) => {
        set({ transactions: data });
    },
}));
