import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { authDataContext } from '../context/AuthContext';

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { serverUrl } = useContext(authDataContext);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await axios.get(serverUrl + '/api/orders/myorders', { withCredentials: true });
        setOrders(response.data);
      } catch (err) {
        console.error('Error fetching orders:', err);
        setError('Failed to fetch orders.');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [serverUrl]);

  if (loading) {
    return <div className="container mx-auto px-4 py-8 pt-[70px]">Loading orders...</div>;
  }

  if (error) {
    return <div className="container mx-auto px-4 py-8 pt-[70px] text-red-500">{error}</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8 pt-[70px]">
      <h1 className="text-3xl font-bold mb-8">My Orders</h1>
      {orders.length === 0 ? (
        <p>You haven't placed any orders yet.</p>
      ) : (
        <div className="space-y-8">
          {orders.map(order => (
            <div key={order._id} className="border rounded-lg p-6 shadow-lg">
              <h2 className="text-xl font-semibold mb-4">Order ID: {order._id}</h2>
              <p className="text-gray-600">Total Amount: ₹{order.totalAmount.toFixed(2)}</p>
              <p className="text-gray-600">Status: {order.status}</p>
              <p className="text-gray-600">Date: {new Date(order.createdAt).toLocaleDateString()}</p>
              <div className="mt-4">
                <h3 className="text-lg font-medium mb-2">Items:</h3>
                <div className="space-y-4">
                  {order.items.map(item => (
                    <div key={item._id} className="flex items-center space-x-4">
                      <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                      <div>
                        <p className="font-semibold">{item.name}</p>
                        <p className="text-gray-600">Quantity: {item.quantity}</p>
                        <p className="text-gray-600">Price: ₹{item.price.toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Orders;
