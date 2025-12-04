import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import CategoryTabs from "../components/CategoryTabs";
import DishCard from "../components/DishCard";

const API_URL = "https://zartek-task.vercel.app/api/resto-cafe";

export default function Home() {
  const [menu, setMenu] = useState([]);
  const [activeTab, setActiveTab] = useState(0);
  const [cart, setCart] = useState({});

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(result => {
        const menuList = result?.data?.[0]?.table_menu_list || [];
        setMenu(menuList);
      })
      .catch(err => console.error("API Error:", err));
  }, []);

  const increaseQty = (id) => {
    setCart(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const decreaseQty = (id) => {
    setCart(prev => ({ ...prev, [id]: Math.max((prev[id] || 0) - 1, 0) }));
  };

  const totalCartCount = Object.values(cart).reduce((a, b) => a + b, 0);

  return (
    <div className="pb-10">
      {/* Navbar */}
      <Navbar cartCount={totalCartCount} />

      {/* Categories Tabs */}
      {menu.length > 0 && (
        <CategoryTabs
          categories={menu}
          active={activeTab}
          setActive={setActiveTab}
        />
      )}

      {/* Dish Listing */}
      <div className="p-2">
        {menu.length > 0 &&
          menu[activeTab]?.category_dishes?.map((dish) => (
            <DishCard
              key={dish.dish_id}
              dish={dish}
              qty={cart[dish.dish_id] || 0}
              onAdd={() => increaseQty(dish.dish_id)}
              onRemove={() => decreaseQty(dish.dish_id)}
            />
          ))}
      </div>
    </div>
  );
}
