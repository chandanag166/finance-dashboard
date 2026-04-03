const SummaryCards = () => {
  const data = [
    {
      title: "Total Balance",
      amount: "$12,450",
      color: "bg-green-500",
    },
    {
      title: "Income",
      amount: "$8,200",
      color: "bg-blue-500",
    },
    {
      title: "Expenses",
      amount: "$3,750",
      color: "bg-red-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      {data.map((item, index) => (
        <div
          key={index}
          className="bg-white p-5 rounded-xl shadow flex items-center justify-between"
        >
          <div>
            <p className="text-gray-500 text-sm">{item.title}</p>
            <h2 className="text-xl font-bold">{item.amount}</h2>
          </div>

          <div className={`w-10 h-10 rounded-full ${item.color}`}></div>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;