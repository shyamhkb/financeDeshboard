import { useState } from "react";
import { transactionsData } from "./data/data";
import SummaryCard from "./components/SummaryCard";
import TransactionList from "./components/TransactionList";
import { Charts } from "./components/Charts";
import Insights from "./components/Insights";
import RoleSwitcher from "./components/RoleSwitcher";
import { motion } from "framer-motion";

function App() {
  const [transactions, setTransactions] = useState(transactionsData);
  const [role, setRole] = useState("viewer");
  const [showForm, setShowForm] = useState(false);
  const [editData, setEditData] = useState(null);

  const addTransaction = (newTx) => {
    setTransactions([...transactions, { ...newTx, id: Date.now() }]);
  };

  const editTransaction = (updatedTx) => {
    setTransactions(
      transactions.map((t) => (t.id === updatedTx.id ? updatedTx : t))
    );
  };

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-black dark:text-white p-4 md:p-6 space-y-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-3">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Finance Dashboard
          </h1>

          <div className="flex gap-3">
            <RoleSwitcher role={role} setRole={setRole} />

            <button
              onClick={() => {
                document.documentElement.classList.toggle("dark");
              }}
              className="px-4 py-2 rounded-xl bg-gray-200 dark:bg-gray-700 text-sm shadow"
            >
              Dark Mode
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.2 },
            },
          }}
        >
          <motion.div whileHover={{ scale: 1.07 }}>
            <SummaryCard title="Income" amount={income} color="text-green-500" />
          </motion.div>

          <motion.div whileHover={{ scale: 1.07 }}>
            <SummaryCard title="Expenses" amount={expense} color="text-red-500" />
          </motion.div>

          <motion.div whileHover={{ scale: 1.07 }}>
            <SummaryCard
              title="Balance"
              amount={income - expense}
              color="text-blue-500"
            />
          </motion.div>
        </motion.div>

        {/* Add / Edit Form */}
        {showForm && (
          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
            <input id="title" placeholder="Title" className="border p-2 m-1" />
            <input id="amount" placeholder="Amount" className="border p-2 m-1" />

            <select id="type" className="border p-2 m-1">
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>

            <button
              onClick={() => {
                const newTx = {
                  title: document.getElementById("title").value,
                  amount: Number(document.getElementById("amount").value),
                  type: document.getElementById("type").value,
                  category: "General",
                  date: new Date().toLocaleDateString(),
                };

                if (editData) {
                  editTransaction({ ...newTx, id: editData.id });
                  setEditData(null);
                } else {
                  addTransaction(newTx);
                }

                setShowForm(false);
              }}
              className="bg-green-500 text-white px-3 py-1 rounded"
            >
              Save
            </button>
          </div>
        )}

        {/* Empty State */}
        {transactions.length === 0 ? (
          <div className="bg-white/70 dark:bg-gray-800/70 p-10 rounded-2xl shadow text-center">
            No data available
          </div>
        ) : (
          <>
            {/* Charts */}
            <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
              <Charts transactions={transactions} />
            </div>

            {/* Insights */}
            <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
              <Insights
                transactions={transactions}
                role={role}
                setShowForm={setShowForm}
              />
            </div>

            {/* Transaction List (ONLY ONE) */}
            <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow">
              <TransactionList
                data={transactions}
                role={role}
                setShowForm={setShowForm}
                setEditData={setEditData}
              />
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;