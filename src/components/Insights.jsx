const Insights = ({ transactions, role, setShowForm }) => {

  let income = 0;
  let expense = 0;

  transactions.forEach((t) => {
    if (t.type === "income") income += t.amount;
    else expense += t.amount;
  });

  const thisMonth = income - expense;
  const lastMonth = thisMonth - 2000;
  const diff = thisMonth - lastMonth;

  const categoryTotals = {};
  transactions.forEach((t) => {
    if (t.type === "expense") {
      categoryTotals[t.category] =
        (categoryTotals[t.category] || 0) + t.amount;
    }
  });

  const highest = Object.keys(categoryTotals).reduce((a, b) =>
    categoryTotals[a] > categoryTotals[b] ? a : b,
    ""
  );

  return (
    <div className="bg-white dark:bg-gray-800 text-black dark:text-white p-5 rounded-2xl shadow space-y-3">

       <h2 className="font-bold text-black dark:text-white">Insights</h2>

      <p>
        Monthly Change:{" "}
        <span className={diff >= 0 ? "text-green-500" : "text-red-500"}>
          ₹{diff}
        </span>
      </p>

      <p>
         Highest Spending:{" "}
        <span className="font-semibold">{highest}</span>
      </p>

      <p className="text-gray-600 dark:text-gray-300">
        {expense > income
          ? "You are spending more than you earn."
          : "Your finances are in good condition."}
      </p>

      {/* Admin Actions */}
      {role === "admin" && (
        <div className="flex gap-2 mt-2">
        </div>
      )}

    </div>
  );
};

export default Insights;