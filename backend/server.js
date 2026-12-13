const express = require('express');
const cors = require('cors');
const db = require('./connection');

const app = express();

app.use(express.json());
app.use(cors());


// =====================================
// 1. TEST DATABASE CONNECTION
// =====================================

app.get('/api/db-test', (req, res) => {

    db.query('SELECT 1 AS connected', (err, results) => {

        if (err) {
            return res.status(500).json({
                message: 'Database connection failed',
                error: err.message
            });
        }

        res.json({
            message: 'MySQL Connected Successfully!',
            results: results
        });

    });

});


// =====================================
// 2. GET ALL CATEGORIES
// =====================================

app.get('/api/categories', (req, res) => {

    const sql = "SELECT * FROM categories";

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.json(results);

    });

});


// =====================================
// 3. GET ALL PRODUCTS
// =====================================

app.get('/api/products', (req, res) => {

    const sql = `
        SELECT
            p.product_id,
            p.product_name,
            p.description,
            p.price,
            p.image,
            p.availability,
            c.category_name
        FROM products p
        LEFT JOIN categories c
        ON p.category_id = c.category_id
    `;

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.json(results);

    });

});


// =====================================
// 4. GET ALL ADDONS
// =====================================

app.get('/api/addons', (req, res) => {

    const sql = "SELECT * FROM addons";

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.json(results);

    });

});


// =====================================
// 5. USER LOGIN AND ACTIVITY RECORDING
// =====================================

app.post('/api/login', (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: 'Email and password are required.'
        });
    }

    const sql = `
        SELECT user_id, first_name, last_name,
               email, password, role
        FROM users
        WHERE email = ?
    `;

    db.query(sql, [email], (err, results) => {

        if (err) {
            return res.status(500).json({
                message: 'Database error',
                error: err.message
            });
        }

        // USER NOT FOUND
        if (results.length === 0) {

            const failedSQL = `
                INSERT INTO login_activity
                (user_id, login_time, activity_status)
                VALUES (NULL, NOW(), 'Failed')
            `;

            return db.query(failedSQL, (logErr) => {

                if (logErr) {
                    return res.status(500).json({
                        message: 'Failed to record login activity',
                        error: logErr.message
                    });
                }

                res.status(401).json({
                    message: 'Invalid email or password.'
                });

            });

        }

        const user = results[0];

        // WRONG PASSWORD
        if (password !== user.password) {

            const failedSQL = `
                INSERT INTO login_activity
                (user_id, login_time, activity_status)
                VALUES (?, NOW(), 'Failed')
            `;

            return db.query(
                failedSQL,
                [user.user_id],
                (logErr) => {

                    if (logErr) {
                        return res.status(500).json({
                            message: 'Failed to record login activity',
                            error: logErr.message
                        });
                    }

                    res.status(401).json({
                        message: 'Invalid email or password.'
                    });

                }
            );

        }

        // SUCCESSFUL LOGIN
        const activitySQL = `
            INSERT INTO login_activity
            (user_id, login_time, activity_status)
            VALUES (?, NOW(), 'Success')
        `;

        db.query(activitySQL, [user.user_id], (err) => {

            if (err) {
                return res.status(500).json({
                    message: 'Login activity recording failed',
                    error: err.message
                });
            }

            res.json({
                message: 'Login successful!',

                user: {
                    user_id: user.user_id,
                    first_name: user.first_name,
                    last_name: user.last_name,
                    email: user.email,
                    role: user.role
                }

            });

        });

    });

});


// =====================================
// 6. GET LOGIN ACTIVITY
// =====================================

app.get('/api/login-activity', (req, res) => {

    const sql = `
        SELECT
            la.activity_id,
            la.user_id,
            u.first_name,
            u.last_name,
            la.login_time,
            la.activity_status
        FROM login_activity la
        LEFT JOIN users u
        ON la.user_id = u.user_id
        ORDER BY la.login_time DESC
    `;

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.json(results);

    });

});


// =====================================
// 7. EXISTING ORDERS
// =====================================

let orders = [];
let usersLog = [];

app.get('/api/orders', (req, res) => {

    res.json(orders);

});

app.post('/api/orders', (req, res) => {

    const newOrder = req.body;

    orders.push(newOrder);

    res.status(201).json({
        message: 'Order placed successfully',
        order: newOrder
    });

});


// =====================================
// 8. START BACKEND SERVER
// =====================================

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {

    console.log(`CoffeTara backend running on port ${PORT}`);

});