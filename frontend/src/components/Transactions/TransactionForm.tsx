import React, { useState } from "react";
import { useTransactionStore } from "../../store/useTransactionStore";
import { useToastStore } from "../../store/useToastStore";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import { Button } from "../ui/Button";
import { DatePicker } from "../ui/DatePicker";
import { Transaction } from "../../types";

interface TransactionFormProps {
  onSuccess: () => void;
  initialData?: Transaction;
}

const CATEGORIES = [
  { label: "Food", value: "Food" },
  { label: "Rent", value: "Rent" },
  { label: "Salary", value: "Salary" },
  { label: "Transportation", value: "Transportation" },
  { label: "Entertainment", value: "Entertainment" },
  { label: "Utilities", value: "Utilities" },
  { label: "Healthcare", value: "Healthcare" },
  { label: "Shopping", value: "Shopping" },
  { label: "Other", value: "Other" },
];

const TYPES = [
  { label: "Expense", value: "expense" },
  { label: "Income", value: "income" },
];

export function TransactionForm({
  onSuccess,
  initialData,
}: TransactionFormProps) {
  const { addTransaction, editTransaction } = useTransactionStore();
  const { addToast } = useToastStore();
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    description: initialData?.description || "",
    amount: initialData?.amount?.toString() || "",
    type: initialData?.type || "expense",
    category: initialData?.category || "Food",
    date: initialData?.date || new Date().toISOString().split("T")[0],
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const transactionData = {
        description: formData.description,
        amount: parseFloat(formData.amount),
        type: formData.type as "income" | "expense",
        category: formData.category,
        date: formData.date,
      };

      if (initialData) {
        editTransaction(initialData.id, transactionData);
        addToast("success", "Transaction updated successfully");
      } else {
        await addTransaction(transactionData);
        addToast("success", "Transaction added successfully");
      }

      onSuccess();
    } catch (error) {
      addToast("error", "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <Select
          label="Type"
          options={TYPES}
          value={formData.type}
          onChange={(value) => setFormData({ ...formData, type: value as any })}
        />
        <DatePicker
          label="Date"
          value={formData.date}
          onChange={(date) => setFormData({ ...formData, date })}
          required
        />
      </div>

      <Input
        label="Description"
        placeholder="e.g. Grocery shopping"
        value={formData.description}
        onChange={(e) =>
          setFormData({ ...formData, description: e.target.value })
        }
        required
      />

      <div className="grid grid-cols-2 gap-4">
        <Select
          label="Category"
          options={CATEGORIES}
          value={formData.category}
          onChange={(value) => setFormData({ ...formData, category: value })}
        />
        <Input
          label="Amount"
          type="number"
          step="0.01"
          placeholder="0.00"
          value={formData.amount}
          onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
          required
          min="0"
        />
      </div>

      <div className="pt-4 flex justify-end gap-3">
        <Button type="submit" isLoading={isLoading} className="w-full">
          {initialData ? "Update Transaction" : "Add Transaction"}
        </Button>
      </div>
    </form>
  );
}
