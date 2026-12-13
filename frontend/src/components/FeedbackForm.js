import React, { useState } from 'react';

export default function FeedbackForm({ onSubmitFeedback }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmitFeedback({ rating, comment, date: new Date().toLocaleTimeString() });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div style={{ background: '#1c1917', padding: '20px', borderRadius: '12px', textAlign: 'center', color: '#4ade80', border: '1px solid #444' }}>
        <h4>Thank you for your feedback! ☕</h4>
        <p style={{ color: '#a8a29e', fontSize: '14px' }}>Your review helps CoffeTara UEP Catarman improve our service.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ background: '#1c1917', padding: '20px', borderRadius: '12px', border: '1px solid #444', marginTop: '20px' }}>
      <h3 style={{ color: '#fbbf24', marginBottom: '12px', fontFamily: "'Playfair Display', serif" }}>Rate Your CoffeTara Experience</h3>
      <div style={{ marginBottom: '12px' }}>
        <label style={{ marginRight: '10px', color: '#d6d3d1' }}>Rating (1-5 Stars):</label>
        <select value={rating} onChange={(e) => setRating(e.target.value)} style={{ padding: '6px', background: '#292524', color: '#fff', border: '1px solid #444', borderRadius: '4px' }}>
          <option value="5">⭐⭐⭐⭐⭐ (5 - Excellent)</option>
          <option value="4">⭐⭐⭐⭐ (4 - Very Good)</option>
          <option value="3">⭐⭐⭐ (3 - Good)</option>
          <option value="2">⭐⭐ (2 - Fair)</option>
          <option value="1">⭐ (1 - Poor)</option>
        </select>
      </div>
      <div style={{ marginBottom: '12px' }}>
        <textarea 
          placeholder="How was your drink and delivery?" 
          value={comment} 
          onChange={(e) => setComment(e.target.value)}
          rows="3"
          style={{ width: '100%', padding: '10px', background: '#292524', color: '#fff', border: '1px solid #444', borderRadius: '4px' }}
        />
      </div>
      <button type="submit" style={{ background: '#d97706', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer' }}>
        Submit Feedback
      </button>
    </form>
  );
}