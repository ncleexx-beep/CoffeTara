import React, { useState, useEffect } from 'react';
import {
  ShoppingBag,
  User,
  LogOut,
  ChevronLeft,
  Plus,
  Coffee,
  ArrowRight,
  Sparkles,
  Shield,
  MessageSquare,
  ClipboardList
} from 'lucide-react';

const API_BASE_URL = 'https://coffetara-backend.onrender.com';

const DEFAULT_CATEGORIES = [
  { category_id: 1, category_name: 'Hot Espresso' },
  { category_id: 2, category_name: 'Iced Coffee & Mocha' },
  { category_id: 3, category_name: 'Caramel Macchiato' },
  { category_id: 4, category_name: 'Chocolate Series' },
  { category_id: 5, category_name: 'Matcha Series' },
  { category_id: 6, category_name: 'Frappe & Blended' },
  { category_id: 7, category_name: 'Latte Series' },
  { category_id: 8, category_name: 'Pastry & Snacks' },
  { category_id: 9, category_name: 'Cold Brew & Berry' }
];

const TOPPINGS_OPTIONS = [
  { id: 'coffee', name: 'Coffee', price: 15 },
  { id: 'pearl', name: 'Pearl', price: 10 },
  { id: 'cream', name: 'Cream', price: 20 },
  { id: 'syrup', name: 'Extra Syrup', price: 15 }
];

const INITIAL_MENU = [
  {
    product_id: 1,
    id: 'caramel-macchiato',
    category_id: 3,
    name: 'Iced Caramel Macchiato',
    badge: 'ORIGINAL BESTSELLER',
    price: 49,
    rating: 4.9,
    description: 'Rich espresso layered with velvety milk and topped with sweet caramel drizzle.',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80',
    stock: 20,
    isAvailable: true
  },
  {
    product_id: 2,
    id: 'tara-darko',
    category_id: 4,
    name: 'Tara Darko (Dark Chocolate)',
    badge: 'BEST SELLER',
    price: 49,
    rating: 4.9,
    description: 'Intense Belgian cocoa chocolate balanced perfectly with espresso and cream.',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80',
    stock: 15,
    isAvailable: true
  },
  {
    product_id: 3,
    id: 'berry-latte',
    category_id: 9,
    name: 'Tara Berry (Strawberry Coffee)',
    badge: 'POPULAR',
    price: 49,
    rating: 4.8,
    description: 'Real strawberry fruit layer blended with smooth espresso and creamy milk.',
    image: 'https://cf-images.assettype.com/sunstar%2Fimport%2Fuploads%2Fimages%2F2023%2F08%2F20%2F457910.jpg?w=480&auto=format&fit=compress',
    stock: 10,
    isAvailable: true
  },
  {
    product_id: 4,
    id: 'matcha-espresso',
    category_id: 5,
    name: 'Tara Matchatos (Matcha Coffee)',
    price: 49,
    rating: 4.7,
    description: 'Pure Japanese matcha green tea infused with rich espresso shot.',
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80',
    stock: 18,
    isAvailable: true
  },
  {
    product_id: 5,
    id: 'black-forest',
    category_id: 4,
    name: 'Iced Black Forest',
    price: 49,
    rating: 4.8,
    description: 'Decadent mix of Belgian chocolate, strawberry syrup, and freshly brewed coffee.',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80',
    stock: 12,
    isAvailable: true
  },
  {
    product_id: 6,
    id: 'oreo-macchiato',
    category_id: 6,
    name: 'Oreo Macchiato',
    price: 49,
    rating: 4.8,
    description: 'Creamy milk macchiato blended with crushed Oreo cookie bits.',
    image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&w=600&q=80',
    stock: 0,
    isAvailable: false
  },
  {
    product_id: 7,
    id: 'brown-spanish-latte',
    category_id: 7,
    name: 'Brown Spanish Latte',
    price: 49,
    rating: 4.9,
    description: 'Velvety espresso with sweetened condensed milk and brown sugar flavor.',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80',
    stock: 25,
    isAvailable: true
  },
  {
    product_id: 8,
    id: 'matcha-berry',
    category_id: 9,
    name: 'Matcha Berry',
    price: 49,
    rating: 4.7,
    description: 'Earthy Uji matcha layered over real sweet strawberry fruit puree.',
    image: 'https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?auto=format&fit=crop&w=600&q=80',
    stock: 10,
    isAvailable: true
  }
];

const formatDbTimestamp = (rawValue) => {
  const parsed = rawValue ? new Date(rawValue) : new Date();
  if (Number.isNaN(parsed.getTime())) {
    return new Date().toLocaleString('en-PH', { timeZone: 'Asia/Manila' });
  }
  return parsed.toLocaleString('en-PH', { timeZone: 'Asia/Manila' });
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('splash');
  const [authMode, setAuthMode] = useState('signin');
  const [currentUser, setCurrentUser] = useState(null);

  const [registeredCustomers, setRegisteredCustomers] = useState([
    {
      user_id: 1,
      name: 'Aira Bee',
      email: 'aira@gmail.com',
      phone: '09277138590',
      password: 'password123'
    }
  ]);

  const [nameInput, setNameInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');

  const [categories, setCategories] = useState(DEFAULT_CATEGORIES);
  const [menuItems, setMenuItems] = useState(INITIAL_MENU);
  const [selectedCategoryId, setSelectedCategoryId] = useState('all');

  const [userProfile, setUserProfile] = useState({
    user_id: 1,
    name: 'Aira Bee',
    email: 'aira@gmail.com',
    phone: '09277138590',
    address: 'UEP Zone 3 near Water Station',
    city: 'UEP Catarman, Northern Samar'
  });

  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(INITIAL_MENU[0]);
  const [productSize, setProductSize] = useState('Medium');
  const [productQty] = useState(1);
  const [selectedToppings, setSelectedToppings] = useState([]);
  const [fulfillmentType] = useState('Delivery');
  const [paymentMethod, setPaymentMethod] = useState('GCash');
  const [gcashNumber, setGcashNumber] = useState('');
  const [showPostOrderFeedback, setShowPostOrderFeedback] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const [myOrders, setMyOrders] = useState([
    {
      id: 'ORD-1001',
      user_id: 1,
      customer: 'Aira Bee',
      email: 'aira@gmail.com',
      phone: '09277138590',
      address: 'UEP Zone 3 near Water Station, UEP Catarman, Northern Samar',
      items: '2x Iced Caramel Macchiato',
      total: 118,
      payment: 'GCash',
      status: 'Preparing',
      date: '11/15/2026',
      orderTime: '08:15:30 PM'
    }
  ]);

  const [loginLogs, setLoginLogs] = useState([
    {
      id: 'LOG-101',
      name: 'Aira Bee',
      email: 'aira@gmail.com',
      role: 'Customer',
      loginTime: '11/15/2026, 08:12:05 PM'
    }
  ]);

  const [feedbackRating, setFeedbackRating] = useState(5);
  const [feedbackComment, setFeedbackComment] = useState('');
  const [feedbackList, setFeedbackList] = useState([
    { id: 'FB-1', customer: 'Aira Bee', rating: 5, comment: 'Super sarap ng Tara Darko sa UEP branch!', date: '11/15/2026' }
  ]);
  const [adminTab, setAdminTab] = useState('orders');

  const aestheticBrandFont = {
    fontFamily: "'Playfair Display', 'Georgia', 'Times New Roman', serif",
    fontStyle: 'italic',
    letterSpacing: '0.04em'
  };

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  // Load initial data from MySQL backend if available
  useEffect(() => {
    let active = true;
    const syncFromBackend = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/bootstrap`);
        if (!res.ok) return;
        const data = await res.json();
        if (!active) return;

        if (Array.isArray(data.categories) && data.categories.length > 0) {
          setCategories(data.categories);
        }

        if (Array.isArray(data.products) && data.products.length > 0) {
          const mappedProducts = data.products.map((p, idx) => {
            const fallback = INITIAL_MENU[idx] || INITIAL_MENU[0];
            const availStr = String(p.availability ?? p.stock ?? '').trim();
            const numericStock = Number(availStr);
            const isOut =
              availStr.toLowerCase() === 'out of stock' ||
              availStr === '0' ||
              availStr.toLowerCase() === 'unavailable';

            const resolvedStock =
              !Number.isNaN(numericStock) && availStr !== ''
                ? Math.max(0, numericStock)
                : isOut
                  ? 0
                  : fallback.stock;

            return {
              ...fallback,
              product_id: p.product_id ?? fallback.product_id,
              id: p.slug || fallback.id || `prod-${p.product_id ?? idx + 1}`,
              category_id: p.category_id ?? fallback.category_id,
              name: p.product_name || fallback.name,
              description: p.description || fallback.description,
              price: Number(p.price ?? fallback.price),
              image: p.image || fallback.image,
              stock: resolvedStock,
              isAvailable: resolvedStock > 0
            };
          });
          setMenuItems(mappedProducts);
        }

        if (Array.isArray(data.orders) && data.orders.length > 0) {
          setMyOrders(
            data.orders.map((o) => ({
              id: o.order_code || `ORD-${o.order_id}`,
              user_id: o.user_id ?? null,
              customer: o.customer_name || 'Customer',
              email: o.email || '',
              phone: o.phone || '',
              address: o.address || 'UEP Zone 3 near Water Station, UEP Catarman, Northern Samar',
              items: o.items || 'Coffee Order',
              total: Number(o.total ?? o.total_amount ?? 0),
              payment: o.payment || 'GCash',
              status: o.status || o.order_status || 'Preparing',
              date: o.date_label || formatDbTimestamp(o.order_date),
              orderTime: o.time_label || ''
            }))
          );
        }

        if (Array.isArray(data.loginLogs) && data.loginLogs.length > 0) {
          setLoginLogs(
            data.loginLogs.map((l) => ({
              id: `LOG-${l.log_id}`,
              name: l.name,
              email: l.email,
              role: l.role,
              loginTime: formatDbTimestamp(l.login_at)
            }))
          );
        }

        if (Array.isArray(data.feedback)) {
          setFeedbackList(
            data.feedback.map((f) => ({
              id: `FB-${f.feedback_id}`,
              customer: f.customer_name || 'Guest',
              rating: f.rating || 5,
              comment: f.feedback_message || f.comment || '',
              date: formatDbTimestamp(f.feedback_date)
            }))
          );
        }
      } catch {
        // Keep initial state when offline / backend not started
      }
    };
    syncFromBackend();
    return () => {
      active = false;
    };
  }, []);

  // Filter orders so customers only see their own orders while Admin sees all
  const visibleOrders = (() => {
    if (!currentUser) return [];
    if (currentUser.role === 'admin') return myOrders;

    const myUserId = currentUser.user_id != null ? String(currentUser.user_id) : '';
    const myEmail = String(currentUser.email || '').trim().toLowerCase();
    const myName = String(currentUser.name || '').trim().toLowerCase();

    return myOrders.filter((ord) => {
      const ordUserId = ord.user_id != null ? String(ord.user_id) : '';
      const ordEmail = String(ord.email || '').trim().toLowerCase();
      const ordCustomer = String(ord.customer || ord.customer_name || '').trim().toLowerCase();

      if (myUserId && ordUserId) {
        return myUserId === ordUserId;
      }
      if (myEmail && ordEmail) {
        return myEmail === ordEmail;
      }
      if (myName && ordCustomer) {
        return myName === ordCustomer;
      }
      return false;
    });
  })();

  const getCategoryName = (categoryId) => {
    const found = categories.find((c) => Number(c.category_id) === Number(categoryId));
    return found ? found.category_name : `Category #${categoryId}`;
  };

  const deliveryFee = fulfillmentType === 'Delivery' ? 25 : 0;
  const cartSubtotal = cart
    .filter((item) => item.selected)
    .reduce((sum, item) => sum + item.price * item.quantity, 0);
  const grandTotal = cartSubtotal > 0 ? cartSubtotal + deliveryFee : 0;
  const codDownpayment = Math.ceil(grandTotal * 0.5);

  const handleCustomerAuth = async (e) => {
    e.preventDefault();
    const userEmail = emailInput.trim().toLowerCase();
    const customerName = nameInput.trim();
    const cleanPhone = phoneInput.trim().replace(/\s+/g, '');

    if (authMode === 'signup') {
      if (!customerName) {
        setAuthError('Please enter your full name.');
        return;
      }
      const phoneRegex = /^(09|\+639)\d{9}$/;
      if (!phoneRegex.test(cleanPhone)) {
        setAuthError('Invalid phone number! Please use format 09123456789 or +639123456789.');
        return;
      }
    }

    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/customer`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: authMode,
          name: customerName,
          email: userEmail,
          phone: cleanPhone,
          password: passwordInput
        })
      });

      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.message || 'Authentication failed.');
        return;
      }

      const exactTimestamp = formatDbTimestamp(data.loginLog?.login_at);
      const userObj = {
        user_id: data.user.user_id,
        name: data.user.name,
        email: data.user.email,
        phone: data.user.phone,
        role: 'customer',
        loginTime: exactTimestamp
      };

      setLoginLogs((prev) => [
        {
          id: data.loginLog ? `LOG-${data.loginLog.log_id}` : `LOG-${Date.now().toString().slice(-4)}`,
          name: data.user.name,
          email: data.user.email,
          role: 'Customer',
          loginTime: exactTimestamp
        },
        ...prev
      ]);

      setUserProfile((prev) => ({
        ...prev,
        user_id: data.user.user_id,
        name: data.user.name,
        email: data.user.email,
        phone: data.user.phone,
        address: data.user.address || prev.address,
        city: data.user.city || prev.city
      }));

      setAuthError('');
      setCurrentUser(userObj);
      setCurrentScreen('home');
      showToast(
        authMode === 'signin'
          ? `Welcome back to CoffeTara, ${data.user.name}!`
          : `Account created! Welcome to CoffeTara, ${data.user.name}!`
      );
    } catch {
      const currentTimestamp = formatDbTimestamp(new Date());

      if (authMode === 'signin') {
        const existingUser = registeredCustomers.find(
          (acc) => acc.email.toLowerCase() === userEmail && acc.password === passwordInput
        );
        if (!existingUser) {
          setAuthError('Invalid email or password, or account does not exist yet.');
          return;
        }

        setLoginLogs((prev) => [
          {
            id: `LOG-${Date.now().toString().slice(-4)}`,
            name: existingUser.name,
            email: existingUser.email,
            role: 'Customer',
            loginTime: currentTimestamp
          },
          ...prev
        ]);

        setUserProfile((prev) => ({
          ...prev,
          user_id: existingUser.user_id || prev.user_id,
          name: existingUser.name,
          email: existingUser.email,
          phone: existingUser.phone
        }));
        setAuthError('');
        setCurrentUser({
          user_id: existingUser.user_id || null,
          name: existingUser.name,
          email: existingUser.email,
          phone: existingUser.phone,
          role: 'customer',
          loginTime: currentTimestamp
        });
        setCurrentScreen('home');
        showToast(`Welcome back to CoffeTara, ${existingUser.name}!`);
      } else {
        if (registeredCustomers.some((acc) => acc.email.toLowerCase() === userEmail)) {
          setAuthError('An account with this email already exists. Please sign in.');
          return;
        }

        const newAccount = {
          user_id: Date.now(),
          name: customerName,
          email: userEmail,
          phone: cleanPhone,
          password: passwordInput
        };
        setRegisteredCustomers((prev) => [...prev, newAccount]);

        setLoginLogs((prev) => [
          {
            id: `LOG-${Date.now().toString().slice(-4)}`,
            name: newAccount.name,
            email: newAccount.email,
            role: 'Customer',
            loginTime: currentTimestamp
          },
          ...prev
        ]);

        setUserProfile((prev) => ({
          ...prev,
          user_id: newAccount.user_id,
          name: newAccount.name,
          email: newAccount.email,
          phone: newAccount.phone
        }));
        setAuthError('');
        setCurrentUser({
          user_id: newAccount.user_id,
          name: newAccount.name,
          email: newAccount.email,
          phone: newAccount.phone,
          role: 'customer',
          loginTime: currentTimestamp
        });
        setCurrentScreen('home');
        showToast(`Account created! Welcome to CoffeTara, ${newAccount.name}!`);
      }
    }
  };

  const handleAdminAuth = async (e) => {
    e.preventDefault();
    const cleanEmail = emailInput.trim().toLowerCase();

    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/admin`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: cleanEmail, password: passwordInput })
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.message || 'Invalid Admin credentials! Access denied.');
        return;
      }

      const exactTimestamp = formatDbTimestamp(data.loginLog?.login_at);
      setLoginLogs((prev) => [
        {
          id: data.loginLog ? `LOG-${data.loginLog.log_id}` : `LOG-${Date.now().toString().slice(-4)}`,
          name: data.user.name,
          email: data.user.email,
          role: 'Admin',
          loginTime: exactTimestamp
        },
        ...prev
      ]);

      setAuthError('');
      setCurrentUser({
        user_id: data.user.user_id,
        name: data.user.name,
        email: data.user.email,
        role: 'admin',
        loginTime: exactTimestamp
      });
      setCurrentScreen('home');
      showToast('Welcome back, CoffeTara Admin!');
    } catch {
      if (cleanEmail === 'admin@coffetara.com' && passwordInput === 'admin123') {
        const currentTimestamp = formatDbTimestamp(new Date());
        setLoginLogs((prev) => [
          {
            id: `LOG-${Date.now().toString().slice(-4)}`,
            name: 'Branch Admin (UEP)',
            email: cleanEmail,
            role: 'Admin',
            loginTime: currentTimestamp
          },
          ...prev
        ]);
        setAuthError('');
        setCurrentUser({
          name: 'Branch Admin (UEP)',
          email: cleanEmail,
          role: 'admin',
          loginTime: currentTimestamp
        });
        setCurrentScreen('home');
        showToast('Welcome back, CoffeTara Admin!');
      } else {
        setAuthError('Invalid Admin credentials! Access denied.');
      }
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setNameInput('');
    setEmailInput('');
    setPhoneInput('');
    setPasswordInput('');
    setAuthError('');
    setAuthMode('signin');
    setCurrentScreen('splash');
    showToast('Logged out successfully.');
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    setMyOrders((prev) =>
      prev.map((ord) => (ord.id === orderId ? { ...ord, status: newStatus } : ord))
    );
    showToast(`Order ${orderId} updated to ${newStatus}.`);

    try {
      await fetch(`${API_BASE_URL}/api/orders/${encodeURIComponent(orderId)}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
    } catch {
      // Handled optimistically in state
    }
  };

  const handleUpdateStock = async (id, newStock) => {
    const val = parseInt(newStock, 10);
    const stockVal = isNaN(val) ? 0 : Math.max(0, val);
    const targetItem = menuItems.find((item) => item.id === id);

    setMenuItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, stock: stockVal, isAvailable: stockVal > 0 ? item.isAvailable : false }
          : item
      )
    );

    if (targetItem?.product_id) {
      try {
        await fetch(`${API_BASE_URL}/api/products/${targetItem.product_id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ stock: stockVal })
        });
      } catch {
        // Handled in state
      }
    }
  };

  const handleUpdateProductCategory = async (id, newCategoryId) => {
    const numericCatId = Number(newCategoryId);
    const targetItem = menuItems.find((item) => item.id === id);

    setMenuItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, category_id: numericCatId } : item))
    );
    showToast('Product category updated.');

    if (targetItem?.product_id) {
      try {
        await fetch(`${API_BASE_URL}/api/products/${targetItem.product_id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ category_id: numericCatId })
        });
      } catch {
        // Handled in state
      }
    }
  };

  const handleAddToCart = (product, size = 'Medium', quantity = 1, toppings = []) => {
    const foundMenu = menuItems.find((m) => m.id === product.id);
    if (foundMenu && (!foundMenu.isAvailable || foundMenu.stock < quantity)) {
      showToast(`Sorry, ${product.name} is out of stock!`);
      return;
    }

    const toppingsCost = toppings.reduce((sum, t) => sum + t.price, 0);
    const newCartItem = {
      cartId: Date.now().toString(),
      id: product.id,
      name: product.name,
      price: product.price + toppingsCost,
      size,
      toppings: [...toppings],
      quantity,
      selected: true,
      image: product.image
    };
    setCart((prev) => [...prev, newCartItem]);
    showToast(`Added ${product.name} to cart!`);
  };

  const toggleTopping = (topping) => {
    if (selectedToppings.some((t) => t.id === topping.id)) {
      setSelectedToppings(selectedToppings.filter((t) => t.id !== topping.id));
    } else {
      setSelectedToppings([...selectedToppings, topping]);
    }
  };

  const openProductDetail = (prod) => {
    setSelectedProduct(prod);
    setProductSize('Medium');
    setSelectedToppings([]);
    setCurrentScreen('customize');
  };

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    if (!feedbackComment.trim()) return;
    const fbCode = `FB-${Date.now().toString().slice(-4)}`;
    const customerName = currentUser?.name || userProfile.name;
    const dateLabel = new Date().toLocaleDateString('en-PH', { timeZone: 'Asia/Manila' });

    const newFB = {
      id: fbCode,
      customer: customerName,
      rating: feedbackRating,
      comment: feedbackComment.trim(),
      date: dateLabel
    };

    setFeedbackList([newFB, ...feedbackList]);
    setFeedbackComment('');
    setFeedbackRating(5);
    setShowPostOrderFeedback(false);
    showToast('Thank you! Feedback submitted.');

    try {
      await fetch(`${API_BASE_URL}/api/feedback`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          feedback_code: fbCode,
          user_id: currentUser?.user_id || null,
          customer_name: customerName,
          rating: feedbackRating,
          comment: newFB.comment,
          date_label: dateLabel
        })
      });
    } catch {
      // Handled in state
    }
  };

  const handlePlaceOrder = async () => {
    const selectedCart = cart.filter((i) => i.selected);
    if (selectedCart.length === 0) {
      showToast('Please select items to checkout!');
      return;
    }

    if (fulfillmentType === 'Delivery' && !userProfile.address.trim()) {
      showToast('Please enter your delivery address before checking out!');
      return;
    }

    if ((paymentMethod === 'GCash' || paymentMethod === 'Cash on Delivery') && !gcashNumber.trim()) {
      showToast(
        paymentMethod === 'Cash on Delivery'
          ? 'Please enter your GCash number for the 50% COD downpayment!'
          : 'Please enter your GCash mobile number!'
      );
      return;
    }

    const now = new Date();
    const newOrderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    const itemsDescription = selectedCart
      .map(
        (i) =>
          `${i.quantity}x ${i.name}${i.toppings.length > 0 ? ` (+${i.toppings.map((t) => t.name).join(', ')})` : ''}`
      )
      .join(', ');

    const remainingBalance = grandTotal - codDownpayment;
    const paymentDetails =
      paymentMethod === 'GCash'
        ? `GCash Full (${gcashNumber.trim()})`
        : `COD (₱${codDownpayment}.00 GCash DP via ${gcashNumber.trim()} • Bal: ₱${remainingBalance}.00)`;

    const fullAddress = `${userProfile.address.trim()}${userProfile.city.trim() ? `, ${userProfile.city.trim()}` : ''}`;
    const dateLabel = now.toLocaleDateString('en-PH', { timeZone: 'Asia/Manila' });
    const timeLabel = now.toLocaleTimeString('en-PH', { timeZone: 'Asia/Manila' });
    const ownerUserId = currentUser?.user_id || userProfile.user_id || null;

    const newOrderObj = {
      id: newOrderId,
      user_id: ownerUserId,
      customer: currentUser?.name || userProfile.name,
      email: currentUser?.email || userProfile.email,
      phone: currentUser?.phone || userProfile.phone,
      address: fulfillmentType === 'Delivery' ? fullAddress : 'Pickup - CoffeTara UEP Catarman',
      items: itemsDescription,
      total: grandTotal,
      payment: paymentDetails,
      status: 'Preparing',
      date: dateLabel,
      orderTime: timeLabel
    };

    setMyOrders([newOrderObj, ...myOrders]);
    setCart(cart.filter((i) => !i.selected));
    setShowPostOrderFeedback(true);
    setCurrentScreen('orders');
    showToast('Order placed successfully!');

    try {
      await fetch(`${API_BASE_URL}/api/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          user_id: ownerUserId,
          subtotal: cartSubtotal,
          delivery_fee: deliveryFee,
          total_amount: grandTotal,
          order_status: 'Preparing'
        })
      });
    } catch {
      // Handled in state
    }
  };

  const handleSaveProfile = async () => {
    showToast('Profile updated successfully!');
    if (userProfile.user_id) {
      try {
        await fetch(`${API_BASE_URL}/api/users/${userProfile.user_id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: userProfile.name,
            phone: userProfile.phone,
            address: userProfile.address,
            city: userProfile.city
          })
        });
      } catch {
        // Handled in state
      }
    }
  };

  const filteredMenuItems =
    selectedCategoryId === 'all'
      ? menuItems
      : menuItems.filter((item) => Number(item.category_id) === Number(selectedCategoryId));

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: '#1c1917',
        color: '#f5f5f4',
        fontFamily: 'system-ui, -apple-system, sans-serif'
      }}
    >
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700;1,900&display=swap');`}
      </style>

      {toastMessage && (
        <div
          style={{
            position: 'fixed',
            top: '24px',
            right: '24px',
            zIndex: 100,
            backgroundColor: '#d97706',
            color: '#ffffff',
            padding: '12px 24px',
            borderRadius: '12px',
            boxShadow: '0 20px 25px -5px rgba(0,0,0,0.5)',
            fontSize: '14px',
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            border: '1px solid #fef3c7'
          }}
        >
          <Sparkles size={16} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* TOP NAVIGATION BAR */}
      <div
        style={{
          backgroundColor: '#18110b',
          padding: '16px 32px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid rgba(120, 53, 15, 0.4)',
          position: 'sticky',
          top: 0,
          zIndex: 40,
          flexWrap: 'wrap',
          gap: '12px'
        }}
      >
        <div
          style={{ display: 'flex', alignItems: 'center', gap: '16px', cursor: 'pointer' }}
          onClick={() => setCurrentScreen(currentUser ? 'home' : 'splash')}
        >
          <div
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              backgroundColor: '#3D2314',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: '2px solid #fbbf24',
              boxShadow: '0 0 12px rgba(251, 191, 36, 0.25)'
            }}
          >
            <Coffee size={22} color="#fbbf24" />
          </div>
          <div>
            <h1 style={{ margin: 0, fontSize: '23px', fontWeight: '900', color: '#fef3c7', ...aestheticBrandFont }}>
              Coffe<span style={{ color: '#fbbf24' }}>Tara</span>
            </h1>
            <span style={{ fontSize: '10px', color: '#fcd34d', fontFamily: 'monospace', fontWeight: '700', letterSpacing: '1.5px' }}>
              UEP CATARMAN BRANCH
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
          {currentUser && currentUser.role === 'customer' && (
            <>
              <button
                onClick={() => setCurrentScreen('home')}
                style={{
                  background: 'none',
                  border: 'none',
                  color: currentScreen === 'home' ? '#fbbf24' : '#fef3c7',
                  fontWeight: '600',
                  fontSize: '14px',
                  cursor: 'pointer'
                }}
              >
                Menu
              </button>
              <button
                onClick={() => setCurrentScreen('orders')}
                style={{
                  background: 'none',
                  border: 'none',
                  color: currentScreen === 'orders' ? '#fbbf24' : '#fef3c7',
                  fontWeight: '600',
                  fontSize: '14px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <ClipboardList size={15} /> Orders ({visibleOrders.length})
              </button>
              <button
                onClick={() => setCurrentScreen('profile')}
                style={{
                  background: 'none',
                  border: 'none',
                  color: currentScreen === 'profile' ? '#fbbf24' : '#fef3c7',
                  fontWeight: '600',
                  fontSize: '14px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                <User size={15} /> Profile ({currentUser.name})
              </button>
              <button
                onClick={() => setCurrentScreen('cart')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  backgroundColor: '#d97706',
                  border: 'none',
                  color: '#0c0a09',
                  fontWeight: 'bold',
                  padding: '8px 16px',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  fontSize: '14px'
                }}
              >
                <ShoppingBag size={16} />
                <span>Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})</span>
              </button>
            </>
          )}

          {currentUser && currentUser.role === 'admin' && (
            <button
              onClick={() => setCurrentScreen('home')}
              style={{
                backgroundColor: 'rgba(217, 119, 6, 0.2)',
                border: '1px solid #d97706',
                color: '#fbbf24',
                fontSize: '12px',
                fontWeight: 'bold',
                padding: '6px 12px',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                cursor: 'pointer'
              }}
            >
              <Shield size={14} /> <span style={aestheticBrandFont}>CoffeTara</span> Admin
            </button>
          )}

          {currentUser ? (
            <button
              onClick={handleLogout}
              style={{
                background: 'none',
                border: 'none',
                color: '#ef4444',
                fontWeight: 'bold',
                fontSize: '14px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 12px',
                borderRadius: '8px',
                backgroundColor: 'rgba(239, 68, 68, 0.1)'
              }}
            >
              <LogOut size={15} /> Logout
            </button>
          ) : (
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              {currentScreen !== 'auth' && (
                <button
                  onClick={() => {
                    setAuthMode('signin');
                    setNameInput('');
                    setEmailInput('');
                    setPhoneInput('');
                    setPasswordInput('');
                    setAuthError('');
                    setCurrentScreen('auth');
                  }}
                  style={{
                    backgroundColor: '#d97706',
                    border: 'none',
                    color: '#0c0a09',
                    fontWeight: 'bold',
                    fontSize: '14px',
                    padding: '8px 18px',
                    borderRadius: '10px',
                    cursor: 'pointer'
                  }}
                >
                  Customer Sign In
                </button>
              )}
              {currentScreen !== 'admin-auth' && (
                <button
                  onClick={() => {
                    setEmailInput('');
                    setPasswordInput('');
                    setAuthError('');
                    setCurrentScreen('admin-auth');
                  }}
                  style={{
                    backgroundColor: 'rgba(217, 119, 6, 0.15)',
                    border: '1px solid #d97706',
                    color: '#fbbf24',
                    fontWeight: 'bold',
                    fontSize: '13px',
                    padding: '8px 14px',
                    borderRadius: '10px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px'
                  }}
                >
                  <Shield size={14} /> Admin Portal
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          maxWidth: '1200px',
          width: '100%',
          margin: '0 auto',
          padding: '24px',
          boxSizing: 'border-box'
        }}
      >
        {currentScreen === 'splash' && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '60px 20px',
              textAlign: 'center',
              background: 'linear-gradient(180deg, #3D2314 0%, #2A180D 50%, #170E08 100%)',
              borderRadius: '24px',
              border: '1px solid rgba(120, 53, 15, 0.4)',
              minHeight: '60vh'
            }}
          >
            <div
              style={{
                width: '120px',
                height: '120px',
                borderRadius: '50%',
                backgroundColor: '#3D2314',
                border: '3px solid #fbbf24',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '24px',
                boxShadow: '0 10px 30px rgba(251, 191, 36, 0.2)'
              }}
            >
              <Coffee size={64} color="#fbbf24" />
            </div>
            <h1 style={{ fontSize: '48px', fontWeight: '900', color: '#fef3c7', margin: '0 0 8px 0', ...aestheticBrandFont }}>
              Coffe<span style={{ color: '#fbbf24' }}>Tara</span>
            </h1>
            <p style={{ color: '#fcd34d', maxWidth: '520px', margin: '0 0 28px 0', fontSize: '16px' }}>
              Freshly brewed coffee, caramel macchiatos, and refreshing drinks for UEP Catarman.
            </p>
            <button
              onClick={() => setCurrentScreen('auth')}
              style={{
                backgroundColor: '#d97706',
                color: '#0c0a09',
                border: 'none',
                padding: '14px 28px',
                borderRadius: '12px',
                fontWeight: 'bold',
                fontSize: '15px',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              <span>Start Ordering</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}

        {currentScreen === 'auth' && (
          <div
            style={{
              maxWidth: '440px',
              width: '100%',
              margin: '24px auto',
              backgroundColor: '#292524',
              padding: '32px',
              borderRadius: '20px',
              border: '1px solid rgba(120, 53, 15, 0.4)'
            }}
          >
            <h2 style={{ margin: '0 0 8px 0', color: '#fef3c7', fontSize: '24px' }}>
              {authMode === 'signin' ? 'Customer Sign In' : 'Create Customer Account'}
            </h2>
            <p style={{ margin: '0 0 20px 0', color: '#a8a29e', fontSize: '14px' }}>
              {authMode === 'signin'
                ? 'Sign in to view your menu and track your orders.'
                : 'Register your account for UEP Catarman delivery.'}
            </p>

            {authError && (
              <div
                style={{
                  backgroundColor: 'rgba(239, 68, 68, 0.15)',
                  border: '1px solid #ef4444',
                  color: '#fca5a5',
                  padding: '10px 14px',
                  borderRadius: '10px',
                  marginBottom: '16px',
                  fontSize: '13px'
                }}
              >
                {authError}
              </div>
            )}

            <form onSubmit={handleCustomerAuth} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {authMode === 'signup' && (
                <>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', marginBottom: '6px', color: '#e7e5e4' }}>
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      placeholder="e.g. Juan Dela Cruz"
                      required
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        borderRadius: '10px',
                        border: '1px solid #57534e',
                        backgroundColor: '#1c1917',
                        color: '#ffffff',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: '13px', marginBottom: '6px', color: '#e7e5e4' }}>
                      Phone Number (09XXXXXXXXX)
                    </label>
                    <input
                      type="text"
                      value={phoneInput}
                      onChange={(e) => setPhoneInput(e.target.value)}
                      placeholder="09123456789"
                      required
                      style={{
                        width: '100%',
                        padding: '10px 12px',
                        borderRadius: '10px',
                        border: '1px solid #57534e',
                        backgroundColor: '#1c1917',
                        color: '#ffffff',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>
                </>
              )}

              <div>
                <label style={{ display: 'block', fontSize: '13px', marginBottom: '6px', color: '#e7e5e4' }}>
                  Email Address
                </label>
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="you@example.com"
                  required
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: '10px',
                    border: '1px solid #57534e',
                    backgroundColor: '#1c1917',
                    color: '#ffffff',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '13px', marginBottom: '6px', color: '#e7e5e4' }}>
                  Password
                </label>
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  placeholder="Enter password"
                  required
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: '10px',
                    border: '1px solid #57534e',
                    backgroundColor: '#1c1917',
                    color: '#ffffff',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              <button
                type="submit"
                style={{
                  marginTop: '6px',
                  backgroundColor: '#d97706',
                  color: '#0c0a09',
                  border: 'none',
                  padding: '12px',
                  borderRadius: '10px',
                  fontWeight: 'bold',
                  fontSize: '15px',
                  cursor: 'pointer'
                }}
              >
                {authMode === 'signin' ? 'Sign In' : 'Sign Up'}
              </button>
            </form>

            <div style={{ marginTop: '18px', textAlign: 'center', fontSize: '13px', color: '#a8a29e' }}>
              {authMode === 'signin' ? (
                <>
                  No account yet?{' '}
                  <button
                    onClick={() => {
                      setAuthMode('signup');
                      setAuthError('');
                    }}
                    style={{ background: 'none', border: 'none', color: '#fbbf24', fontWeight: 'bold', cursor: 'pointer' }}
                  >
                    Create one
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{' '}
                  <button
                    onClick={() => {
                      setAuthMode('signin');
                      setAuthError('');
                    }}
                    style={{ background: 'none', border: 'none', color: '#fbbf24', fontWeight: 'bold', cursor: 'pointer' }}
                  >
                    Sign in
                  </button>
                </>
              )}
            </div>
          </div>
        )}

        {currentScreen === 'admin-auth' && (
          <div
            style={{
              maxWidth: '420px',
              width: '100%',
              margin: '24px auto',
              backgroundColor: '#292524',
              padding: '32px',
              borderRadius: '20px',
              border: '1px solid rgba(217, 119, 6, 0.5)'
            }}
          >
            <h2 style={{ margin: '0 0 8px 0', color: '#fbbf24', fontSize: '24px' }}>Admin Sign In</h2>
            <p style={{ margin: '0 0 20px 0', color: '#a8a29e', fontSize: '14px' }}>
              Manage orders, product availability, and view login activity.
            </p>

            {authError && (
              <div
                style={{
                  backgroundColor: 'rgba(239, 68, 68, 0.15)',
                  border: '1px solid #ef4444',
                  color: '#fca5a5',
                  padding: '10px 14px',
                  borderRadius: '10px',
                  marginBottom: '16px',
                  fontSize: '13px'
                }}
              >
                {authError}
              </div>
            )}

            <form onSubmit={handleAdminAuth} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '13px', marginBottom: '6px', color: '#e7e5e4' }}>
                  Admin Email
                </label>
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: '10px',
                    border: '1px solid #57534e',
                    backgroundColor: '#1c1917',
                    color: '#ffffff',
                    boxSizing: 'border-box'
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '13px', marginBottom: '6px', color: '#e7e5e4' }}>
                  Password
                </label>
                <input
                  type="password"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '10px 12px',
                    borderRadius: '10px',
                    border: '1px solid #57534e',
                    backgroundColor: '#1c1917',
                    color: '#ffffff',
                    boxSizing: 'border-box'
                  }}
                />
              </div>
              <button
                type="submit"
                style={{
                  marginTop: '6px',
                  backgroundColor: '#d97706',
                  color: '#0c0a09',
                  border: 'none',
                  padding: '12px',
                  borderRadius: '10px',
                  fontWeight: 'bold',
                  fontSize: '15px',
                  cursor: 'pointer'
                }}
              >
                Login as Admin
              </button>
            </form>
          </div>
        )}

        {currentScreen === 'home' && currentUser?.role === 'admin' && (
          <div>
            <div style={{ display: 'flex', gap: '12px', marginBottom: '20px', flexWrap: 'wrap' }}>
              {['orders', 'inventory', 'logs', 'feedback'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setAdminTab(tab)}
                  style={{
                    padding: '10px 18px',
                    borderRadius: '10px',
                    border: '1px solid #d97706',
                    backgroundColor: adminTab === tab ? '#d97706' : 'transparent',
                    color: adminTab === tab ? '#0c0a09' : '#fef3c7',
                    fontWeight: 'bold',
                    cursor: 'pointer',
                    textTransform: 'capitalize'
                  }}
                >
                  {tab === 'orders'
                    ? `All Orders (${myOrders.length})`
                    : tab === 'inventory'
                      ? 'Menu & Stock'
                      : tab === 'logs'
                        ? `Login Logs (${loginLogs.length})`
                        : `Feedback (${feedbackList.length})`}
                </button>
              ))}
            </div>

            {adminTab === 'orders' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {myOrders.map((ord) => (
                  <div
                    key={ord.id}
                    style={{
                      backgroundColor: '#292524',
                      padding: '18px',
                      borderRadius: '14px',
                      border: '1px solid rgba(120, 53, 15, 0.4)'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
                      <div>
                        <strong style={{ color: '#fbbf24' }}>{ord.id}</strong> — {ord.customer} ({ord.phone})
                        <div style={{ fontSize: '13px', color: '#d6d3d1', marginTop: '4px' }}>{ord.items}</div>
                        <div style={{ fontSize: '12px', color: '#a8a29e', marginTop: '2px' }}>
                          Total: ₱{ord.total} • {ord.payment} • {ord.date} {ord.orderTime}
                        </div>
                      </div>
                      <select
                        value={ord.status}
                        onChange={(e) => handleUpdateOrderStatus(ord.id, e.target.value)}
                        style={{
                          padding: '8px 12px',
                          borderRadius: '8px',
                          backgroundColor: '#1c1917',
                          color: '#fef3c7',
                          border: '1px solid #78350f'
                        }}
                      >
                        <option value="Preparing">Preparing</option>
                        <option value="Ready">Ready</option>
                        <option value="OTW">OTW</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {adminTab === 'inventory' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
                {menuItems.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      backgroundColor: '#292524',
                      padding: '16px',
                      borderRadius: '14px',
                      border: '1px solid rgba(120, 53, 15, 0.4)'
                    }}
                  >
                    <div style={{ fontWeight: 'bold', color: '#fef3c7', marginBottom: '6px' }}>{item.name}</div>
                    <div style={{ fontSize: '12px', color: '#a8a29e', marginBottom: '10px' }}>
                      Category: {getCategoryName(item.category_id)}
                    </div>
                    <label style={{ fontSize: '12px', color: '#e7e5e4', display: 'block', marginBottom: '4px' }}>
                      Stock Count:
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={item.stock}
                      onChange={(e) => handleUpdateStock(item.id, e.target.value)}
                      style={{
                        width: '100%',
                        padding: '8px',
                        borderRadius: '8px',
                        backgroundColor: '#1c1917',
                        color: '#ffffff',
                        border: '1px solid #57534e',
                        marginBottom: '10px',
                        boxSizing: 'border-box'
                      }}
                    />
                    <select
                      value={item.category_id}
                      onChange={(e) => handleUpdateProductCategory(item.id, e.target.value)}
                      style={{
                        width: '100%',
                        padding: '8px',
                        borderRadius: '8px',
                        backgroundColor: '#1c1917',
                        color: '#ffffff',
                        border: '1px solid #57534e'
                      }}
                    >
                      {categories.map((cat) => (
                        <option key={cat.category_id} value={cat.category_id}>
                          {cat.category_name}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            )}

            {adminTab === 'logs' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {loginLogs.map((log) => (
                  <div
                    key={log.id}
                    style={{
                      backgroundColor: '#292524',
                      padding: '14px',
                      borderRadius: '12px',
                      border: '1px solid rgba(120, 53, 15, 0.4)',
                      fontSize: '13px'
                    }}
                  >
                    <strong style={{ color: '#fbbf24' }}>{log.name}</strong> ({log.role}) — {log.email}
                    <div style={{ color: '#a8a29e', fontSize: '12px', marginTop: '4px' }}>{log.loginTime}</div>
                  </div>
                ))}
              </div>
            )}

            {adminTab === 'feedback' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {feedbackList.map((fb) => (
                  <div
                    key={fb.id}
                    style={{
                      backgroundColor: '#292524',
                      padding: '14px',
                      borderRadius: '12px',
                      border: '1px solid rgba(120, 53, 15, 0.4)'
                    }}
                  >
                    <div style={{ fontWeight: 'bold', color: '#fbbf24' }}>
                      {fb.customer} ({fb.rating}/5 ★)
                    </div>
                    <p style={{ margin: '6px 0', color: '#f5f5f4' }}>{fb.comment}</p>
                    <div style={{ fontSize: '12px', color: '#a8a29e' }}>{fb.date}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {currentScreen === 'home' && currentUser?.role !== 'admin' && (
          <div>
            <div
              style={{
                background: 'linear-gradient(135deg, #3D2314 0%, #29170d 100%)',
                padding: '28px',
                borderRadius: '20px',
                marginBottom: '24px',
                border: '1px solid rgba(251, 191, 36, 0.25)'
              }}
            >
              <div style={{ fontSize: '11px', color: '#fbbf24', fontWeight: 'bold', letterSpacing: '1.5px', marginBottom: '6px' }}>
                UEP CATARMAN EXCLUSIVE
              </div>
              <h2 style={{ margin: '0 0 8px 0', fontSize: '30px', color: '#fef3c7' }}>
                Freshly Brewed For Campus Life
              </h2>
              <p style={{ margin: 0, color: '#e7e5e4', fontSize: '14px' }}>
                Welcome{currentUser?.name ? `, ${currentUser.name}` : ''}! Pick your favorite drinks and customize your order.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
              <button
                onClick={() => setSelectedCategoryId('all')}
                style={{
                  padding: '8px 16px',
                  borderRadius: '999px',
                  border: 'none',
                  backgroundColor: selectedCategoryId === 'all' ? '#d97706' : '#292524',
                  color: selectedCategoryId === 'all' ? '#0c0a09' : '#fef3c7',
                  fontWeight: 'bold',
                  fontSize: '13px',
                  cursor: 'pointer'
                }}
              >
                All ({menuItems.length})
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.category_id}
                  onClick={() => setSelectedCategoryId(cat.category_id)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '999px',
                    border: 'none',
                    backgroundColor: Number(selectedCategoryId) === Number(cat.category_id) ? '#d97706' : '#292524',
                    color: Number(selectedCategoryId) === Number(cat.category_id) ? '#0c0a09' : '#fef3c7',
                    fontWeight: 'bold',
                    fontSize: '13px',
                    cursor: 'pointer'
                  }}
                >
                  {cat.category_name}
                </button>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
              {filteredMenuItems.map((prod) => (
                <div
                  key={prod.id}
                  style={{
                    backgroundColor: '#292524',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    border: '1px solid rgba(120, 53, 15, 0.35)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between'
                  }}
                >
                  <div>
                    <img
                      src={prod.image}
                      alt={prod.name}
                      style={{ width: '100%', height: '160px', objectFit: 'cover', display: 'block' }}
                    />
                    <div style={{ padding: '16px' }}>
                      <div style={{ fontSize: '11px', color: '#fbbf24', fontWeight: 'bold', marginBottom: '4px' }}>
                        {getCategoryName(prod.category_id)}
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                        <h3 style={{ margin: 0, fontSize: '17px', color: '#fef3c7' }}>{prod.name}</h3>
                        <span style={{ fontWeight: 'bold', color: '#fbbf24' }}>₱{Number(prod.price).toFixed(2)}</span>
                      </div>
                      <p style={{ margin: '8px 0 0 0', fontSize: '13px', color: '#a8a29e' }}>{prod.description}</p>
                    </div>
                  </div>

                  <div style={{ padding: '0 16px 16px 16px', display: 'flex', gap: '8px' }}>
                    <button
                      onClick={() => openProductDetail(prod)}
                      style={{
                        flex: 1,
                        backgroundColor: '#d97706',
                        color: '#0c0a09',
                        border: 'none',
                        padding: '10px',
                        borderRadius: '10px',
                        fontWeight: 'bold',
                        fontSize: '13px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px'
                      }}
                    >
                      <Plus size={15} /> Customize & Add
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentScreen === 'customize' && selectedProduct && (
          <div
            style={{
              maxWidth: '640px',
              width: '100%',
              margin: '16px auto',
              backgroundColor: '#292524',
              padding: '24px',
              borderRadius: '20px',
              border: '1px solid rgba(120, 53, 15, 0.4)'
            }}
          >
            <button
              onClick={() => setCurrentScreen('home')}
              style={{
                background: 'none',
                border: 'none',
                color: '#fbbf24',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                cursor: 'pointer',
                marginBottom: '16px',
                fontWeight: 'bold'
              }}
            >
              <ChevronLeft size={18} /> Back to Menu
            </button>

            <h2 style={{ margin: '0 0 8px 0', color: '#fef3c7' }}>{selectedProduct.name}</h2>
            <p style={{ margin: '0 0 18px 0', color: '#a8a29e', fontSize: '14px' }}>{selectedProduct.description}</p>

            <div style={{ marginBottom: '18px' }}>
              <div style={{ fontSize: '13px', fontWeight: 'bold', marginBottom: '8px', color: '#e7e5e4' }}>Size:</div>
              <div style={{ display: 'flex', gap: '10px' }}>
                {['Small', 'Medium', 'Large'].map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setProductSize(sz)}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '10px',
                      border: '1px solid #d97706',
                      backgroundColor: productSize === sz ? '#d97706' : 'transparent',
                      color: productSize === sz ? '#0c0a09' : '#fef3c7',
                      fontWeight: 'bold',
                      cursor: 'pointer'
                    }}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: '22px' }}>
              <div style={{ fontSize: '13px', fontWeight: 'bold', marginBottom: '8px', color: '#e7e5e4' }}>Add-ons:</div>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {TOPPINGS_OPTIONS.map((top) => {
                  const active = selectedToppings.some((t) => t.id === top.id);
                  return (
                    <button
                      key={top.id}
                      onClick={() => toggleTopping(top)}
                      style={{
                        padding: '8px 14px',
                        borderRadius: '10px',
                        border: '1px solid #78350f',
                        backgroundColor: active ? 'rgba(217, 119, 6, 0.25)' : '#1c1917',
                        color: active ? '#fbbf24' : '#e7e5e4',
                        cursor: 'pointer',
                        fontSize: '13px'
                      }}
                    >
                      {top.name} (+₱{top.price})
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              onClick={() => {
                handleAddToCart(selectedProduct, productSize, productQty, selectedToppings);
                setCurrentScreen('cart');
              }}
              style={{
                width: '100%',
                backgroundColor: '#d97706',
                color: '#0c0a09',
                border: 'none',
                padding: '12px',
                borderRadius: '12px',
                fontWeight: 'bold',
                fontSize: '15px',
                cursor: 'pointer'
              }}
            >
              Add to Cart — ₱
              {(selectedProduct.price + selectedToppings.reduce((s, t) => s + t.price, 0)).toFixed(2)}
            </button>
          </div>
        )}

        {currentScreen === 'cart' && (
          <div
            style={{
              maxWidth: '720px',
              width: '100%',
              margin: '16px auto',
              backgroundColor: '#292524',
              padding: '24px',
              borderRadius: '20px',
              border: '1px solid rgba(120, 53, 15, 0.4)'
            }}
          >
            <h2 style={{ margin: '0 0 16px 0', color: '#fef3c7' }}>Your Cart</h2>
            {cart.length === 0 ? (
              <p style={{ color: '#a8a29e' }}>Your cart is empty.</p>
            ) : (
              <>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
                  {cart.map((item) => (
                    <div
                      key={item.cartId}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        backgroundColor: '#1c1917',
                        padding: '12px 16px',
                        borderRadius: '12px'
                      }}
                    >
                      <div>
                        <div style={{ fontWeight: 'bold', color: '#fef3c7' }}>
                          {item.quantity}x {item.name} ({item.size})
                        </div>
                        {item.toppings.length > 0 && (
                          <div style={{ fontSize: '12px', color: '#a8a29e' }}>
                            +{item.toppings.map((t) => t.name).join(', ')}
                          </div>
                        )}
                      </div>
                      <div style={{ fontWeight: 'bold', color: '#fbbf24' }}>
                        ₱{(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{ marginBottom: '14px' }}>
                  <label style={{ display: 'block', fontSize: '13px', marginBottom: '6px', color: '#e7e5e4' }}>
                    Delivery Address
                  </label>
                  <input
                    type="text"
                    value={userProfile.address}
                    onChange={(e) => setUserProfile({ ...userProfile, address: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '10px',
                      border: '1px solid #57534e',
                      backgroundColor: '#1c1917',
                      color: '#ffffff',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div style={{ marginBottom: '14px' }}>
                  <label style={{ display: 'block', fontSize: '13px', marginBottom: '6px', color: '#e7e5e4' }}>
                    Payment Method
                  </label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '10px',
                      border: '1px solid #57534e',
                      backgroundColor: '#1c1917',
                      color: '#ffffff'
                    }}
                  >
                    <option value="GCash">GCash</option>
                    <option value="Cash on Delivery">Cash on Delivery (50% GCash DP)</option>
                  </select>
                </div>

                <div style={{ marginBottom: '18px' }}>
                  <label style={{ display: 'block', fontSize: '13px', marginBottom: '6px', color: '#e7e5e4' }}>
                    GCash Number
                  </label>
                  <input
                    type="text"
                    value={gcashNumber}
                    onChange={(e) => setGcashNumber(e.target.value)}
                    placeholder="09123456789"
                    style={{
                      width: '100%',
                      padding: '10px 12px',
                      borderRadius: '10px',
                      border: '1px solid #57534e',
                      backgroundColor: '#1c1917',
                      color: '#ffffff',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div style={{ marginBottom: '18px', fontSize: '15px', color: '#fef3c7' }}>
                  Subtotal: ₱{cartSubtotal.toFixed(2)} + Delivery: ₱{deliveryFee.toFixed(2)} ={' '}
                  <strong style={{ color: '#fbbf24' }}>₱{grandTotal.toFixed(2)}</strong>
                </div>

                <button
                  onClick={handlePlaceOrder}
                  style={{
                    width: '100%',
                    backgroundColor: '#d97706',
                    color: '#0c0a09',
                    border: 'none',
                    padding: '12px',
                    borderRadius: '12px',
                    fontWeight: 'bold',
                    fontSize: '15px',
                    cursor: 'pointer'
                  }}
                >
                  Place Order
                </button>
              </>
            )}
          </div>
        )}

        {currentScreen === 'orders' && (
          <div style={{ maxWidth: '800px', width: '100%', margin: '16px auto' }}>
            <h2 style={{ margin: '0 0 16px 0', color: '#fef3c7' }}>My Orders</h2>

            {showPostOrderFeedback && (
              <form
                onSubmit={handleFeedbackSubmit}
                style={{
                  backgroundColor: '#292524',
                  padding: '16px',
                  borderRadius: '14px',
                  marginBottom: '18px',
                  border: '1px solid #d97706'
                }}
              >
                <div style={{ fontWeight: 'bold', color: '#fbbf24', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <MessageSquare size={16} /> Rate your order
                </div>
                <input
                  type="text"
                  value={feedbackComment}
                  onChange={(e) => setFeedbackComment(e.target.value)}
                  placeholder="Share your feedback..."
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    border: '1px solid #57534e',
                    backgroundColor: '#1c1917',
                    color: '#ffffff',
                    marginBottom: '10px',
                    boxSizing: 'border-box'
                  }}
                />
                <button
                  type="submit"
                  style={{
                    backgroundColor: '#d97706',
                    color: '#0c0a09',
                    border: 'none',
                    padding: '8px 16px',
                    borderRadius: '8px',
                    fontWeight: 'bold',
                    cursor: 'pointer'
                  }}
                >
                  Submit Feedback
                </button>
              </form>
            )}

            {visibleOrders.length === 0 ? (
              <div
                style={{
                  backgroundColor: '#292524',
                  padding: '24px',
                  borderRadius: '14px',
                  color: '#a8a29e'
                }}
              >
                You have no orders yet.
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {visibleOrders.map((ord) => (
                  <div
                    key={ord.id}
                    style={{
                      backgroundColor: '#292524',
                      padding: '18px',
                      borderRadius: '14px',
                      border: '1px solid rgba(120, 53, 15, 0.4)'
                    }}
                  >
                    <div style={{ fontWeight: 'bold', color: '#fbbf24' }}>
                      {ord.id} — {ord.customer} ({ord.phone})
                    </div>
                    <div style={{ marginTop: '6px', color: '#f5f5f4', fontSize: '14px' }}>{ord.items}</div>
                    <div style={{ marginTop: '6px', fontSize: '13px', color: '#d6d3d1' }}>
                      Address: {ord.address}
                    </div>
                    <div style={{ marginTop: '6px', fontSize: '13px', color: '#fbbf24' }}>
                      Status: {ord.status} • Total: ₱{ord.total}
                    </div>
                    <div style={{ marginTop: '4px', fontSize: '12px', color: '#a8a29e' }}>
                      Payment: {ord.payment} • Placed at: {ord.date} {ord.orderTime}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {currentScreen === 'profile' && (
          <div
            style={{
              maxWidth: '500px',
              width: '100%',
              margin: '16px auto',
              backgroundColor: '#292524',
              padding: '24px',
              borderRadius: '20px',
              border: '1px solid rgba(120, 53, 15, 0.4)'
            }}
          >
            <h2 style={{ margin: '0 0 16px 0', color: '#fef3c7' }}>My Profile</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '13px', marginBottom: '4px', color: '#e7e5e4' }}>Name</label>
                <input
                  type="text"
                  value={userProfile.name}
                  onChange={(e) => setUserProfile({ ...userProfile, name: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '10px',
                    borderRadius: '10px',
                    border: '1px solid #57534e',
                    backgroundColor: '#1c1917',
                    color: '#ffffff',
                    boxSizing: 'border-box'
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '13px', marginBottom: '4px', color: '#e7e5e4' }}>Phone</label>
                <input
                  type="text"
                  value={userProfile.phone}
                  onChange={(e) => setUserProfile({ ...userProfile, phone: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '10px',
                    borderRadius: '10px',
                    border: '1px solid #57534e',
                    backgroundColor: '#1c1917',
                    color: '#ffffff',
                    boxSizing: 'border-box'
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '13px', marginBottom: '4px', color: '#e7e5e4' }}>Address</label>
                <input
                  type="text"
                  value={userProfile.address}
                  onChange={(e) => setUserProfile({ ...userProfile, address: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '10px',
                    borderRadius: '10px',
                    border: '1px solid #57534e',
                    backgroundColor: '#1c1917',
                    color: '#ffffff',
                    boxSizing: 'border-box'
                  }}
                />
              </div>
              <button
                onClick={handleSaveProfile}
                style={{
                  marginTop: '8px',
                  backgroundColor: '#d97706',
                  color: '#0c0a09',
                  border: 'none',
                  padding: '12px',
                  borderRadius: '10px',
                  fontWeight: 'bold',
                  cursor: 'pointer'
                }}
              >
                Save Profile
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}