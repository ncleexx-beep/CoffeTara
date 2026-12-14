const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

const pool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT) || 3307,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'coffetara_db',
  timezone: '+08:00',
  waitForConnections: true,
  connectionLimit: 10
});

// Test MySQL database connection
app.get('/api/db-test', async (req, res) => {
  try {
    const [results] = await pool.query(
      'SELECT 1 AS connected'
    );

    res.json({
      message: 'MySQL Connected Successfully!',
      results
    });
  } catch (err) {
    console.error('Database test failed:', err.message);

    res.status(500).json({
      message: 'Database connection failed',
      error: err.message
    });
  }
});

// GET ALL CATEGORIES
app.get('/api/categories', async (req, res) => {
  try {
    const [categories] = await pool.query(
      'SELECT * FROM categories ORDER BY category_id ASC'
    );

    res.json(categories);
  } catch (err) {
    console.error('Categories error:', err);
    res.status(500).json({
      message: 'Failed to load categories.'
    });
  }
});

// GET ALL PRODUCTS
app.get('/api/products', async (req, res) => {
  try {
    const [products] = await pool.query(
      'SELECT * FROM products ORDER BY product_id ASC'
    );

    res.json(products);
  } catch (err) {
    console.error('Products error:', err);
    res.status(500).json({
      message: 'Failed to load products.'
    });
  }
});

// Seed default categories and accounts safely using actual table columns
async function seedDatabase() {
  const defaultCategories = [
    [1, 'Hot Espresso'],
    [2, 'Iced Coffee & Mocha'],
    [3, 'Caramel Macchiato'],
    [4, 'Chocolate Series'],
    [5, 'Matcha Series'],
    [6, 'Frappe & Blended'],
    [7, 'Latte Series'],
    [8, 'Pastry & Snacks'],
    [9, 'Cold Brew & Berry']
  ];

  for (const [categoryId, categoryName] of defaultCategories) {
    await pool.query(
      `INSERT IGNORE INTO categories (category_id, category_name)
       VALUES (?, ?)`,
      [categoryId, categoryName]
    );
  }

  await pool.query(
    `INSERT IGNORE INTO users (name, email, contact_number, password, role, address)
     VALUES (?, ?, ?, ?, 'customer', ?)`,
    [
      'Aira Bee',
      'aira@gmail.com',
      '09277138590',
      'password123',
      'UEP Zone 3 near Water Station, UEP Catarman, Northern Samar'
    ]
  );

  await pool.query(
    `INSERT IGNORE INTO users (name, email, contact_number, password, role, address)
     VALUES (?, ?, ?, ?, 'admin', ?)`,
    [
      'Branch Admin (UEP)',
      'admin@coffetara.com',
      '09123456789',
      'admin123',
      'CoffeTara UEP Catarman Branch'
    ]
  );
}

// Insert login record into login_activity and return joined user details
async function insertLoginLog(conn, { user_id = null, activity_status = 'Logged In' }) {
  const [res] = await conn.query(
    `INSERT INTO login_activity (user_id, login_time, activity_status)
     VALUES (?, NOW(), ?)`,
    [user_id, activity_status]
  );

  const [rows] = await conn.query(
    `SELECT la.activity_id AS log_id,
            la.user_id,
            COALESCE(NULLIF(u.name, ''), CONCAT(COALESCE(u.first_name, ''), ' ', COALESCE(u.last_name, '')), 'User') AS name,
            COALESCE(u.email, '') AS email,
            COALESCE(u.role, 'customer') AS role,
            la.login_time AS login_at,
            la.activity_status
     FROM login_activity la
     LEFT JOIN users u ON la.user_id = u.user_id
     WHERE la.activity_id = ?`,
    [res.insertId]
  );

  return rows[0];
}

// Bootstrap / initial state load
// Bootstrap / initial state load
app.get('/api/bootstrap', async (req, res) => {
  try {
    const [categories] = await pool.query(
      'SELECT category_id, category_name FROM categories ORDER BY category_id ASC'
    );
    const [rawProducts] = await pool.query(
      'SELECT * FROM products ORDER BY product_id ASC'
    );

    const products = rawProducts.map((p) => {
      const availStr = String(p.availability ?? 'Available').trim();
      const numericStock = Number(availStr);
      const isOut =
        availStr.toLowerCase() === 'out of stock' ||
        availStr === '0' ||
        availStr.toLowerCase() === 'unavailable';

      const stock = !Number.isNaN(numericStock)
        ? numericStock
        : isOut
          ? 0
          : 20;

      return {
        ...p,
        stock,
        is_available: stock > 0 ? 1 : 0
      };
    });

    const [orders] = await pool.query('SELECT * FROM orders ORDER BY order_id DESC');
    const [logs] = await pool.query(
      `SELECT la.activity_id AS log_id,
              la.user_id,
              COALESCE(NULLIF(u.name, ''), CONCAT(COALESCE(u.first_name, ''), ' ', COALESCE(u.last_name, '')), 'User') AS name,
              COALESCE(u.email, '') AS email,
              COALESCE(u.role, 'customer') AS role,
              la.login_time AS login_at,
              la.activity_status
       FROM login_activity la
       LEFT JOIN users u ON la.user_id = u.user_id
       ORDER BY la.activity_id DESC`
    );
    const [feedback] = await pool.query('SELECT * FROM feedback ORDER BY feedback_id DESC');

    res.json({
      categories,
      products,
      orders,
      loginLogs: logs,
      feedback
    });
  } catch (err) {
    console.error('Bootstrap error:', err);
    res.status(500).json({ message: 'Failed to load data from MySQL.' });
  }
});

// Update product stock/availability or category_id in MySQL
app.patch('/api/products/:productId', async (req, res) => {
  try {
    const { productId } = req.params;
    const { stock, category_id, availability, is_available } = req.body;

    const [existingRows] = await pool.query(
      'SELECT * FROM products WHERE product_id = ?',
      [productId]
    );
    if (existingRows.length === 0) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    const current = existingRows[0];
    const nextCatId = category_id !== undefined ? Number(category_id) : current.category_id;

    let nextStock = 20;
    if (stock !== undefined) {
      nextStock = Math.max(0, Number(stock));
    } else if (availability !== undefined) {
      const parsed = Number(availability);
      nextStock = !Number.isNaN(parsed)
        ? Math.max(0, parsed)
        : String(availability).toLowerCase() === 'out of stock'
          ? 0
          : 20;
    } else if (is_available !== undefined) {
      nextStock = is_available ? 20 : 0;
    }

    const nextAvailability = String(nextStock);

    await pool.query(
      'UPDATE products SET category_id = ?, availability = ? WHERE product_id = ?',
      [nextCatId, nextAvailability, productId]
    );

    const [updatedRows] = await pool.query(
      'SELECT * FROM products WHERE product_id = ?',
      [productId]
    );

    res.json({
      ...updatedRows[0],
      stock: nextStock,
      is_available: nextStock > 0 ? 1 : 0
    });
  } catch (err) {
    console.error('Product update error:', err);
    res.status(500).json({ message: 'Failed to update product.' });
  }
});

// Customer Sign In & Create Account + MySQL login_activity timestamp
app.post('/api/auth/customer', async (req, res) => {
  try {
    const { mode, name, email, phone, password } = req.body;
    const cleanEmail = (email || '').trim().toLowerCase();

    if (!cleanEmail || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    if (mode === 'signin') {
      const [rows] = await pool.query(
        `SELECT user_id, name, first_name, last_name, email, contact_number AS phone, role, address
         FROM users
         WHERE LOWER(email) = ? AND password = ?`,
        [cleanEmail, password]
      );

      if (rows.length === 0) {
        return res.status(401).json({ message: 'Invalid email or password, or account does not exist yet.' });
      }

      const user = rows[0];
      if (!user.name && (user.first_name || user.last_name)) {
        user.name = `${user.first_name || ''} ${user.last_name || ''}`.trim();
      }

      const logRow = await insertLoginLog(pool, {
        user_id: user.user_id,
        activity_status: 'Logged In'
      });

      return res.json({ user, loginLog: logRow });
    }

    // Signup mode
    const cleanName = (name || '').trim();
    const cleanPhone = (phone || '').trim().replace(/\s+/g, '');
    const phoneRegex = /^(09|\+639)\d{9}$/;

    if (!cleanName) {
      return res.status(400).json({ message: 'Please enter your full name.' });
    }
    if (!phoneRegex.test(cleanPhone)) {
      return res.status(400).json({ message: 'Invalid phone number! Use 09XXXXXXXXX or +639XXXXXXXXX.' });
    }

    const [existing] = await pool.query('SELECT user_id FROM users WHERE LOWER(email) = ?', [cleanEmail]);
    if (existing.length > 0) {
      return res.status(409).json({ message: 'An account with this email already exists. Please sign in.' });
    }

    const [insertRes] = await pool.query(
      `INSERT INTO users (name, email, contact_number, password, role, address)
       VALUES (?, ?, ?, ?, 'customer', ?)`,
      [cleanName, cleanEmail, cleanPhone, password, 'UEP Zone 3 near Water Station, UEP Catarman, Northern Samar']
    );

    const newUser = {
      user_id: insertRes.insertId,
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      role: 'customer',
      address: 'UEP Zone 3 near Water Station, UEP Catarman, Northern Samar'
    };

    const logRow = await insertLoginLog(pool, {
      user_id: newUser.user_id,
      activity_status: 'Registered & Logged In'
    });

    return res.status(201).json({ user: newUser, loginLog: logRow });
  } catch (err) {
    console.error('Customer auth error:', err);
    return res.status(500).json({ message: 'Authentication error on server.' });
  }
});

// Admin Sign In + MySQL login_activity timestamp
app.post('/api/auth/admin', async (req, res) => {
  try {
    const { email, password } = req.body;
    const cleanEmail = (email || '').trim().toLowerCase();

    const [rows] = await pool.query(
      `SELECT user_id, name, first_name, last_name, email, contact_number AS phone, role
       FROM users WHERE LOWER(email) = ? AND password = ? AND role = 'admin'`,
      [cleanEmail, password]
    );

    if (rows.length === 0) {
      return res.status(401).json({ message: 'Invalid Admin credentials! Access denied.' });
    }

    const admin = rows[0];
    if (!admin.name && (admin.first_name || admin.last_name)) {
      admin.name = `${admin.first_name || ''} ${admin.last_name || ''}`.trim();
    }

    const logRow = await insertLoginLog(pool, {
      user_id: admin.user_id,
      activity_status: 'Admin Logged In'
    });

    return res.json({ user: admin, loginLog: logRow });
  } catch (err) {
    console.error('Admin auth error:', err);
    return res.status(500).json({ message: 'Admin login failed.' });
  }
});

// Update customer profile in MySQL
app.put('/api/users/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    const { name, phone, address } = req.body;
    await pool.query(
      'UPDATE users SET name = ?, contact_number = ?, address = ? WHERE user_id = ?',
      [name, phone, address, userId]
    );
    res.json({ message: 'Profile updated.' });
  } catch (err) {
    console.error('Profile update error:', err);
    res.status(500).json({ message: 'Failed to update profile.' });
  }
});

// Update product availability or category_id in MySQL
app.patch('/api/products/:productId', async (req, res) => {
  try {
    const { productId } = req.params;
    const { category_id, availability } = req.body;
    const [existingRows] = await pool.query('SELECT * FROM products WHERE product_id = ?', [productId]);
    if (existingRows.length === 0) {
      return res.status(404).json({ message: 'Product not found.' });
    }

    const current = existingRows[0];
    const nextCatId = category_id !== undefined ? Number(category_id) : current.category_id;
    const nextAvail = availability !== undefined ? availability : current.availability;

    await pool.query(
      'UPDATE products SET category_id = ?, availability = ? WHERE product_id = ?',
      [nextCatId, nextAvail, productId]
    );

    const [updated] = await pool.query('SELECT * FROM products WHERE product_id = ?', [productId]);
    res.json(updated[0]);
  } catch (err) {
    console.error('Product update error:', err);
    res.status(500).json({ message: 'Failed to update product.' });
  }
});

// Create new order in MySQL
app.post('/api/orders', async (req, res) => {
  try {
    const {
      user_id = null,
      subtotal = 0,
      delivery_fee = 0,
      total_amount = 0,
      order_status = 'Preparing'
    } = req.body;

    const [result] = await pool.query(
      `INSERT INTO orders (user_id, order_date, subtotal, delivery_fee, total_amount, order_status)
       VALUES (?, NOW(), ?, ?, ?, ?)`,
      [user_id, subtotal, delivery_fee, total_amount, order_status]
    );

    const [rows] = await pool.query('SELECT * FROM orders WHERE order_id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error('Create order error:', err);
    res.status(500).json({ message: 'Failed to save order to MySQL.' });
  }
});

// Update order status in MySQL
app.patch('/api/orders/:orderId/status', async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status, order_status } = req.body;
    const nextStatus = order_status || status || 'Preparing';
    await pool.query('UPDATE orders SET order_status = ? WHERE order_id = ?', [nextStatus, orderId]);
    res.json({ order_id: orderId, order_status: nextStatus });
  } catch (err) {
    console.error('Order status update error:', err);
    res.status(500).json({ message: 'Failed to update order status.' });
  }
});

// Submit feedback to MySQL
app.post('/api/feedback', async (req, res) => {
  try {
    const { user_id = null, feedback_message, comment } = req.body;
    const msg = feedback_message || comment || '';
    const [result] = await pool.query(
      `INSERT INTO feedback (user_id, feedback_message, feedback_date)
       VALUES (?, ?, NOW())`,
      [user_id, msg]
    );
    const [rows] = await pool.query('SELECT * FROM feedback WHERE feedback_id = ?', [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error('Feedback insert error:', err);
    res.status(500).json({ message: 'Failed to save feedback.' });
  }
});

const PORT = Number(process.env.PORT) || 5000;

seedDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`CoffeTara backend connected to MySQL on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to initialize MySQL database:', err);
  });
