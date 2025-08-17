import React, { useState } from 'react';

function Shop() {
  const [items, setItems] = useState([]);
  const kfcMenu = [
    { name: "Zinger Burger", price: 5.49 },
    { name: "Bucket of 8 Hot Wings", price: 7.99 },
    { name: "Original Recipe Chicken (2 Pieces)", price: 4.99 },
    { name: "Popcorn Chicken (Regular)", price: 3.49 },
    { name: "Chicken Sandwich Combo", price: 6.99 },
    { name: "Famous Bowl", price: 5.79 }
  ];

  const HandleChecked = (item, isChecked) => {
    if (isChecked) {
      setItems([...items, item]);
    } else {
      setItems(items.filter(i => i.name !== item.name));
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold mb-4 text-red-600 text-center">KFC Menu</h1>
      
      <ul className="mb-6">
        {kfcMenu.map((item, index) => (
          <li 
            key={index} 
            className="flex items-center justify-between mb-2 p-2 border rounded hover:bg-red-50"
          >
            <div className="flex items-center gap-2">
              <input 
                type="checkbox" 
                onChange={(e) => HandleChecked(item, e.target.checked)}
                checked={items.some(i => i.name === item.name)}
                className="w-5 h-5 accent-red-500"
              />
              <span className="font-medium">{item.name}</span>
            </div>
            <span className="text-gray-700 font-semibold">${item.price.toFixed(2)}</span>
          </li>
        ))}
      </ul>

      <div className="mb-4">
        <h2 className="text-xl font-semibold mb-2">Your cart ({items.length})</h2>
        <ul className="mb-2">
          {items.map((item, index) => (
            <li key={index} className="flex justify-between border-b py-1">
              <span>{item.name}</span>
              <span>${item.price.toFixed(2)}</span>
            </li>
          ))}
        </ul>
        <h2 className="text-lg font-bold text-red-600">
          Total price: ${items.reduce((total, item) => total + item.price, 0).toFixed(2)}
        </h2>
      </div>
    </div>
  );
}

export default Shop;
