const stats = [
  { label: "Domain registered", value: 100 },
  { label: "Completed projects", value: 50 },
  { label: "Design made", value: 100 },
  { label: "Software develop", value: 500 },
];

const Timer = () => (
  <div className="py-18 lg:mx-35 text-center">
    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
      {stats.map((item, idx) => (
        <div key={idx}>
          <p className="uppercase text-gray-500 text-sm font-medium">
            {item.label}
          </p>
          <h1 className="text-[#002c8b] font-extrabold text-7xl">
            {item.value}
          </h1>
        </div>
      ))}
    </div>
  </div>
);
export default Timer