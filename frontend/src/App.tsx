import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout/Layout";
import { Dashboard } from "./pages/Dashboard";
import { Transactions } from "./pages/Transactions";
import { Analytics } from "./pages/Analytics";
import { useTransactionStore } from "./store/useTransactionStore";
import { MOCK_TRANSACTIONS } from "./utils/mockData";
import { useEffect } from "react";

function App() {
  const { transactions, seedData } = useTransactionStore();

  useEffect(() => {
    if (transactions.length === 0) {
      seedData(MOCK_TRANSACTIONS);
    }
  }, [transactions.length, seedData]);

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/analytics" element={<Analytics />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
