import React, { useState, useEffect } from "react";

export default function Cart() {
  // Preset product catalog with 10 items
  const products = [
    { id: 1, name: "Phone", price: 699 },
    { id: 2, name: "Laptop", price: 1299 },
    { id: 3, name: "Tablet", price: 499 },
    { id: 4, name: "Smart Watch", price: 199 },
    { id: 5, name: "Headphones", price: 149 },
    { id: 6, name: "Camera", price: 999 },
    { id: 7, name: "Gaming Console", price: 399 },
    { id: 8, name: "Bluetooth Speaker", price: 89 },
    { id: 9, name: "External Hard Drive", price: 119 },
    { id: 10, name: "Wireless Mouse", price: 49 },
  ];

  const [cart, setCart] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editQty, setEditQty] = useState("");

  // Load cart from localStorage on mount
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(data);
  }, []);

  // Persist cart on change
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Add product to cart or increment qty if exists
  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id ? { ...item, qty: String(Number(item.qty) + 1) } : item
      ));
    } else {
      setCart([...cart, { ...product, qty: "1" }]);
    }
  };

  // Start editing qty
  const startEdit = (item) => {
    setEditId(item.id);
    setEditQty(item.qty);
  };

  // Save edited qty
  const saveEdit = (id) => {
    if (editQty === "" || Number(editQty) <= 0) return;
    setCart(cart.map(item => (item.id === id ? { ...item, qty: editQty } : item)));
    setEditId(null);
    setEditQty("");
  };

  // Delete item from cart
  const deleteItem = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  return (
    <div className="max-w-6xl mx-auto mt-10 p-6">
      {/* Product Catalog */}
      <h2 className="text-3xl font-bold mb-6 text-center">Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6 mb-10">
        {products.map(product => (
          <div key={product.id} className="border rounded-lg shadow-lg p-5 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-semibold">{product.name}</h3>
              <p className="mt-2 text-gray-600 text-sm">Price: ${product.price}</p>
            </div>
            <button
              onClick={() => addToCart(product)}
              className="mt-4 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      {/* Cart Section */}
      <h2 className="text-3xl font-bold mb-6 text-center">Your Cart</h2>
      {cart.length === 0 ? (
        <p className="text-center text-gray-600">Your cart is empty. Add some products!</p>
      ) : (
        <div className="space-y-4">
          {cart.map(item => (
            <div key={item.id} className="flex justify-between items-center bg-gray-100 p-4 rounded shadow">
              <div>
                <h4 className="font-semibold text-lg">{item.name}</h4>
                <p className="text-gray-600">Price: ${item.price}</p>
              </div>
              <div className="flex items-center space-x-4">
                {editId === item.id ? (
                  <>
                    <input
                      type="number"
                      min="1"
                      className="w-20 p-1 border rounded"
                      value={editQty}
                      onChange={(e) => setEditQty(e.target.value)}
                    />
                    <button
                      onClick={() => saveEdit(item.id)}
                      className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditId(null)}
                      className="bg-gray-400 text-white px-3 py-1 rounded hover:bg-gray-600"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <p className="text-lg">Qty: {item.qty}</p>
                    <button
                      onClick={() => startEdit(item)}
                      className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                    >
                      Edit
                    </button>
                  </>
                )}
                <button
                  onClick={() => deleteItem(item.id)}
                  className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
