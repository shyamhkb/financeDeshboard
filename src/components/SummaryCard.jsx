const SummaryCard = ({ title, amount, color }) => {
  return (
   <div className="backdrop-blur-xl bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-5 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 text-black dark:text-white">
  <h3 className="text-gray-500 dark:text-gray-300 text-sm">{title}</h3>
  <p className={`text-2xl font-bold mt-1 ${color}`}>₹{amount}</p>
</div>
  );
};

export default SummaryCard;