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
    image: 'https://cf-images.assettype.com/sunstar%2Fimport%2Fuploads%2Fimages%2F2023%2F08%2F20%2F457910.jpg?w=480&auto=format%2Ccompress',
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
          setMenuItems(
            data.products.map((p) => ({
              product_id: p.product_id,
              id: p.slug || String(p.product_id),
              category_id: Number(p.category_id),
              name: p.product_name,
              description: p.description || '',
              price: Number(p.price),
              image: p.image || INITIAL_MENU[0].image,
              stock: Number(p.stock),
              isAvailable: Boolean(p.is_available),
              badge: p.badge || undefined,
              rating: Number(p.rating || 4.8)
            }))
          );
        }

        if (Array.isArray(data.orders) && data.orders.length > 0) {
          setMyOrders(
            data.orders.map((o) => ({
              id: o.order_code,
              customer: o.customer_name,
              email: o.email,
              phone: o.phone,
              address: o.address,
              items: o.items,
              total: Number(o.total),
              payment: o.payment,
              status: o.status,
              date: o.date_label,
              orderTime: o.time_label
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

        if (Array.isArray(data.feedback) && data.feedback.length > 0) {
          setFeedbackList(
            data.feedback.map((f) => ({
              id: f.feedback_code,
              customer: f.customer_name,
              rating: Number(f.rating),
              comment: f.comment,
              date: f.date_label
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
      // Local fallback if backend server is not running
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
          name: existingUser.name,
          email: existingUser.email,
          phone: existingUser.phone
        }));
        setAuthError('');
        setCurrentUser({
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
          name: newAccount.name,
          email: newAccount.email,
          phone: newAccount.phone
        }));
        setAuthError('');
        setCurrentUser({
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
      .map((i) => `${i.quantity}x ${i.name}${i.toppings.length > 0 ? ` (+${i.toppings.map((t) => t.name).join(', ')})` : ''}`)
      .join(', ');

    const remainingBalance = grandTotal - codDownpayment;
    const paymentDetails =
      paymentMethod === 'GCash'
        ? `GCash Full (${gcashNumber.trim()})`
        : `COD (₱${codDownpayment}.00 GCash DP via ${gcashNumber.trim()} • Bal: ₱${remainingBalance}.00)`;

    const fullAddress = `${userProfile.address.trim()}${userProfile.city.trim() ? `, ${userProfile.city.trim()}` : ''}`;
    const dateLabel = now.toLocaleDateString('en-PH', { timeZone: 'Asia/Manila' });
    const timeLabel = now.toLocaleTimeString('en-PH', { timeZone: 'Asia/Manila' });

    const newOrderObj = {
      id: newOrderId,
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
          order_code: newOrderId,
          user_id: currentUser?.user_id || null,
          customer_name: newOrderObj.customer,
          email: newOrderObj.email,
          phone: newOrderObj.phone,
          address: newOrderObj.address,
          items: itemsDescription,
          total: grandTotal,
          payment: paymentDetails,
          status: 'Preparing',
          date_label: dateLabel,
          time_label: timeLabel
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
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#1c1917', color: '#f5f5f4', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,700;1,900&display=swap');`}
      </style>

      {toastMessage && (
        <div style={{ position: 'fixed', top: '24px', right: '24px', zIndex: 100, backgroundColor: '#d97706', color: '#ffffff', padding: '12px 24px', borderRadius: '12px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.5)', fontSize: '14px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid #fef3c7' }}>
          <Sparkles size={16} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* TOP NAVIGATION BAR */}
      <div style={{ backgroundColor: '#18110b', padding: '16px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(120, 53, 15, 0.4)', position: 'sticky', top: 0, zIndex: 40, flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', cursor: 'pointer' }} onClick={() => setCurrentScreen(currentUser ? 'home' : 'splash')}>
          <div style={{ width: '44px', height: '44px', borderRadius: '50%', backgroundColor: '#3D2314', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #fbbf24', boxShadow: '0 0 12px rgba(251, 191, 36, 0.25)' }}>
            <Coffee size={22} color="#fbbf24" />
          </div>
          <div>
            <h1 style={{ margin: 0, fontSize: '23px', fontWeight: '900', color: '#fef3c7', ...aestheticBrandFont }}>
              Coffe<span style={{ color: '#fbbf24' }}>Tara</span>
            </h1>
            <span style={{ fontSize: '10px', color: '#fcd34d', fontFamily: 'monospace', fontWeight: '700', letterSpacing: '1.5px' }}>UEP CATARMAN BRANCH</span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
          {currentUser && currentUser.role === 'customer' && (
            <>
              <button onClick={() => setCurrentScreen('home')} style={{ background: 'none', border: 'none', color: currentScreen === 'home' ? '#fbbf24' : '#fef3c7', fontWeight: '600', fontSize: '14px', cursor: 'pointer' }}>Menu</button>
              <button onClick={() => setCurrentScreen('orders')} style={{ background: 'none', border: 'none', color: currentScreen === 'orders' ? '#fbbf24' : '#fef3c7', fontWeight: '600', fontSize: '14px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <ClipboardList size={15} /> Orders ({myOrders.length})
              </button>
              <button onClick={() => setCurrentScreen('profile')} style={{ background: 'none', border: 'none', color: currentScreen === 'profile' ? '#fbbf24' : '#fef3c7', fontWeight: '600', fontSize: '14px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <User size={15} /> Profile ({currentUser.name})
              </button>
              <button onClick={() => setCurrentScreen('cart')} style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: '#d97706', border: 'none', color: '#0c0a09', fontWeight: 'bold', padding: '8px 16px', borderRadius: '10px', cursor: 'pointer', fontSize: '14px' }}>
                <ShoppingBag size={16} />
                <span>Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})</span>
              </button>
            </>
          )}

          {currentUser && currentUser.role === 'admin' && (
            <button
              onClick={() => setCurrentScreen('home')}
              style={{ backgroundColor: 'rgba(217, 119, 6, 0.2)', border: '1px solid #d97706', color: '#fbbf24', fontSize: '12px', fontWeight: 'bold', padding: '6px 12px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}
            >
              <Shield size={14} /> <span style={aestheticBrandFont}>CoffeTara</span> Admin
            </button>
          )}

          {currentUser ? (
            <button onClick={handleLogout} style={{ background: 'none', border: 'none', color: '#ef4444', fontWeight: 'bold', fontSize: '14px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '8px', backgroundColor: 'rgba(239, 68, 68, 0.1)' }}>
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
                  style={{ backgroundColor: '#d97706', border: 'none', color: '#0c0a09', fontWeight: 'bold', fontSize: '14px', padding: '8px 18px', borderRadius: '10px', cursor: 'pointer' }}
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
                  style={{ backgroundColor: 'rgba(217, 119, 6, 0.15)', border: '1px solid #d97706', color: '#fbbf24', fontWeight: 'bold', fontSize: '13px', padding: '8px 14px', borderRadius: '10px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
                >
                  <Shield size={14} /> Admin Portal
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* MAIN CONTENT AREA */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', maxWidth: '1200px', width: '100%', margin: '0 auto', padding: '24px', boxSizing: 'border-box' }}>
        {currentScreen === 'splash' && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '60px 20px', textAlign: 'center', background: 'linear-gradient(180deg, #3D2314 0%, #2A180D 50%, #170E08 100%)', borderRadius: '24px', border: '1px solid rgba(120, 53, 15, 0.4)', minHeight: '60vh' }}>
            <div style={{ width: '120px', height: '120px', borderRadius: '50%', backgroundColor: '#3D2314', border: '3px solid #fbbf24', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px', boxShadow: '0 10px 30px rgba(251, 191, 36, 0.2)' }}>
              <Coffee size={64} color="#fbbf24" />
            </div>
            <h1 style={{ fontSize: '54px', fontWeight: '900', color: '#fef3c7', margin: '0 0 12px 0', textShadow: '0 4px 20px rgba(217, 119, 6, 0.4)', ...aestheticBrandFont }}>
              Coffe<span style={{ color: '#fbbf24' }}>Tara</span>
            </h1>
            <p style={{ fontSize: '16px', color: '#d6d3d1', maxWidth: '500px', margin: '0 0 32px 0', lineHeight: 1.6 }}>
              <span style={{ ...aestheticBrandFont, color: '#fbbf24', fontSize: '18px' }}>Tara na, kape na!</span> Premium brewed macchiatos & artisanal drinks crafted fresh daily for UEP Catarman students & coffee lovers.
            </p>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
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
                style={{ padding: '16px 36px', backgroundColor: '#d97706', color: '#0c0a09', fontWeight: 'bold', borderRadius: '16px', border: 'none', fontSize: '16px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' }}
              >
                <span>Customer Sign In</span>
                <ArrowRight size={20} />
              </button>
              <button
                onClick={() => {
                  setEmailInput('');
                  setPasswordInput('');
                  setAuthError('');
                  setCurrentScreen('admin-auth');
                }}
                style={{ padding: '16px 32px', backgroundColor: '#2a1a11', color: '#fbbf24', border: '1px solid #d97706', fontWeight: 'bold', borderRadius: '16px', fontSize: '16px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                <Shield size={18} />
                <span>Admin Login</span>
              </button>
            </div>
          </div>
        )}

        {currentScreen === 'auth' && (
          <div style={{ maxWidth: '440px', margin: '30px auto', width: '100%', backgroundColor: '#20150e', borderRadius: '24px', padding: '36px', border: '1px solid rgba(120, 53, 15, 0.4)', boxSizing: 'border-box' }}>
            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <div style={{ width: '50px', height: '50px', borderRadius: '50%', backgroundColor: '#3D2314', border: '2px solid #fbbf24', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px auto' }}>
                <Coffee size={24} color="#fbbf24" />
              </div>
              <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#fef3c7', margin: '0 0 6px 0' }}>
                {authMode === 'signin' ? (
                  <>
                    <span style={{ ...aestheticBrandFont, color: '#fbbf24' }}>CoffeTara</span> Customer Sign In
                  </>
                ) : (
                  <>
                    Create <span style={{ ...aestheticBrandFont, color: '#fbbf24' }}>CoffeTara</span> Account
                  </>
                )}
              </h2>
              <p style={{ color: '#a8a29e', fontSize: '13px', margin: 0 }}>
                {authMode === 'signin'
                  ? 'Sign in with your email and password.'
                  : 'Register with your verified PH mobile number to order.'}
              </p>
            </div>

            {authError && (
              <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.15)', border: '1px solid #ef4444', color: '#fca5a5', padding: '10px 14px', borderRadius: '10px', fontSize: '13px', marginBottom: '16px' }}>
                {authError}
              </div>
            )}

            <form onSubmit={handleCustomerAuth} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {authMode === 'signup' && (
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', color: '#d6d3d1', marginBottom: '6px' }}>Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    required
                    style={{ width: '100%', padding: '12px 14px', borderRadius: '10px', backgroundColor: '#18100b', border: '1px solid #44403c', color: '#fff', fontSize: '14px', boxSizing: 'border-box' }}
                  />
                </div>
              )}

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', color: '#d6d3d1', marginBottom: '6px' }}>Email Address</label>
                <input
                  type="email"
                  placeholder="your.email@gmail.com"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  required
                  style={{ width: '100%', padding: '12px 14px', borderRadius: '10px', backgroundColor: '#18100b', border: '1px solid #44403c', color: '#fff', fontSize: '14px', boxSizing: 'border-box' }}
                />
              </div>

              {authMode === 'signup' && (
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', color: '#d6d3d1', marginBottom: '6px' }}>Phone Number (PH Mobile)</label>
                  <input
                    type="text"
                    placeholder="09123456789"
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    required
                    style={{ width: '100%', padding: '12px 14px', borderRadius: '10px', backgroundColor: '#18100b', border: '1px solid #44403c', color: '#fff', fontSize: '14px', boxSizing: 'border-box' }}
                  />
                  <span style={{ fontSize: '10px', color: '#a8a29e', marginTop: '4px', display: 'block' }}>Format: 09XXXXXXXXX or +639XXXXXXXXX</span>
                </div>
              )}

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', color: '#d6d3d1', marginBottom: '6px' }}>Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  required
                  style={{ width: '100%', padding: '12px 14px', borderRadius: '10px', backgroundColor: '#18100b', border: '1px solid #44403c', color: '#fff', fontSize: '14px', boxSizing: 'border-box' }}
                />
              </div>

              <button
                type="submit"
                style={{ width: '100%', padding: '14px', backgroundColor: '#d97706', color: '#0c0a09', fontWeight: 'bold', borderRadius: '12px', border: 'none', fontSize: '15px', cursor: 'pointer', marginTop: '6px' }}
              >
                {authMode === 'signin' ? 'Sign In to CoffeTara' : 'Create Account & Start Ordering'}
              </button>
            </form>

            <div style={{ textAlign: 'center', marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button
                type="button"
                onClick={() => {
                  setAuthMode(authMode === 'signin' ? 'signup' : 'signin');
                  setAuthError('');
                }}
                style={{ background: 'none', border: 'none', color: '#fbbf24', fontSize: '13px', fontWeight: 'bold', cursor: 'pointer', textDecoration: 'underline' }}
              >
                {authMode === 'signin' ? "Don't have an account? Create one" : 'Already have an account? Sign In'}
              </button>

              <button onClick={() => setCurrentScreen('splash')} style={{ background: 'none', border: 'none', color: '#a8a29e', fontSize: '12px', cursor: 'pointer' }}>
                &larr; Back to Welcome Screen
              </button>
            </div>
          </div>
        )}

        {currentScreen === 'admin-auth' && (
          <div style={{ maxWidth: '440px', margin: '30px auto', width: '100%', backgroundColor: '#20150e', borderRadius: '24px', padding: '36px', border: '1px solid rgba(120, 53, 15, 0.4)', boxSizing: 'border-box' }}>
            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <div style={{ width: '50px', height: '50px', borderRadius: '50%', backgroundColor: '#3D2314', border: '2px solid #d97706', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px auto' }}>
                <Shield size={24} color="#fbbf24" />
              </div>
              <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#fef3c7', margin: '0 0 6px 0' }}>
                <span style={{ ...aestheticBrandFont, color: '#fbbf24' }}>CoffeTara</span> Admin Portal
              </h2>
              <p style={{ color: '#a8a29e', fontSize: '13px', margin: 0 }}>Secure branch management for UEP Catarman</p>
            </div>

            {authError && (
              <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.15)', border: '1px solid #ef4444', color: '#fca5a5', padding: '10px 14px', borderRadius: '10px', fontSize: '13px', marginBottom: '16px' }}>
                {authError}
              </div>
            )}

            <form onSubmit={handleAdminAuth} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', color: '#d6d3d1', marginBottom: '6px' }}>Admin Email</label>
                <input
                  type="email"
                  placeholder="admin@coffetara.com"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  required
                  style={{ width: '100%', padding: '12px 14px', borderRadius: '10px', backgroundColor: '#18100b', border: '1px solid #44403c', color: '#fff', fontSize: '14px', boxSizing: 'border-box' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'bold', color: '#d6d3d1', marginBottom: '6px' }}>Admin Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={passwordInput}
                  onChange={(e) => setPasswordInput(e.target.value)}
                  required
                  style={{ width: '100%', padding: '12px 14px', borderRadius: '10px', backgroundColor: '#18100b', border: '1px solid #44403c', color: '#fff', fontSize: '14px', boxSizing: 'border-box' }}
                />
              </div>
              <button
                type="submit"
                style={{ width: '100%', padding: '14px', backgroundColor: '#d97706', color: '#0c0a09', fontWeight: 'bold', borderRadius: '12px', border: 'none', fontSize: '15px', cursor: 'pointer', marginTop: '8px' }}
              >
                Login to Admin Dashboard
              </button>
            </form>

            <div style={{ textAlign: 'center', marginTop: '16px' }}>
              <button onClick={() => setCurrentScreen('splash')} style={{ background: 'none', border: 'none', color: '#a8a29e', fontSize: '12px', cursor: 'pointer' }}>
                &larr; Back to Welcome Screen
              </button>
            </div>
          </div>
        )}

        {currentScreen === 'home' && currentUser && (
          <div>
            {currentUser.role === 'admin' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div style={{ backgroundColor: '#20150e', padding: '24px', borderRadius: '20px', border: '1px solid rgba(120, 53, 15, 0.4)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
                  <div>
                    <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#fef3c7', margin: '0 0 4px 0' }}>
                      <span style={{ ...aestheticBrandFont, color: '#fbbf24' }}>CoffeTara</span> Admin Dashboard
                    </h2>
                    <p style={{ color: '#a8a29e', fontSize: '13px', margin: 0 }}>Managing UEP Catarman Branch Inventory & Customer Orders</p>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <button onClick={() => setAdminTab('orders')} style={{ padding: '8px 16px', borderRadius: '10px', backgroundColor: adminTab === 'orders' ? '#d97706' : '#18100b', color: adminTab === 'orders' ? '#0c0a09' : '#f5f5f4', fontWeight: 'bold', border: '1px solid #44403c', cursor: 'pointer', fontSize: '13px' }}>
                      Customer Orders ({myOrders.length})
                    </button>
                    <button onClick={() => setAdminTab('inventory')} style={{ padding: '8px 16px', borderRadius: '10px', backgroundColor: adminTab === 'inventory' ? '#d97706' : '#18100b', color: adminTab === 'inventory' ? '#0c0a09' : '#f5f5f4', fontWeight: 'bold', border: '1px solid #44403c', cursor: 'pointer', fontSize: '13px' }}>
                      Inventory Stock
                    </button>
                    <button onClick={() => setAdminTab('logs')} style={{ padding: '8px 16px', borderRadius: '10px', backgroundColor: adminTab === 'logs' ? '#d97706' : '#18100b', color: adminTab === 'logs' ? '#0c0a09' : '#f5f5f4', fontWeight: 'bold', border: '1px solid #44403c', cursor: 'pointer', fontSize: '13px' }}>
                      Login Audit Log ({loginLogs.length})
                    </button>
                    <button onClick={() => setAdminTab('feedback')} style={{ padding: '8px 16px', borderRadius: '10px', backgroundColor: adminTab === 'feedback' ? '#d97706' : '#18100b', color: adminTab === 'feedback' ? '#0c0a09' : '#f5f5f4', fontWeight: 'bold', border: '1px solid #44403c', cursor: 'pointer', fontSize: '13px' }}>
                      Feedback ({feedbackList.length})
                    </button>
                  </div>
                </div>

                {adminTab === 'orders' && (
                  <div style={{ backgroundColor: '#20150e', padding: '24px', borderRadius: '20px', border: '1px solid rgba(120, 53, 15, 0.4)' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#fbbf24', marginTop: 0, marginBottom: '16px' }}>Incoming Customer Orders & Exact Timestamps</h3>
                    <div style={{ overflowX: 'auto' }}>
                      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px' }}>
                        <thead>
                          <tr style={{ borderBottom: '1px solid #44403c', color: '#d97706' }}>
                            <th style={{ padding: '12px' }}>Order ID</th>
                            <th style={{ padding: '12px' }}>Customer & Address</th>
                            <th style={{ padding: '12px' }}>Order Details</th>
                            <th style={{ padding: '12px' }}>Payment & Phone</th>
                            <th style={{ padding: '12px' }}>Timestamp</th>
                            <th style={{ padding: '12px' }}>Total</th>
                            <th style={{ padding: '12px' }}>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {myOrders.map((ord) => (
                            <tr key={ord.id} style={{ borderBottom: '1px solid #2a1a11' }}>
                              <td style={{ padding: '12px', fontWeight: 'bold', color: '#fbbf24' }}>{ord.id}</td>
                              <td style={{ padding: '12px' }}>
                                <div>{ord.customer}</div>
                                <div style={{ fontSize: '11px', color: '#a8a29e' }}>{ord.email} • {ord.phone}</div>
                                {ord.address && <div style={{ fontSize: '11px', color: '#fcd34d', marginTop: '2px' }}>{ord.address}</div>}
                              </td>
                              <td style={{ padding: '12px', color: '#d6d3d1' }}>{ord.items}</td>
                              <td style={{ padding: '12px' }}>{ord.payment}</td>
                              <td style={{ padding: '12px', color: '#38bdf8', fontSize: '13px' }}>
                                <div>{ord.date}</div>
                                <div style={{ fontSize: '11px', color: '#a8a29e' }}>{ord.orderTime}</div>
                              </td>
                              <td style={{ padding: '12px', fontWeight: 'bold', color: '#4ade80' }}>₱{ord.total}.00</td>
                              <td style={{ padding: '12px' }}>
                                <select
                                  value={ord.status || 'Preparing'}
                                  onChange={(e) => handleUpdateOrderStatus(ord.id, e.target.value)}
                                  style={{ padding: '6px 10px', borderRadius: '8px', backgroundColor: '#18100b', border: '1px solid #d97706', color: '#fef3c7', fontSize: '13px', fontWeight: 'bold', cursor: 'pointer' }}
                                >
                                  <option value="Preparing">Preparing</option>
                                  <option value="Ready">Ready</option>
                                  <option value="OTW">OTW</option>
                                </select>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {adminTab === 'inventory' && (
                  <div style={{ backgroundColor: '#20150e', padding: '24px', borderRadius: '20px', border: '1px solid rgba(120, 53, 15, 0.4)' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#fbbf24', marginTop: 0, marginBottom: '16px' }}>Drink Catalog, Category ID & Stock Management</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
                      {menuItems.map((item) => (
                        <div key={item.id} style={{ backgroundColor: '#18100b', padding: '16px', borderRadius: '14px', border: '1px solid #44403c', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                            <img src={item.image} alt={item.name} style={{ width: '50px', height: '50px', borderRadius: '10px', objectFit: 'cover' }} />
                            <div style={{ flex: 1 }}>
                              <h4 style={{ margin: 0, fontSize: '14px', fontWeight: 'bold', color: '#fef3c7' }}>{item.name}</h4>
                              <span style={{ fontSize: '13px', color: '#4ade80', fontWeight: 'bold' }}>₱{item.price}.00</span>
                            </div>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                            <label style={{ fontSize: '12px', color: '#a8a29e' }}>Category:</label>
                            <select
                              value={item.category_id}
                              onChange={(e) => handleUpdateProductCategory(item.id, e.target.value)}
                              style={{ flex: 1, padding: '6px 8px', borderRadius: '8px', backgroundColor: '#20150e', border: '1px solid #57534e', color: '#fbbf24', fontSize: '12px', fontWeight: 'bold' }}
                            >
                              {categories.map((cat) => (
                                <option key={cat.category_id} value={cat.category_id}>
                                  {cat.category_id} - {cat.category_name}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <label style={{ fontSize: '12px', color: '#a8a29e' }}>Stock Quantity:</label>
                            <input
                              type="number"
                              value={item.stock}
                              onChange={(e) => handleUpdateStock(item.id, e.target.value)}
                              style={{ width: '70px', padding: '6px', borderRadius: '8px', backgroundColor: '#20150e', border: '1px solid #57534e', color: '#fff', textAlign: 'center', fontSize: '13px' }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {adminTab === 'logs' && (
                  <div style={{ backgroundColor: '#20150e', padding: '24px', borderRadius: '20px', border: '1px solid rgba(120, 53, 15, 0.4)' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#fbbf24', marginTop: 0, marginBottom: '16px' }}>User Login Timestamps & Audit Log (MySQL `login_logs`)</h3>
                    <div style={{ overflowX: 'auto' }}>
                      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px' }}>
                        <thead>
                          <tr style={{ borderBottom: '1px solid #44403c', color: '#d97706' }}>
                            <th style={{ padding: '12px' }}>Log ID</th>
                            <th style={{ padding: '12px' }}>User Name</th>
                            <th style={{ padding: '12px' }}>Email</th>
                            <th style={{ padding: '12px' }}>Role</th>
                            <th style={{ padding: '12px' }}>Exact Login Timestamp</th>
                          </tr>
                        </thead>
                        <tbody>
                          {loginLogs.map((log) => (
                            <tr key={log.id} style={{ borderBottom: '1px solid #2a1a11' }}>
                              <td style={{ padding: '12px', fontFamily: 'monospace', color: '#a8a29e' }}>{log.id}</td>
                              <td style={{ padding: '12px', fontWeight: 'bold', color: '#fef3c7' }}>{log.name}</td>
                              <td style={{ padding: '12px', color: '#d6d3d1' }}>{log.email}</td>
                              <td style={{ padding: '12px' }}>
                                <span style={{ padding: '2px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: 'bold', backgroundColor: log.role === 'Admin' ? 'rgba(217, 119, 6, 0.2)' : 'rgba(56, 189, 248, 0.2)', color: log.role === 'Admin' ? '#fbbf24' : '#38bdf8' }}>
                                  {log.role}
                                </span>
                              </td>
                              <td style={{ padding: '12px', color: '#38bdf8', fontWeight: '500' }}>{log.loginTime}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {adminTab === 'feedback' && (
                  <div style={{ backgroundColor: '#20150e', padding: '24px', borderRadius: '20px', border: '1px solid rgba(120, 53, 15, 0.4)' }}>
                    <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#fbbf24', marginTop: 0, marginBottom: '16px' }}>Customer Feedback & Reviews</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                      {feedbackList.map((fb) => (
                        <div key={fb.id} style={{ backgroundColor: '#18100b', padding: '16px', borderRadius: '14px', border: '1px solid #44403c' }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                            <span style={{ fontWeight: 'bold', color: '#fef3c7' }}>{fb.customer}</span>
                            <span style={{ fontSize: '12px', color: '#a8a29e' }}>{fb.date}</span>
                          </div>
                          <div style={{ color: '#fbbf24', marginBottom: '8px', fontSize: '14px' }}>
                            {'★'.repeat(fb.rating)}{'☆'.repeat(5 - fb.rating)}
                          </div>
                          <p style={{ margin: 0, fontSize: '14px', color: '#d6d3d1' }}>"{fb.comment}"</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
                <div style={{ background: 'linear-gradient(135deg, #3D2314 0%, #221209 100%)', borderRadius: '24px', padding: '36px', border: '1px solid rgba(120, 53, 15, 0.4)' }}>
                  <span style={{ backgroundColor: 'rgba(217, 119, 6, 0.2)', color: '#fbbf24', padding: '4px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold', border: '1px solid rgba(217, 119, 6, 0.4)' }}>
                    UEP CATARMAN EXCLUSIVE
                  </span>
                  <h2 style={{ fontSize: '32px', fontWeight: '900', color: '#fef3c7', margin: '12px 0 8px 0', ...aestheticBrandFont }}>
                    Freshly Brewed For Campus Life
                  </h2>
                  <p style={{ color: '#d6d3d1', fontSize: '14px', margin: 0, lineHeight: 1.5 }}>
                    Welcome back, <strong style={{ color: '#fbbf24' }}>{currentUser.name}</strong>! Order your favorite artisanal macchiatos & refreshing fruit coffees.
                  </p>
                </div>

                {/* CATEGORY SECTION */}
                <div style={{ backgroundColor: '#20150e', padding: '20px', borderRadius: '20px', border: '1px solid rgba(120, 53, 15, 0.4)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '8px' }}>
                    <div>
                      <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 'bold', color: '#fef3c7' }}>Categories</h3>
                      <span style={{ fontSize: '12px', color: '#a8a29e' }}>Filter products by category</span>
                    </div>
                    <span style={{ fontSize: '12px', color: '#fbbf24', fontWeight: 'bold' }}>
                      {filteredMenuItems.length} {filteredMenuItems.length === 1 ? 'item' : 'items'}
                    </span>
                  </div>

                  <div style={{ display: 'flex', gap: '10px', overflowX: 'auto', paddingBottom: '4px' }}>
                    <button
                      onClick={() => setSelectedCategoryId('all')}
                      style={{ padding: '10px 16px', borderRadius: '12px', backgroundColor: selectedCategoryId === 'all' ? '#d97706' : '#18100b', color: selectedCategoryId === 'all' ? '#0c0a09' : '#f5f5f4', fontWeight: 'bold', border: `1px solid ${selectedCategoryId === 'all' ? '#fbbf24' : '#44403c'}`, cursor: 'pointer', fontSize: '13px', whiteSpace: 'nowrap' }}
                    >
                      All ({menuItems.length})
                    </button>

                    {categories.map((cat) => {
                      const count = menuItems.filter((m) => Number(m.category_id) === Number(cat.category_id)).length;
                      const isActive = Number(selectedCategoryId) === Number(cat.category_id);
                      return (
                        <button
                          key={cat.category_id}
                          onClick={() => setSelectedCategoryId(cat.category_id)}
                          style={{ padding: '10px 16px', borderRadius: '12px', backgroundColor: isActive ? '#d97706' : '#18100b', color: isActive ? '#0c0a09' : '#f5f5f4', fontWeight: 'bold', border: `1px solid ${isActive ? '#fbbf24' : '#44403c'}`, cursor: 'pointer', fontSize: '13px', whiteSpace: 'nowrap' }}
                        >
                          {cat.category_name} ({count})
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* MENU GRID */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
                  {filteredMenuItems.map((item) => (
                    <div key={item.id} style={{ backgroundColor: '#20150e', borderRadius: '20px', overflow: 'hidden', border: '1px solid rgba(120, 53, 15, 0.4)', display: 'flex', flexDirection: 'column' }}>
                      <div style={{ position: 'relative', height: '180px' }}>
                        <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        <span style={{ position: 'absolute', top: '12px', left: '12px', backgroundColor: 'rgba(24, 17, 11, 0.88)', color: '#fbbf24', padding: '4px 10px', borderRadius: '8px', fontSize: '11px', fontWeight: 'bold', border: '1px solid rgba(217, 119, 6, 0.5)' }}>
                          {getCategoryName(item.category_id)}
                        </span>
                      </div>
                      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between', gap: '16px' }}>
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                            <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 'bold', color: '#fef3c7' }}>{item.name}</h3>
                            <span style={{ fontSize: '16px', fontWeight: '900', color: '#4ade80' }}>₱{item.price}.00</span>
                          </div>
                          <p style={{ margin: 0, fontSize: '13px', color: '#a8a29e', lineHeight: 1.4 }}>{item.description}</p>
                        </div>
                        <button
                          onClick={() => openProductDetail(item)}
                          style={{ width: '100%', padding: '12px', backgroundColor: '#d97706', color: '#0c0a09', fontWeight: 'bold', borderRadius: '12px', border: 'none', cursor: 'pointer', fontSize: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                        >
                          <Plus size={16} /> Customize & Add
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {currentScreen === 'customize' && selectedProduct && (
          <div style={{ maxWidth: '600px', margin: '20px auto', width: '100%', backgroundColor: '#20150e', borderRadius: '24px', padding: '32px', border: '1px solid rgba(120, 53, 15, 0.4)' }}>
            <button onClick={() => setCurrentScreen('home')} style={{ background: 'none', border: 'none', color: '#fbbf24', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', fontSize: '14px', marginBottom: '20px', fontWeight: 'bold' }}>
              <ChevronLeft size={16} /> Back to Menu
            </button>
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', marginBottom: '24px' }}>
              <img src={selectedProduct.image} alt={selectedProduct.name} style={{ width: '140px', height: '140px', borderRadius: '16px', objectFit: 'cover' }} />
              <div style={{ flex: 1, minWidth: '220px' }}>
                <span style={{ fontSize: '11px', color: '#fbbf24', fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>
                  {getCategoryName(selectedProduct.category_id)}
                </span>
                <h2 style={{ fontSize: '22px', fontWeight: 'bold', color: '#fef3c7', margin: '0 0 6px 0' }}>{selectedProduct.name}</h2>
                <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#4ade80', margin: '0 0 10px 0' }}>₱{selectedProduct.price}.00</p>
                <p style={{ fontSize: '13px', color: '#a8a29e', margin: 0, lineHeight: 1.4 }}>{selectedProduct.description}</p>
              </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 'bold', color: '#fef3c7', marginBottom: '10px' }}>Choose Size</label>
              <div style={{ display: 'flex', gap: '10px' }}>
                {['Medium', 'Large'].map((sz) => (
                  <button
                    key={sz}
                    onClick={() => setProductSize(sz)}
                    style={{ flex: 1, padding: '12px', borderRadius: '12px', backgroundColor: productSize === sz ? '#d97706' : '#18100b', color: productSize === sz ? '#0c0a09' : '#f5f5f4', fontWeight: 'bold', border: '1px solid #44403c', cursor: 'pointer', fontSize: '14px' }}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
              <label style={{ display: 'block', fontSize: '13px', fontWeight: 'bold', color: '#fef3c7', marginBottom: '10px' }}>Add-on Toppings</label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {TOPPINGS_OPTIONS.map((top) => {
                  const isSelected = selectedToppings.some((t) => t.id === top.id);
                  return (
                    <div
                      key={top.id}
                      onClick={() => toggleTopping(top)}
                      style={{ padding: '12px 16px', borderRadius: '12px', backgroundColor: isSelected ? 'rgba(217, 119, 6, 0.2)' : '#18100b', border: `1px solid ${isSelected ? '#d97706' : '#44403c'}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}
                    >
                      <span style={{ fontSize: '14px', color: '#f5f5f4', fontWeight: '500' }}>{top.name}</span>
                      <span style={{ fontSize: '14px', color: '#fbbf24', fontWeight: 'bold' }}>+₱{top.price}.00</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <button
              onClick={() => {
                handleAddToCart(selectedProduct, productSize, productQty, selectedToppings);
                setCurrentScreen('home');
              }}
              style={{ width: '100%', padding: '16px', backgroundColor: '#d97706', color: '#0c0a09', fontWeight: 'bold', borderRadius: '14px', border: 'none', fontSize: '16px', cursor: 'pointer' }}
            >
              Add to Cart
            </button>
          </div>
        )}

        {currentScreen === 'cart' && (
          <div style={{ maxWidth: '700px', margin: '20px auto', width: '100%', backgroundColor: '#20150e', borderRadius: '24px', padding: '32px', border: '1px solid rgba(120, 53, 15, 0.4)' }}>
            <h2 style={{ fontSize: '22px', fontWeight: 'bold', color: '#fef3c7', marginBottom: '20px' }}>Shopping Cart</h2>
            {cart.length === 0 ? (
              <p style={{ color: '#a8a29e' }}>Your cart is empty.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {cart.map((item) => (
                  <div key={item.cartId} style={{ backgroundColor: '#18100b', padding: '16px', borderRadius: '16px', border: '1px solid #44403c', display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <span style={{ flex: 1, color: '#fef3c7', fontWeight: 'bold' }}>{item.name} ({item.quantity}x)</span>
                    <span style={{ color: '#4ade80', fontWeight: 'bold' }}>₱{item.price * item.quantity}.00</span>
                  </div>
                ))}

                <div style={{ backgroundColor: '#18100b', padding: '16px', borderRadius: '16px', border: '1px solid #44403c', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 'bold', color: '#fef3c7' }}>Delivery Address (Edit Before Checkout)</label>
                  <div>
                    <span style={{ fontSize: '11px', color: '#a8a29e', display: 'block', marginBottom: '4px' }}>Street / Zone / Landmark</span>
                    <input
                      type="text"
                      value={userProfile.address}
                      onChange={(e) => setUserProfile({ ...userProfile, address: e.target.value })}
                      style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', backgroundColor: '#20150e', border: '1px solid #44403c', color: '#fff', fontSize: '14px', boxSizing: 'border-box' }}
                    />
                  </div>
                  <div>
                    <span style={{ fontSize: '11px', color: '#a8a29e', display: 'block', marginBottom: '4px' }}>Area / Municipality</span>
                    <input
                      type="text"
                      value={userProfile.city}
                      onChange={(e) => setUserProfile({ ...userProfile, city: e.target.value })}
                      style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', backgroundColor: '#20150e', border: '1px solid #44403c', color: '#fff', fontSize: '14px', boxSizing: 'border-box' }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '13px', fontWeight: 'bold', color: '#fef3c7', marginBottom: '10px' }}>Payment Method</label>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    {['GCash', 'Cash on Delivery'].map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => setPaymentMethod(method)}
                        style={{ flex: 1, padding: '12px', borderRadius: '12px', backgroundColor: paymentMethod === method ? '#d97706' : '#18100b', color: paymentMethod === method ? '#0c0a09' : '#f5f5f4', fontWeight: 'bold', border: '1px solid #44403c', cursor: 'pointer', fontSize: '14px' }}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </div>

                {paymentMethod === 'Cash on Delivery' && (
                  <div style={{ backgroundColor: 'rgba(217, 119, 6, 0.15)', border: '1px solid #d97706', borderRadius: '12px', padding: '14px', fontSize: '13px', color: '#fef3c7' }}>
                    <div style={{ fontWeight: 'bold', color: '#fbbf24', marginBottom: '4px' }}>50% Downpayment Required for Cash on Delivery</div>
                    <p style={{ margin: '0 0 8px 0', color: '#d6d3d1', lineHeight: 1.4 }}>
                      To confirm your COD order and avoid bogus buyers, a 50% GCash downpayment is required before preparation.
                    </p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', borderTop: '1px solid rgba(217, 119, 6, 0.3)', paddingTop: '8px' }}>
                      <span>Downpayment Now (GCash): <span style={{ color: '#4ade80' }}>₱{codDownpayment}.00</span></span>
                      <span>Pay on Delivery: <span style={{ color: '#fbbf24' }}>₱{grandTotal - codDownpayment}.00</span></span>
                    </div>
                  </div>
                )}

                {(paymentMethod === 'GCash' || paymentMethod === 'Cash on Delivery') && (
                  <div>
                    <label style={{ display: 'block', fontSize: '12px', color: '#d6d3d1', marginBottom: '6px' }}>
                      {paymentMethod === 'Cash on Delivery'
                        ? `GCash Number for ₱${codDownpayment}.00 Downpayment (Required)`
                        : 'GCash Mobile Number (Required)'}
                    </label>
                    <input
                      type="text"
                      placeholder="09123456789"
                      value={gcashNumber}
                      onChange={(e) => setGcashNumber(e.target.value)}
                      style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', backgroundColor: '#18100b', border: '1px solid #44403c', color: '#fff', fontSize: '14px', boxSizing: 'border-box' }}
                    />
                  </div>
                )}

                <button
                  onClick={handlePlaceOrder}
                  style={{ width: '100%', padding: '16px', backgroundColor: '#d97706', color: '#0c0a09', fontWeight: 'bold', borderRadius: '14px', border: 'none', fontSize: '16px', cursor: 'pointer' }}
                >
                  {paymentMethod === 'Cash on Delivery'
                    ? `Pay ₱${codDownpayment}.00 DP & Place COD Order`
                    : `Place Order • ₱${grandTotal}.00`}
                </button>
              </div>
            )}
          </div>
        )}

        {currentScreen === 'orders' && (
          <div style={{ maxWidth: '700px', margin: '20px auto', width: '100%', backgroundColor: '#20150e', borderRadius: '24px', padding: '32px', border: '1px solid rgba(120, 53, 15, 0.4)' }}>
            <h2 style={{ fontSize: '22px', fontWeight: 'bold', color: '#fef3c7', marginBottom: '20px' }}>My Orders</h2>
            {myOrders.map((ord) => (
              <div key={ord.id} style={{ backgroundColor: '#18100b', padding: '20px', borderRadius: '16px', border: '1px solid #44403c', marginBottom: '16px' }}>
                <div style={{ fontWeight: 'bold', color: '#fbbf24' }}>{ord.id} — {ord.customer} ({ord.phone})</div>
                <div style={{ color: '#f5f5f4', margin: '6px 0' }}>{ord.items}</div>
                {ord.address && <div style={{ fontSize: '13px', color: '#fcd34d', marginBottom: '4px' }}>Address: {ord.address}</div>}
                <div style={{ fontSize: '13px', color: '#fbbf24', fontWeight: 'bold', marginBottom: '4px' }}>Status: {ord.status || 'Preparing'}</div>
                <div style={{ fontSize: '13px', color: '#4ade80', marginBottom: '4px' }}>Payment: {ord.payment}</div>
                <div style={{ fontSize: '13px', color: '#38bdf8' }}>Placed at: {ord.date} {ord.orderTime}</div>
              </div>
            ))}

            <div style={{ marginTop: '28px', paddingTop: '24px', borderTop: '1px solid #44403c' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#fbbf24', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <MessageSquare size={18} /> Customer Feedback
                </h3>
                {showPostOrderFeedback && <span style={{ fontSize: '12px', color: '#4ade80', fontWeight: 'bold' }}>Order placed! Share your feedback</span>}
              </div>

              <form onSubmit={handleFeedbackSubmit} style={{ backgroundColor: '#18100b', padding: '18px', borderRadius: '16px', border: '1px solid #44403c', display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', color: '#d6d3d1', marginBottom: '6px' }}>Rating</label>
                  <select
                    value={feedbackRating}
                    onChange={(e) => setFeedbackRating(Number(e.target.value))}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', backgroundColor: '#20150e', border: '1px solid #44403c', color: '#fbbf24', fontSize: '14px', fontWeight: 'bold' }}
                  >
                    <option value={5}>★★★★★ (5 - Excellent)</option>
                    <option value={4}>★★★★☆ (4 - Good)</option>
                    <option value={3}>★★★☆☆ (3 - Okay)</option>
                    <option value={2}>★★☆☆☆ (2 - Fair)</option>
                    <option value={1}>★☆☆☆☆ (1 - Poor)</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '12px', color: '#d6d3d1', marginBottom: '6px' }}>Your Feedback</label>
                  <textarea
                    rows={3}
                    placeholder="How was your CoffeTara drink and delivery?"
                    value={feedbackComment}
                    onChange={(e) => setFeedbackComment(e.target.value)}
                    required
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', backgroundColor: '#20150e', border: '1px solid #44403c', color: '#fff', fontSize: '14px', boxSizing: 'border-box', resize: 'vertical' }}
                  />
                </div>

                <button
                  type="submit"
                  style={{ width: '100%', padding: '12px', backgroundColor: '#d97706', color: '#0c0a09', fontWeight: 'bold', borderRadius: '12px', border: 'none', fontSize: '14px', cursor: 'pointer' }}
                >
                  Submit Feedback
                </button>
              </form>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {feedbackList.map((fb) => (
                  <div key={fb.id} style={{ backgroundColor: '#18100b', padding: '14px 16px', borderRadius: '14px', border: '1px solid #2a1a11' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                      <span style={{ fontWeight: 'bold', color: '#fef3c7', fontSize: '14px' }}>{fb.customer}</span>
                      <span style={{ fontSize: '12px', color: '#a8a29e' }}>{fb.date}</span>
                    </div>
                    <div style={{ color: '#fbbf24', fontSize: '13px', marginBottom: '6px' }}>
                      {'★'.repeat(fb.rating)}{'☆'.repeat(5 - fb.rating)}
                    </div>
                    <p style={{ margin: 0, fontSize: '13px', color: '#d6d3d1' }}>"{fb.comment}"</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {currentScreen === 'profile' && currentUser && (
          <div style={{ maxWidth: '500px', margin: '20px auto', width: '100%', backgroundColor: '#20150e', borderRadius: '24px', padding: '32px', border: '1px solid rgba(120, 53, 15, 0.4)' }}>
            <h2 style={{ fontSize: '22px', fontWeight: 'bold', color: '#fef3c7', marginBottom: '24px' }}>Customer Profile</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '12px', color: '#a8a29e', display: 'block', marginBottom: '4px' }}>Full Name</label>
                <input
                  type="text"
                  value={userProfile.name}
                  onChange={(e) => {
                    const updatedName = e.target.value;
                    setUserProfile({ ...userProfile, name: updatedName });
                    setCurrentUser({ ...currentUser, name: updatedName });
                  }}
                  style={{ width: '100%', padding: '12px', borderRadius: '10px', backgroundColor: '#18100b', border: '1px solid #44403c', color: '#fff', fontSize: '14px', boxSizing: 'border-box' }}
                />
              </div>
              <div>
                <label style={{ fontSize: '12px', color: '#a8a29e', display: 'block', marginBottom: '4px' }}>Phone Number</label>
                <input
                  type="text"
                  value={userProfile.phone}
                  onChange={(e) => {
                    const updatedPhone = e.target.value;
                    setUserProfile({ ...userProfile, phone: updatedPhone });
                    setCurrentUser({ ...currentUser, phone: updatedPhone });
                  }}
                  style={{ width: '100%', padding: '12px', borderRadius: '10px', backgroundColor: '#18100b', border: '1px solid #44403c', color: '#fff', fontSize: '14px', boxSizing: 'border-box' }}
                />
              </div>
              <div>
                <label style={{ fontSize: '12px', color: '#a8a29e', display: 'block', marginBottom: '4px' }}>Street / Zone / Landmark</label>
                <input
                  type="text"
                  value={userProfile.address}
                  onChange={(e) => setUserProfile({ ...userProfile, address: e.target.value })}
                  style={{ width: '100%', padding: '12px', borderRadius: '10px', backgroundColor: '#18100b', border: '1px solid #44403c', color: '#fff', fontSize: '14px', boxSizing: 'border-box' }}
                />
              </div>
              <div>
                <label style={{ fontSize: '12px', color: '#a8a29e', display: 'block', marginBottom: '4px' }}>Area / Municipality</label>
                <input
                  type="text"
                  value={userProfile.city}
                  onChange={(e) => setUserProfile({ ...userProfile, city: e.target.value })}
                  style={{ width: '100%', padding: '12px', borderRadius: '10px', backgroundColor: '#18100b', border: '1px solid #44403c', color: '#fff', fontSize: '14px', boxSizing: 'border-box' }}
                />
              </div>
              <div>
                <label style={{ fontSize: '12px', color: '#a8a29e', display: 'block', marginBottom: '4px' }}>Email Address</label>
                <input
                  type="email"
                  value={userProfile.email}
                  disabled
                  style={{ width: '100%', padding: '12px', borderRadius: '10px', backgroundColor: '#18100b', border: '1px solid #44403c', color: '#a8a29e', fontSize: '14px', boxSizing: 'border-box' }}
                />
              </div>
              <button
                onClick={handleSaveProfile}
                style={{ width: '100%', padding: '14px', backgroundColor: '#d97706', color: '#0c0a09', fontWeight: 'bold', borderRadius: '12px', border: 'none', cursor: 'pointer', marginTop: '10px' }}
              >
                Save Changes
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}