import React, { useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import './BuyNow.css';
import jsPDF from 'jspdf';

const BuyNow = () => {
  const { id } = useParams();
  const product = JSON.parse(localStorage.getItem('allProducts') || '[]').find(p => p._id === id);
  const formRef = useRef(null);
  const [formValid, setFormValid] = useState(false);

  if (!product) {
    return <p>Product not found.</p>;
  }

  const handleCheckout = (e) => {
    e.preventDefault();
    const form = formRef.current;
    if (form.checkValidity()) {
      setFormValid(true);
      alert('✔️ All fields validated successfully. You can now place your order.');
    } else {
      setFormValid(false);
      form.reportValidity();
    }
  };

  const handleDownload = () => {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: [80, 120] // small receipt size: 80mm width x 120mm height
    });

    doc.setFontSize(12);
    doc.text('🧾 Order Receipt', 10, 10);
    doc.setFontSize(10);
    doc.text(`Product: ${product.name}`, 10, 25);
    doc.text(`Price: ₹${product.price}`, 10, 35);
    doc.text(`Order ID: ${product._id}`, 10, 45);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 10, 55);
    doc.text(`Time: ${new Date().toLocaleTimeString()}`, 10, 63);
    doc.text('------------------------------', 10, 75);
    doc.text('Thank you for your purchase!', 10, 85);

    doc.save(`OrderReceipt_${product._id}.pdf`);
  };

  return (
    <div className="checkout-container">
      <form className="form-section" ref={formRef}>
        <h2>Checkout form</h2>
        <h4>Billing address</h4>

        <div className="row">
          <input type="text" placeholder="First name" required />
          <input type="text" placeholder="Last name" required />
        </div>

        <div className="row">
          <span className="input-group">
            <span className="input-group-text">@</span>
            <input type="text" placeholder="Username" required />
          </span>
        </div>

        <input type="email" placeholder="Email (Optional)" />
        <input type="text" placeholder="Address" required />
        <input type="text" placeholder="Address 2 (Optional)" />

        <div className="row">
          <select required>
            <option value="">Choose Country...</option>
            <option value="India">India</option>
            <option value="USA">USA</option>
            <option value="UK">UK</option>
          </select>

          <select required>
            <option value="">Choose State...</option>
            <option value="Karnataka">Karnataka</option>
            <option value="California">California</option>
            <option value="London">London</option>
          </select>

          <input type="text" placeholder="Zip" required />
        </div>

        <div className="checkbox-group">
          <label><input type="checkbox" /> Shipping address is the same as my billing address</label>
          <label><input type="checkbox" /> Save this information for next time</label>
        </div>

        <h4>Payment</h4>
        <div className="payment-methods">
          <label><input type="radio" name="paymentMethod" defaultChecked /> Credit card</label>
          <label><input type="radio" name="paymentMethod" /> Debit card</label>
          <label><input type="radio" name="paymentMethod" /> PayPal</label>
        </div>

        <div className="row">
          <input type="text" placeholder="Name on card" required />
          <input type="text" placeholder="Credit card number" required />
        </div>

        <div className="row">
          <input type="text" placeholder="Expiration" required />
          <input type="text" placeholder="CVV" required />
        </div>

        <button className="btn-blue" onClick={handleCheckout}>Continue to checkout</button>
        <button className="btn-yellow" type="button" onClick={handleDownload}>Continue to Download your order receipt</button>

        {formValid && <p style={{ color: 'green', marginTop: '10px' }}>✔️ All fields are valid!</p>}
      </form>

      <div className="cart-summary">
        <h4>Your cart</h4>
        <ul>
          <li><strong>{product.name}</strong> - ₹{product.price}</li>
        </ul>
        <strong>Total (INR): ₹{product.price}</strong>
      </div>
    </div>
  );
};

export default BuyNow;
