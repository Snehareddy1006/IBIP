import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import jsPDF from 'jspdf';
import './Orders.css';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/orders');
        setOrders(res.data);
      } catch (err) {
        console.error('Failed to fetch orders:', err);
      }
    };

    fetchOrders();
  }, []);

  const downloadReceipt = (order) => {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a5', // 148mm x 210mm
    });

    const marginLeft = 15;
    let y = 20;

    // Header
    doc.setFont('times', 'bold');
    doc.setFontSize(18);
    doc.setTextColor(33, 37, 41);
    doc.text('🏠 Home Accessories Store', marginLeft, y);

    y += 4;
    doc.setDrawColor(200);
    doc.line(marginLeft, y, 135, y);
    y += 10;

    // Order Info
    doc.setFont('times', 'normal');
    doc.setFontSize(12);
    doc.setTextColor(55, 55, 55);
    doc.text(`Order ID: ${order._id}`, marginLeft, y);
    y += 8;
    doc.text(`Date: ${new Date(order.createdAt).toLocaleString()}`, marginLeft, y);
    y += 12;

    // Items Header
    doc.setFont('times', 'bold');
    doc.setTextColor(0);
    doc.text('Order Summary:', marginLeft, y);
    y += 8;

    // Items List
    doc.setFont('courier', 'normal');
    doc.setFontSize(11);
    order.items.forEach((item) => {
      doc.text(`${item.name} x${item.quantity}`, marginLeft, y);
      doc.text(`₹${(item.price * item.quantity).toFixed(2)}`, 135, y, { align: 'right' });
      y += 6;
    });

    // Divider
    y += 2;
    doc.line(marginLeft, y, 135, y);
    y += 10;

    // Total
    doc.setFont('times', 'bold');
    doc.setFontSize(13);
    doc.setTextColor(0, 0, 0);
    doc.text(`Total: ₹${order.grandTotal.toFixed(2)}`, marginLeft, y);
    y += 20;

    // Footer
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(10);
    doc.setTextColor(80, 80, 80);
    doc.text('Thank you for your purchase!', marginLeft, y);
    y += 6;
    doc.text('We hope to see you again soon!', marginLeft, y);

    // Save the PDF
    doc.save(`Receipt_${order._id}.pdf`);
  };

  return (
    <div className="orders-container">
      <h2 className="orders-title">Your Orders</h2>

      <button className="back-products-btn" onClick={() => navigate('/products')}>
        ← Back to Products
      </button>

      {orders.length === 0 ? (
        <p className="empty-message">No orders placed yet.</p>
      ) : (
        <div className="orders-grid">
          {orders.map((order) => (
            <div key={order._id} className="order-card">
              <h4>Order ID: {order._id}</h4>
              <p><strong>Date:</strong> {new Date(order.createdAt).toLocaleString()}</p>
              <p><strong>Total:</strong> ₹{order.grandTotal.toFixed(2)}</p>

              <ul className="order-items">
                {order.items.map((item) => (
                  <li key={item._id}>
                    {item.name} x {item.quantity} — ₹{item.price * item.quantity}
                  </li>
                ))}
              </ul>

              <button className="btn-download" onClick={() => downloadReceipt(order)}>
                📥 Download Receipt
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
