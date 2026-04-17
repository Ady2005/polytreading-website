import React from 'react'
import { useState } from 'react';
import { getMyOrders } from '../api/api';
import { useEffect } from 'react';

const Orders = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
  const fetchOrders = async () => {
    try {
      const res = await getMyOrders();

      setOrders(res || []);

      console.log('Fetched Orders:', res);
    } catch (error) {
      console.error('Error fetching orders:', error);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  fetchOrders();
}, []);
    if (loading) return <h3>Loading Orders...</h3>;

    return (
        <div style={{ padding: '2rem' }}>
            <h2>My Orders 💰</h2>


            <div>
                <h3>Active Orders</h3>
                {orders.length === 0 ? (
                    <p>No orders yet</p>
                ) : (
                    <table style={{ width: '100%', borderCollapse: 'collapse' ,marginTop:'20px'}}>
                        <thead>
                            <tr style={{ background: '#f4f4f4' }}>
                                <th>Event ID</th>
                                <th>Type</th>
                                <th>Price</th>
                                <th>Quantity</th>
                                <th>Remaining</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
            {orders && Array.isArray(orders) && orders.map((order, index) => (
                                <tr key={order._id} style={{ borderBottom: '1px solid #ddd' }}>
                                    <td>{order.eventId.slice(0,6)}</td>
                                    <td>{order.side} {order.outcome}</td>
                                    <td>₹{order.price}</td>
                                    <td>{order.quantity}</td>
                                    <td>{order.remainingQuantity}</td>
                                    <td>{order.status}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
              
                )}
             
            </div>
        </div>
    );
}

export default Orders