import { useState } from "react";

const TransactionList = ({ data, role, setShowForm, setEditData }) => {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = data.filter(
    (t) =>
      (filter === "all" || t.type === filter) &&
      t.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white dark:bg-gray-800 text-black dark:text-white p-5 rounded-2xl shadow">

      <h2 className="font-bold text-black dark:text-white">Transactions</h2>

      {/* Controls */}
      <div className="flex gap-3 flex-wrap">
        <select onChange={(e) => setFilter(e.target.value)} className="border p-2 rounded">
          <option value="all">All</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <input
          placeholder="Search..."
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded"
        />
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <p>No transactions found</p>
      ) : (
        filtered.map((t) => (
          <div key={t.id} className="flex justify-between border-b py-2">

            <div>
              <p className="font-medium">
  {t.category === "Rent"}
  {t.category === "Food"}
  {t.category === "Travel"}
  {t.category === "Accessories"}
  {t.category === "Insurance"}
  {t.category === "Bills"}
  {t.title}
</p>
              <p className="text-sm text-gray-500">
                {t.category} • {t.date}
              </p>
            </div>

            <div className="text-right">
              <p className={t.type === "income" ? "text-green-500" : "text-red-500"}>
                ₹{t.amount}
              </p>

              {/* Role-based */}
              {role === "admin" ? (
               <button
  onClick={() => {
    setEditData(t);
    setShowForm(true);
  }}
  className="text-blue-500 text-sm"
>
  Edit
</button>
              ) : (
                <span className="text-gray-400 text-sm">View Only</span>
              )}
            </div>

          </div>
        ))
      )}
    </div>
  );
};


export default TransactionList;