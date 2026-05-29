const colors = [
  "#9CB4C8",
  "#6B6B6B",
  "#374151",
  "#A8C0BE",
  "#D4D4D4",
  "#D9B3B3",
  "#DCC9A3",
];
export default function FilterByColor() {
  return (
    <div className="w-[300px] bg-[#f3f3f3] p-6">
      <h2 className="text-[28px] font-semibold text-black mb-6">
        Filter By Color
      </h2>
      <div className="flex flex-wrap gap-4">
        {colors.map((color, index) => (
          <button
            key={index}
            className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center"
          >
            <span
              className="w-8 h-8 rounded-full"
              style={{ backgroundColor: color }}
            ></span>
          </button>
        ))}
      </div>
      <div className="border-b border-gray-300 mt-8"></div>
    </div>
  );
}
