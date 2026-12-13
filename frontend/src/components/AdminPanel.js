import React from 'react';

export default function AdminPanel({ orders, usersLog, menu, onUpdateStock, onLogout }) {
  return (
    <div style={{ padding: '24px', color: '#f5f5f4', fontFamily: "'Playfair Display', serif" }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2>CoffeTara Admin Portal (UEP Catarman)</h2>
        <button onClick={onLogout} style={{ background: '#dc2626', color: '#fff', border: 'none', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer' }}>
          Logout Admin
        </button>
      </div>

      {/* Orders Tab */}
      <div style={{ background: '#1c1917', padding: '20px', borderRadius: '12px', marginBottom: '24px', border: '1px solid #444' }}>
        <h3 style={{ color: '#fbbf24', marginBottom: '16px' }}>Customer Orders & Timestamps</h3>
        {orders.length === 0 ? (
          <p style={{ color: '#a8a29e' }}>No orders placed yet.</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #444', color: '#d97706' }}>
                <th style={{ padding: '8px' }}>Order ID</th>
                <th style={{ padding: '8px' }}>Customer</th>
                <th style={{ padding: '8px' }}>Items</th>
                <th style={{ padding: '8px' }}>Payment & Mobile</th>
                <th style={{ padding: '8px' }}>Order Time</th>
                <th style={{ padding: '8px' }}>Total</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(o => (
                <tr key={o.id} style={{ borderBottom: '1px solid #292524' }}>
                  <td style={{ padding: '8px' }}>#{o.id}</td>
                  <td style={{ padding: '8px' }}>{o.customerName}</td>
                  <td style={{ padding: '8px' }}>{o.items.map(i => `${i.name} (x${i.qty})`).join(', ')}</td>
                  <td style={{ padding: '8px' }}>{o.paymentMethod} {o.gcashNumber ? `(${o.gcashNumber})` : ''}</td>
                  <td style={{ padding: '8px', color: '#38bdf8' }}>{o.orderTime}</td>
                  <td style={{ padding: '8px', fontWeight: 'bold', color: '#4ade80' }}>₱{o.total}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* User Login Activity */}
      <div style={{ background: '#1c1917', padding: '20px', borderRadius: '12px', border: '1px solid #444' }}>
        <h3 style={{ color: '#fbbf24', marginBottom: '16px' }}>User Login Audit Log</h3>
        {usersLog.length === 0 ? (
          <p style={{ color: '#a8a29e' }}>No login records yet.</p>
        ) : (
          <ul>
            {usersLog.map((log, index) => (
              <li key={index} style={{ marginBottom: '8px', color: '#d6d3d1' }}>
                User <strong style={{ color: '#fbbf24' }}>{log.email}</strong> logged in at <span style={{ color: '#38bdf8' }}>{log.loginTime}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}