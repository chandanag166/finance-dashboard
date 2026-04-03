const Insights = () => {
  const insights = [
    {
      title: "Highest Spending Category",
      value: "Rent",
    },
    {
      title: "Monthly Comparison",
      value: "Expenses increased by 12%",
    },
    {
      title: "Tip",
      value: "Reduce food expenses to save more",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
      {insights.map((item, index) => (
        <div
          key={index}
          className="bg-white p-5 rounded-xl shadow"
        >
          <h3 className="text-sm text-gray-500">{item.title}</h3>
          <p className="text-lg font-semibold mt-2">{item.value}</p>
        </div>
      ))}
    </div>
  );
};

export default Insights;