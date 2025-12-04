export default function CategoryTabs({ categories, active, setActive }) {
  return (
    <div className="flex overflow-x-auto gap-6 px-4 border-b py-3 bg-white sticky top-14 z-20">
      {Array.isArray(categories) && categories.map((cat, index) => (
        <button
          key={index}
          className={`whitespace-nowrap pb-2 ${
            active === index
              ? "border-b-2 border-red-500 text-red-600 font-semibold"
              : "text-gray-700"
          }`}
          onClick={() => setActive(index)}
        >
          {cat.menu_category}
        </button>
      ))}
    </div>
  );
}
