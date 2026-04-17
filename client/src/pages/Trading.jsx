import React, { useEffect, useState } from 'react'
import { placeOrder } from '../api/api';
import { useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import { getEventById } from '../api/api';

const Trading = () => {
  const [selectedSide, setSelectedSide] = useState('YES')
  const [qty, setQty] = useState(10)
  const [orderPlaced, setOrderPlaced] = useState(false)
  const [eventId, setEventId] = useState('')
  const [event, setEvent] = useState(null);  // Add this state

  const navigate = useNavigate();


  const { id } = useParams();

  const prices = { YES: event?.yesPrice , NO: event?.noPrice  }
  const price = prices[selectedSide]
  const total = qty * price
  const maxProfit = qty * 10 - total
  

  const handleQty = (delta) => setQty(q => Math.max(1, q + delta))

  

 useEffect(() => {
  const fetchEvent = async () => {
    if (id) {
      try {
        const response = await getEventById(id);
        console.log('API Response:', response);
       
        setEvent(response); // Store the entire event data in state
        setEventId(eventData._id || eventData.id);
      } catch (error) {
        console.error('Error fetching event:', error);
      }
    }
  };
  fetchEvent();
}, [id]);



  useEffect(() => {
    setOrderPlaced(false);
  }, [selectedSide, qty]);

 const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    if (!event || !event._id) {
      alert('Event data not loaded');
      return;
    }

    const orderData = {
      eventId: event._id,
      side: 'BUY' , 
      outcome: selectedSide, 
      quantity: qty,
      price: price
    };

    await placeOrder(orderData);
    
    setOrderPlaced(true);
    setTimeout(() => {
      navigate('/portfolio');
    }, 1500);

  } catch (error) {
    console.error('Error placing order:', error);
    alert(error.response?.data?.message || "Trade failed");
  }
};

 
console.log('eventId state:', eventId);

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '2rem', minHeight: '100vh', backgroundColor: '#f9fafb' }}>
      <div style={{ backgroundColor: '#fff', border: '1px solid #e5e7eb', borderRadius: '1rem', padding: '1.5rem', width: '100%', maxWidth: '360px', boxSizing: 'border-box' }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#f97316', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: '#fff', fontSize: '12px', fontWeight: 'bold' }}>₿</span>
            </div>
            <div>
              <p style={{ margin: 0, fontSize: '14px', fontWeight: '600', color: '#111827' }}>{event?.title}</p>
              <p style={{ margin: 0, fontSize: '11px', color: '#6b7280' }}>{eventId}</p>
              <p style={{ margin: 0, fontSize: '11px', color: '#9ca3af' }}>Prediction Market</p>
            </div>
          </div>
          <span style={{ fontSize: '11px', padding: '3px 8px', borderRadius: '999px', backgroundColor: '#dcfce7', color: '#15803d', fontWeight: '500' }}>Live</span>
        </div>

        {/* YES / NO Buttons */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginBottom: '1.25rem' }}>
          <button
            type="button"
            onClick={() => setSelectedSide('YES')}
            style={{
              padding: '12px', borderRadius: '12px', textAlign: 'left', cursor: 'pointer', transition: 'all 0.15s',
              border: selectedSide === 'YES' ? '2px solid #22c55e' : '1px solid #e5e7eb',
              backgroundColor: selectedSide === 'YES' ? '#f0fdf4' : '#f9fafb',
            }}
          >
            <div style={{ fontSize: '11px', fontWeight: '600', marginBottom: '4px', color: selectedSide === 'YES' ? '#15803d' : '#9ca3af' }}>BUY YES</div>
            <div style={{ fontSize: '22px', fontWeight: '700', color: selectedSide === 'YES' ? '#166534' : '#374151' }}>{event?.yesPrice}</div>
          </button>

          <button
            type="button"
            onClick={() => setSelectedSide('NO')}
            style={{
              padding: '12px', borderRadius: '12px', textAlign: 'left', cursor: 'pointer', transition: 'all 0.15s',
              border: selectedSide === 'NO' ? '2px solid #ef4444' : '1px solid #e5e7eb',
              backgroundColor: selectedSide === 'NO' ? '#fff1f2' : '#f9fafb',
            }}
          >
            <div style={{ fontSize: '11px', fontWeight: '600', marginBottom: '4px', color: selectedSide === 'NO' ? '#b91c1c' : '#9ca3af' }}>BUY NO</div>
            <div style={{ fontSize: '22px', fontWeight: '700', color: selectedSide === 'NO' ? '#991b1b' : '#374151' }}>{event?.noPrice}</div>
          </button>
        </div>

        {/* Quantity */}
        <div style={{ marginBottom: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
            <label style={{ fontSize: '12px', color: '#9ca3af' }}>Quantity</label>
            <span style={{ fontSize: '12px', fontWeight: '600', color: '#374151' }}>Total: ₹{total}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button
              type="button"
              onClick={() => handleQty(-1)}
              style={{ width: '32px', height: '32px', borderRadius: '8px', border: '1px solid #e5e7eb', backgroundColor: '#f9fafb', fontSize: '18px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#374151' }}
            >−</button>
            <input
              type="number"
              value={qty}
              min={1}
              onChange={e => setQty(Math.max(1, parseInt(e.target.value) || 1))}
              style={{ flex: 1, height: '32px', textAlign: 'center', border: '1px solid #e5e7eb', borderRadius: '8px', fontSize: '14px', fontWeight: '600', color: '#111827', backgroundColor: '#fff', outline: 'none' }}
            />
            <button
              type="button"
              onClick={() => handleQty(1)}
              style={{ width: '32px', height: '32px', borderRadius: '8px', border: '1px solid #e5e7eb', backgroundColor: '#f9fafb', fontSize: '18px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#374151' }}
            >+</button>
          </div>
        </div>

        {/* Max Profit */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#f9fafb', borderRadius: '10px', padding: '8px 12px', marginBottom: '1rem' }}>
          <span style={{ fontSize: '12px', color: '#9ca3af' }}>Max profit</span>
          <span style={{ fontSize: '12px', fontWeight: '600', color: '#16a34a' }}>₹{maxProfit}</span>
        </div>

        {/* Place Order */}
        <button
          type="submit"
          style={{
            width: '100%', padding: '12px', borderRadius: '10px', border: 'none', color: '#fff',
            fontSize: '14px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.15s',
            backgroundColor: orderPlaced ? '#4ade80' : selectedSide === 'YES' ? '#16a34a' : '#dc2626',
          }}
        >
          {orderPlaced ? 'Order Placed!' : `Place Order — Buy ${selectedSide}`}
        </button>

        {orderPlaced && (
          <p style={{ textAlign: 'center', fontSize: '12px', color: '#16a34a', fontWeight: '500', marginTop: '10px', marginBottom: 0 }}>
            Order placed successfully!
          </p>
        )}
      </div>
    </form>
  )
}

export default Trading