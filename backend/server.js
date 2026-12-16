
const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();
const JWT_SECRET = process.env.JWT_SECRET || process.env.DB_PASSWORD;

app.use(cors());
app.use(express.json());

function createAuthToken(user) {
  if (!JWT_SECRET) {
    throw new Error('Set JWT_SECRET in the backend environment before enabling sign-in.');
  }

  return jwt.sign(
    { role: String(user.role || '').toLowerCase() },
    JWT_SECRET,
    { subject: String(user.user_id), expiresIn: '7d' }
  );
}

function attachAuth(req, res, next) {
  const authorization = req.get('authorization') || '';
  const tokenMatch = authorization.match(/^Bearer\s+(.+)$/i);

  if (!tokenMatch) {
    return next();
  }

  if (!JWT_SECRET) {
    return res.status(503).json({ message: 'Authentication is not configured.' });
  }

  try {
    const payload = jwt.verify(tokenMatch[1], JWT_SECRET);
    const userId = Number(payload.sub);

    if (!Number.isInteger(userId) || userId < 1 || typeof payload.role !== 'string') {
      return res.status(401).json({ message: 'Invalid authentication token.' });
    }

    req.auth = {
      user_id: userId,
      role: payload.role.toLowerCase()
    };
    return next();
  } catch {
    return res.status(401).json({ message: 'Invalid or expired authentication token.' });
  }
}

function requireAuth(req, res, next) {
  return attachAuth(req, res, () => {
    if (!req.auth) {
      return res.status(401).json({ message: 'Please sign in to continue.' });
    }
    return next();
  });
}

function requireRole(role) {
  return (req, res, next) => requireAuth(req, res, () => {
    if (req.auth.role !== role) {
      return res.status(403).json({ message: 'You are not allowed to perform this action.' });
    }
    return next();
  });
}

// =============================================
// 1. MYSQL CONNECTION
// =============================================

const sslConfig = process.env.DB_SSL_CA
  ? {
      ca: process.env.DB_SSL_CA.replace(/\\n/g, '\n'),
      rejectUnauthorized: true
    }
  : undefined;

const pool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT) || 3307,
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'coffetara_db',
  timezone: '+08:00',
  waitForConnections: true,
  connectionLimit: 10,
  ssl: sslConfig
});

// =============================================
// 2. USER TABLE STRUCTURE
// Supports name OR first_name + last_name
// =============================================

let userColumns = [];

async function loadUserColumns() {
  const [columns] = await pool.query(
    `SELECT COLUMN_NAME
     FROM INFORMATION_SCHEMA.COLUMNS
     WHERE TABLE_SCHEMA = DATABASE()
     AND TABLE_NAME = 'users'`
  );

  userColumns = columns.map(column => column.COLUMN_NAME);

  if (!userColumns.includes('user_id') ||
      !userColumns.includes('email') ||
      !userColumns.includes('password') ||
      !userColumns.includes('role')) {
    throw new Error('Required columns are missing from users table.');
  }
}

function hasUserColumn(column) {
  return userColumns.includes(column);
}

function userNameExpression(alias = 'u') {
  const parts = [];

  if (hasUserColumn('first_name')) {
    parts.push(`NULLIF(${alias}.first_name, '')`);
  }

  if (hasUserColumn('last_name')) {
    parts.push(`NULLIF(${alias}.last_name, '')`);
  }

  if (hasUserColumn('name')) {
    return `COALESCE(
      NULLIF(${alias}.name, ''),
      ${parts.length
        ? `NULLIF(CONCAT_WS(' ', ${parts.join(', ')}), '')`
        : "'User'"},
      'User'
    )`;
  }

  if (parts.length) {
    return `COALESCE(
      NULLIF(CONCAT_WS(' ', ${parts.join(', ')}), ''),
      'User'
    )`;
  }

  return "'User'";
}

function normalizeUser(user) {
  if (!user) return null;

  const firstName = user.first_name || '';
  const lastName = user.last_name || '';
  const safeUser = { ...user };
  delete safeUser.password;

  const fullName = (
    user.name || `${firstName} ${lastName}`
  ).trim();

  return {
    ...safeUser,
    name: fullName || 'User',
    phone: user.contact_number || user.phone || '',
    role: String(user.role || '').toLowerCase()
  };
}

// Create account using the actual available user columns.
async function createUser(data) {
  const {
    name,
    email,
    phone,
    password,
    role,
    address
  } = data;

  const parts = name.trim().split(/\s+/);
  const firstName = parts.shift() || '';
  const lastName = parts.join(' ');

  const fields = [];
  const values = [];

  if (hasUserColumn('name')) {
    fields.push('name');
    values.push(name.trim());
  } else {
    if (hasUserColumn('first_name')) {
      fields.push('first_name');
      values.push(firstName);
    }

    if (hasUserColumn('last_name')) {
      fields.push('last_name');
      values.push(lastName);
    }
  }

  fields.push('email');
  values.push(email);

  if (hasUserColumn('contact_number')) {
    fields.push('contact_number');
    values.push(phone);
  }

  fields.push('password');
  values.push(password);

  fields.push('role');
  values.push(role);

  if (hasUserColumn('address')) {
    fields.push('address');
    values.push(address);
  }

  const placeholders = fields.map(() => '?').join(', ');

  const sql = `
    INSERT INTO users (${fields.join(', ')})
    VALUES (${placeholders})
  `;

  return pool.query(sql, values);
}

// =============================================
// 3. DATABASE TEST
// =============================================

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

// =============================================
// 4. GET CATEGORIES
// =============================================

app.get('/api/categories', async (req, res) => {
  try {
    const [categories] = await pool.query(
      `SELECT *
       FROM categories
       ORDER BY category_id ASC`
    );

    res.json(categories);
  } catch (err) {
    console.error('Categories error:', err.message);

    res.status(500).json({
      message: 'Failed to load categories.'
    });
  }
});

// =============================================
// 5. GET PRODUCTS
// =============================================

app.get('/api/products', async (req, res) => {
  try {
    const [products] = await pool.query(
      `SELECT *
       FROM products
       ORDER BY product_id ASC`
    );

    res.json(products);
  } catch (err) {
    console.error('Products error:', err.message);

    res.status(500).json({
      message: 'Failed to load products.'
    });
  }
});

// =============================================
// 6. INITIALIZE CATEGORIES ONLY
// Does NOT create default user accounts.
// =============================================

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

  for (const [id, categoryName] of defaultCategories) {
    await pool.query(
      `INSERT IGNORE INTO categories
       (category_id, category_name)
       VALUES (?, ?)`,
      [id, categoryName]
    );
  }

  console.log('Categories initialized.');
}

// =============================================
// 7. INSERT LOGIN ACTIVITY
// =============================================

async function insertLoginLog(userId, activityStatus) {
  const [result] = await pool.query(
    `INSERT INTO login_activity
     (user_id, login_time, activity_status)
     VALUES (?, NOW(), ?)`,
    [userId, activityStatus]
  );

  const nameSQL = userNameExpression('u');

  const [rows] = await pool.query(
    `SELECT
       la.activity_id AS log_id,
       la.user_id,
       ${nameSQL} AS name,
       COALESCE(u.email, '') AS email,
       COALESCE(u.role, 'customer') AS role,
       la.login_time AS login_at,
       la.activity_status
     FROM login_activity la
     LEFT JOIN users u
       ON la.user_id = u.user_id
     WHERE la.activity_id = ?`,
    [result.insertId]
  );

  return rows[0];
}

// =============================================
// 8. BOOTSTRAP
// =============================================


app.get('/api/bootstrap', attachAuth, async (req, res) => {
  try {
    const [categories] = await pool.query(`
      SELECT category_id, category_name
      FROM categories
      ORDER BY category_id ASC
    `);

    const [products] = await pool.query(`
      SELECT
        p.product_id,
        p.category_id,
        p.product_name,
        p.description,
        p.price,
        p.image,
        p.availability,
        COALESCE(
          i.stock_quantity,
          CASE
            WHEN p.availability REGEXP '^[0-9]+$'
            THEN CAST(p.availability AS UNSIGNED)
            ELSE 0
          END,
          0
        ) AS stock,
        CASE
          WHEN COALESCE(
            i.stock_quantity,
            CASE
              WHEN p.availability REGEXP '^[0-9]+$'
              THEN CAST(p.availability AS UNSIGNED)
              ELSE 0
            END,
            0
          ) > 0
          THEN 1
          ELSE 0
        END AS is_available
      FROM products p
      LEFT JOIN inventory i
        ON p.product_id = i.product_id
      ORDER BY p.product_id ASC
    `);

    const nameSQL = userNameExpression('u');
    const phoneSQL = hasUserColumn('contact_number') ? 'COALESCE(u.contact_number, \'\')' : '\'\'';
    const addressSQL = hasUserColumn('address') ? 'COALESCE(u.address, \'\')' : '\'\'';

    let orders = [];
    if (req.auth) {
      const orderScope = req.auth.role === 'admin' ? '' : 'WHERE o.user_id = ?';
      const orderParams = req.auth.role === 'admin' ? [] : [req.auth.user_id];
      [orders] = await pool.query(`
      SELECT
        o.order_id,
        o.user_id,
        o.order_date,
        o.subtotal,
        o.delivery_fee,
        o.total_amount,
        o.order_status,
        ${nameSQL} AS customer_name,
        COALESCE(u.email, '') AS email,
        ${phoneSQL} AS phone,
        ${addressSQL} AS address
      FROM orders o
      LEFT JOIN users u
        ON o.user_id = u.user_id
      ${orderScope}
      ORDER BY o.order_id DESC
      `, orderParams);
    }

    let logs = [];
    let feedback = [];
    if (req.auth?.role === 'admin') {
      [logs] = await pool.query(`
      SELECT
        la.activity_id AS log_id,
        la.user_id,
        ${nameSQL} AS name,
        COALESCE(u.email, '') AS email,
        COALESCE(u.role, 'customer') AS role,
        la.login_time AS login_at,
        la.activity_status
      FROM login_activity la
      LEFT JOIN users u ON la.user_id = u.user_id
      ORDER BY la.activity_id DESC
      `);

      [feedback] = await pool.query(`
      SELECT
        f.feedback_id,
        f.user_id,
        ${nameSQL} AS customer_name,
        f.feedback_message,
        f.feedback_date
      FROM feedback f
      LEFT JOIN users u
        ON f.user_id = u.user_id
      ORDER BY f.feedback_id DESC
      `);
    }

    res.json({
      categories,
      products,
      orders: orders.map((o) => {
        const date = o.order_date ? new Date(o.order_date) : new Date();
        const isValidDate = !Number.isNaN(date.getTime());

        return {
          order_id: o.order_id,
          user_id: o.user_id ?? null,
          order_code: `ORD-${o.order_id}`,
          customer_name: o.customer_name || 'Customer',
          email: o.email || '',
          phone: o.phone || '',
          address: o.address || '',
          items: o.items || '',
          subtotal: Number(o.subtotal || 0),
          delivery_fee: Number(o.delivery_fee || 0),
          total: Number(o.total_amount || 0),
          payment: o.payment || 'GCash',
          status: o.order_status || 'Preparing',
          date_label: isValidDate
            ? date.toLocaleDateString('en-PH', { timeZone: 'Asia/Manila' })
            : '',
          time_label: isValidDate
            ? date.toLocaleTimeString('en-PH', { timeZone: 'Asia/Manila' })
            : ''
        };
      }),
      loginLogs: logs,
      feedback
    });
  } catch (err) {
    console.error('Bootstrap error:', err.message);

    res.status(500).json({
      message: 'Failed to load data from MySQL.',
      error: err.message
    });
  }
});

// =============================================
// 9. UPDATE PRODUCT
// =============================================

app.patch('/api/products/:productId', requireRole('admin'), async (req, res) => {
  try {
    const { productId } = req.params;

    const {
      stock,
      category_id,
      availability,
      is_available
    } = req.body;

    const [existingRows] = await pool.query(
      `SELECT *
       FROM products
       WHERE product_id = ?`,
      [productId]
    );

    if (existingRows.length === 0) {
      return res.status(404).json({
        message: 'Product not found.'
      });
    }

    const current = existingRows[0];

    const nextCategoryId =
      category_id !== undefined
        ? Number(category_id)
        : current.category_id;

    let nextAvailability = current.availability;

    if (stock !== undefined) {
      nextAvailability = String(
        Math.max(0, Number(stock) || 0)
      );
    } else if (availability !== undefined) {
      nextAvailability = availability;
    } else if (is_available !== undefined) {
      nextAvailability = is_available ? '20' : '0';
    }

    await pool.query(
      `UPDATE products
       SET category_id = ?, availability = ?
       WHERE product_id = ?`,
      [nextCategoryId, nextAvailability, productId]
    );

    const [updatedRows] = await pool.query(
      `SELECT *
       FROM products
       WHERE product_id = ?`,
      [productId]
    );

    const updated = updatedRows[0];
    const updatedStock = Number(updated.availability) || 0;

    res.json({
      ...updated,
      stock: updatedStock,
      is_available: updatedStock > 0 ? 1 : 0
    });
  } catch (err) {
    console.error('Product update error:', err.message);

    res.status(500).json({
      message: 'Failed to update product.'
    });
  }
});

// =============================================
// 10. CUSTOMER SIGN IN AND SIGN UP
// =============================================

app.post('/api/auth/customer', async (req, res) => {
  try {
    const {
      mode,
      name,
      email,
      phone,
      password
    } = req.body;

    const cleanEmail = (email || '').trim().toLowerCase();

    if (!cleanEmail || !password) {
      return res.status(400).json({
        message: 'Email and password are required.'
      });
    }

    // CUSTOMER SIGN IN
    if (mode === 'login' || mode === 'signin') {
      const [rows] = await pool.query(
        `SELECT *
         FROM users
         WHERE LOWER(email) = ?
           AND password = ?`,
        [cleanEmail, password]
      );

      if (rows.length === 0) {
        return res.status(401).json({
          message: 'Invalid email or password, or account does not exist yet.'
        });
      }

      const user = normalizeUser(rows[0]);

      if (user.role === 'admin') {
        return res.status(403).json({
          message: 'Please use the Admin Login.'
        });
      }

      const loginLog = await insertLoginLog(
        user.user_id,
        'Logged In'
      );

      return res.json({
        message: 'Login successful!',
        user,
        token: createAuthToken(user),
        loginLog
      });
    }

    // CUSTOMER SIGN UP
    if (mode !== 'signup') {
      return res.status(400).json({
        message: 'Invalid authentication mode.'
      });
    }

    const cleanName = (name || '').trim();
    const cleanPhone = (phone || '').trim().replace(/\s+/g, '');

    const phoneRegex = /^(09|\+639)\d{9}$/;

    if (!cleanName) {
      return res.status(400).json({
        message: 'Please enter your full name.'
      });
    }

    if (!phoneRegex.test(cleanPhone)) {
      return res.status(400).json({
        message: 'Invalid phone number! Use 09XXXXXXXXX or +639XXXXXXXXX.'
      });
    }

    const [existing] = await pool.query(
      `SELECT user_id
       FROM users
       WHERE LOWER(email) = ?`,
      [cleanEmail]
    );

    if (existing.length > 0) {
      return res.status(409).json({
        message: 'An account with this email already exists. Please sign in.'
      });
    }

    const [insertResult] = await createUser({
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      password,
      role: 'customer',
      address: 'UEP Zone 3 near Water Station, UEP Catarman, Northern Samar'
    });

    const [newRows] = await pool.query(
      `SELECT *
       FROM users
       WHERE user_id = ?`,
      [insertResult.insertId]
    );

    const newUser = normalizeUser(newRows[0]);

    const loginLog = await insertLoginLog(
      newUser.user_id,
      'Registered & Logged In'
    );

    return res.status(201).json({
      message: 'Account created successfully!',
      user: newUser,
      token: createAuthToken(newUser),
      loginLog
    });
  } catch (err) {
    console.error('Customer authentication error:', err.message);

    res.status(500).json({
      message: 'Authentication error on server.'
    });
  }
});

// =============================================
// 11. ADMIN SIGN IN
// =============================================

app.post('/api/auth/admin', async (req, res) => {
  try {
    const { email, password } = req.body;

    const cleanEmail = (email || '').trim().toLowerCase();

    if (!cleanEmail || !password) {
      return res.status(400).json({
        message: 'Email and password are required.'
      });
    }

    const [rows] = await pool.query(
      `SELECT *
       FROM users
       WHERE LOWER(email) = ?
         AND password = ?
         AND LOWER(role) = 'admin'`,
      [cleanEmail, password]
    );

    if (rows.length === 0) {
      return res.status(401).json({
        message: 'Invalid Admin credentials! Access denied.'
      });
    }

    const admin = normalizeUser(rows[0]);

    const loginLog = await insertLoginLog(
      admin.user_id,
      'Admin Logged In'
    );

    return res.json({
      message: 'Admin login successful!',
      user: admin,
      token: createAuthToken(admin),
      loginLog
    });
  } catch (err) {
    console.error('Admin login error:', err.message);

    res.status(500).json({
      message: 'Admin login failed.'
    });
  }
});

// =============================================
// 12. UPDATE CUSTOMER PROFILE
// =============================================

app.put('/api/users/:userId', requireAuth, async (req, res) => {
  try {
    const { userId } = req.params;
    if (req.auth.role !== 'admin' && req.auth.user_id !== Number(userId)) {
      return res.status(403).json({ message: 'You can only update your own profile.' });
    }
    const { name, phone, address } = req.body;

    const cleanName = (name || '').trim();
    const parts = cleanName.split(/\s+/);
    const firstName = parts.shift() || '';
    const lastName = parts.join(' ');

    const updates = [];
    const values = [];

    if (hasUserColumn('name')) {
      updates.push('name = ?');
      values.push(cleanName);
    } else {
      if (hasUserColumn('first_name')) {
        updates.push('first_name = ?');
        values.push(firstName);
      }

      if (hasUserColumn('last_name')) {
        updates.push('last_name = ?');
        values.push(lastName);
      }
    }

    if (hasUserColumn('contact_number')) {
      updates.push('contact_number = ?');
      values.push(phone || '');
    }

    if (hasUserColumn('address')) {
      updates.push('address = ?');
      values.push(address || '');
    }

    if (updates.length === 0) {
      return res.status(400).json({
        message: 'No compatible profile fields found.'
      });
    }

    values.push(userId);

    await pool.query(
      `UPDATE users
       SET ${updates.join(', ')}
       WHERE user_id = ?`,
      values
    );

    const [rows] = await pool.query(
      `SELECT *
       FROM users
       WHERE user_id = ?`,
      [userId]
    );

    res.json({
      message: 'Profile updated.',
      user: normalizeUser(rows[0])
    });
  } catch (err) {
    console.error('Profile update error:', err.message);

    res.status(500).json({
      message: 'Failed to update profile.'
    });
  }
});

// =============================================
// 13. CREATE ORDER
// =============================================

app.post('/api/orders', requireRole('customer'), async (req, res) => {
  try {
    const {
      subtotal = 0,
      delivery_fee = 0,
      total_amount = 0,
      order_status = 'Preparing'
    } = req.body;

    const [result] = await pool.query(
      `INSERT INTO orders (user_id, order_date, subtotal, delivery_fee, total_amount, order_status)
       VALUES (?, NOW(), ?, ?, ?, ?)`,
      [req.auth.user_id, subtotal, delivery_fee, total_amount, order_status]
    );

    const [rows] = await pool.query(
      `SELECT o.*,
              COALESCE(NULLIF(u.name, ''), CONCAT(COALESCE(u.first_name, ''), ' ', COALESCE(u.last_name, '')), 'Customer') AS customer_name,
              COALESCE(u.email, '') AS email,
              COALESCE(u.contact_number, '') AS phone,
              COALESCE(u.address, '') AS address
       FROM orders o
       LEFT JOIN users u ON o.user_id = u.user_id
       WHERE o.order_id = ?`,
      [result.insertId]
    );

    res.status(201).json(rows[0]);
  } catch (err) {
    console.error('Create order error:', err);
    res.status(500).json({ message: 'Failed to save order to MySQL.' });
  }
});

// =============================================
// 14. UPDATE ORDER STATUS
// =============================================

app.patch('/api/orders/:orderId/status', requireRole('admin'), async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status, order_status } = req.body;

    const nextStatus = order_status || status || 'Preparing';

    const [result] = await pool.query(
      `UPDATE orders
       SET order_status = ?
       WHERE order_id = ?`,
      [nextStatus, orderId]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: 'Order not found.'
      });
    }

    res.json({
      order_id: Number(orderId),
      order_status: nextStatus
    });
  } catch (err) {
    console.error('Order status update error:', err.message);

    res.status(500).json({
      message: 'Failed to update order status.'
    });
  }
});

// =============================================
// 15. SUBMIT FEEDBACK
// =============================================

app.post('/api/feedback', requireRole('customer'), async (req, res) => {
  try {
    const {
      feedback_message,
      comment
    } = req.body;

    const message = feedback_message || comment || '';

    if (!message.trim()) {
      return res.status(400).json({
        message: 'Feedback message is required.'
      });
    }

    const [result] = await pool.query(
      `INSERT INTO feedback
       (user_id, feedback_message, feedback_date)
       VALUES (?, ?, NOW())`,
      [req.auth.user_id, message]
    );

    const [rows] = await pool.query(
      `SELECT *
       FROM feedback
       WHERE feedback_id = ?`,
      [result.insertId]
    );

    res.status(201).json(rows[0]);
  } catch (err) {
    console.error('Feedback insert error:', err.message);

    res.status(500).json({
      message: 'Failed to save feedback.'
    });
  }
});

// =============================================
// 16. START SERVER
// =============================================

const PORT = Number(process.env.PORT) || 5000;

async function startServer() {
  try {
    await loadUserColumns();
    await seedDatabase();

    await pool.query('SELECT 1');

    app.listen(PORT, () => {
      console.log(`CoffeTara backend running on port ${PORT}`);
      console.log('MySQL Connected Successfully!');
    });
  } catch (err) {
    console.error(
      'Failed to initialize CoffeTara:',
      err.message
    );

    process.exit(1);
  }
}

startServer();