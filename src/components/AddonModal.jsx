import React from "react";


export default function AddonModal({ dish, onClose }) {
  
  if (!dish) return null;

  return (
    <div className="addon-overlay" onClick={onClose}>
      <div
        className="addon-modal"
        onClick={(e) => e.stopPropagation()} // Prevent close from inside click
      >
        <h2 className="addon-title">
          Customizations - {dish.dish_name}
        </h2>

        {dish.addoncat?.map((category, i) => (
          <div key={i} className="addon-category">
            <h3 className="addon-cat-name">{category.addcat_name}</h3>

            {category.addons?.map((item) => (
              <div key={item.id} className="addon-item">
                <p className="addon-item-name">{item.addon_name}</p>
                <p className="addon-item-price">SAR {item.addon_price}</p>
              </div>
            ))}
          </div>
        ))}

        <button className="addon-close-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
