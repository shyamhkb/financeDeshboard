import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

export const Charts = ({ transactions }) => {
  const trendData = [
    { month: "Jan", balance: 20000 },
    { month: "Feb", balance: 25000 },
    { month: "Mar", balance: 22000 },
    { month: "Apr", balance: 30000 },
  ];

  const categoryData = {};
  transactions.forEach((t) => {
    if (t.type === "expense") {
      categoryData[t.category] =
        (categoryData[t.category] || 0) + t.amount;
    }
  });

  const pieData = Object.keys(categoryData).map((key) => ({
    name: key,
    value: categoryData[key],
  }));

  return (
    <div className="grid md:grid-cols-2 gap-4">

      {/* Line Chart */}
      <div className="bg-white dark:bg-gray-800 text-black dark:text-white p-4 rounded-2xl shadow">
        <h2 className="font-bold text-black dark:text-white">Balance Trend</h2>
        <LineChart width={400} height={250} data={trendData}>
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip />
          <Line dataKey="balance" stroke="#6366f1" />
        </LineChart>
      </div>

      {/* Pie Chart */}
      <div className="bg-white dark:bg-gray-800 text-black dark:text-white p-4 rounded-2xl shadow">
        <h2 className="font-bold text-black dark:text-white">Spending Breakdown</h2>
        <PieChart width={400} height={250}>
          <Pie data={pieData} dataKey="value">
            {pieData.map((_, i) => (
              <Cell key={i} fill={["#6366f1", "#22c55e", "#f59e0b"][i % 3]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </div>

    </div>
  );
};