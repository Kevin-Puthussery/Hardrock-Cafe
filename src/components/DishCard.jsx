export default function DishCard({ dish, onAdd, onRemove, qty, onOptions }) {

  const hasAddons = dish.addonCat?.length > 0;
  const isAvailable = dish.dish_Availability !== false;

  return (
    <div className="flex justify-between items-start p-4 border-b">

      <div className="w-3/4">
        <p className="font-bold text-green-700">{dish.dish_name}</p>
        <p className="text-sm text-gray-600">SAR {dish.dish_price}</p>
        <p className="text-gray-500 text-sm">{dish.dish_description}</p>

        {/* Customization text */}
        {hasAddons && (
          <p className="text-blue-500 text-xs mt-1 font-medium">
            Customizations available
          </p>
        )}

        <div className="flex gap-3 items-center mt-3">

          

          {/* Qty controls */}
          <div className="flex gap-3 items-center">
            <button
              onClick={onRemove}
              disabled={!isAvailable || qty === 0}
              className={`rounded-full text-white px-2 ${
                !isAvailable ? "bg-gray-400" : "bg-green-600"
              }`}
            >
              -
            </button>

            <p className="font-semibold">{qty}</p>

            <button
              onClick={onAdd}
              disabled={!isAvailable}
              className={`rounded-full text-white px-2 ${
                !isAvailable ? "bg-gray-400" : "bg-green-600"
              }`}
            >
              +
            </button>
          </div>
        </div>

        {!isAvailable && (
          <p className="text-red-500 text-sm font-semibold mt-1">
            Not available
          </p>
        )}
      </div>

      <div className="w-1/4 flex flex-col items-center">
        <p className="text-sm text-gray-500 mb-1">
          {dish.dish_calories} calories
        </p>

        <img
          src={dish.dish_image}
          className="w-20 h-20 rounded-lg object-cover shadow"
        />
      </div>

    </div>
  );
}
