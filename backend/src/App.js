import React, { useState } from 'react';
import { 
  ShoppingBag, 
  User, 
  MapPin, 
  Settings, 
  LogOut, 
  ChevronLeft, 
  Plus, 
  Minus, 
  Check, 
  Clock, 
  Edit3, 
  FileText, 
  Star, 
  Menu as MenuIcon, 
  X, 
  CreditCard, 
  Coffee, 
  ArrowRight,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

const INITIAL_PRODUCTS = [
  {
    id: 'caramel-cream',
    name: 'Caramel Cream Latte',
    category: 'Featured',
    badge: 'Popular',
    price: 39,
    rating: 4.8,
    description: 'Sweet caramel, creamy milk perfection! A delightful cold coffee beverage with a sweet layered flavor profile.',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'don-darko',
    name: 'Don Darko (Dark Chocolate)',
    category: 'Featured',
    badge: 'Best Seller',
    price: 39,
    rating: 4.9,
    description: 'Intense cocoa bitterness balanced with sweet steamed milk and a subtle hint of rich caramel.',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'matcha-macc',
    name: 'Pure Matcha Macchiato',
    category: 'Featured',
    badge: 'New',
    price: 39,
    rating: 4.7,
    description: 'Rich espresso shot combined with premium, authentic Japanese ceremonial matcha green tea and fresh milk.',
    image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'oreo-macc',
    name: 'Oreo Macchiato',
    category: 'Regular Drinks',
    price: 39,
    rating: 4.6,
    description: 'Creamy milk macchiato blended with crushed chocolate cookies for a sweet, textured crunch in every sip.',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'iced-americano',
    name: 'Ice Americano',
    category: 'Regular Drinks',
    price: 39,
    rating: 4.5,
    description: 'Clean, bold espresso poured over ice and chilled purified water. Perfectly refreshing and robust.',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'donya-berry',
    name: 'Donya Berry',
    category: 'Regular Drinks',
    price: 39,
    rating: 4.8,
    description: 'A delightful berry-infused coffee specialty combining fruity sweetness with rich espresso tones.',
    image: 'https://images.unsplash.com/photo-1553909489-cd47e0907980?auto=format&fit=crop&w=600&q=80',
  }
];

const TOPPINGS_OPTIONS = [
  { id: 'pearl', name: 'Pearl', price: 10 },
  { id: 'cream', name: 'Cream', price: 20 },
  { id: 'syrup', name: 'Extra Syrup', price: 15 }
];

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('splash');
  const [authMode, setAuthMode] = useState('login');
  const [user, setUser] = useState({
    name: 'Aira Bee',
    email: 'airaaaa23@gmail.com',
    phone: '+63 09277138590',
    address: 'UEP zone 3 near at water station',
    city: 'UEP Catarman, Northern Samar',
    details: 'purok 2'
  });

  const [cart, setCart] = useState([
    {
      cartId: 'item-1',
      id: 'don-darko',
      name: 'Dark Chocolate',
      price: 39,
      size: 'Medium',
      toppings: [],
      quantity: 1,
      selected: true,
      image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=600&q=80'
    },
    {
      cartId: 'item-2',
      id: 'caramel-cream',
      name: 'Ice Caramel',
      price: 39,
      size: 'Medium',
      toppings: [],
      quantity: 1,
      selected: true,
      image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=600&q=80'
    }
  ]);

  const [selectedProduct, setSelectedProduct] = useState(INITIAL_PRODUCTS[1]);
  const [productSize, setProductSize] = useState('Medium');
  const [productQty, setProductQty] = useState(1);
  const [customizingItem, setCustomizingItem] = useState(null);
  const [selectedToppings, setSelectedToppings] = useState([]);
  const [fulfillmentType, setFulfillmentType] = useState('Delivery');
  const [paymentMethod, setPaymentMethod] = useState('GCash');
  const [orderNotes, setOrderNotes] = useState('');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const deliveryFee = fulfillmentType === 'Delivery' ? 10 : 0;
  
  const cartSubtotal = cart
    .filter(item => item.selected)
    .reduce((sum, item) => {
      const toppingsCost = item.toppings.reduce((tSum, t) => tSum + t.price, 0);
      return sum + (item.price + toppingsCost) * item.quantity;
    }, 0);

  const grandTotal = cartSubtotal > 0 ? cartSubtotal + deliveryFee : 0;

  const handleAddToCart = (product, size = 'Medium', quantity = 1, toppings = []) => {
    const newCartItem = {
      cartId: Date.now().toString(),
      id: product.id,
      name: product.name,
      price: product.price,
      size,
      toppings: [...toppings],
      quantity,
      selected: true,
      image: product.image
    };
    setCart(prev => [...prev, newCartItem]);
    showToast(`Added ${product.name} to cart!`);
  };

  const updateQuantity = (cartId, delta) => {
    setCart(prev =>
      prev.map(item => {
        if (item.cartId === cartId) {
          const newQty = item.quantity + delta;
          return newQty > 0 ? { ...item, quantity: newQty } : item;
        }
        return item;
      })
    );
  };

  const toggleCartItemSelect = (cartId) => {
    setCart(prev =>
      prev.map(item =>
        item.cartId === cartId ? { ...item, selected: !item.selected } : item
      )
    );
  };

  const toggleSelectAll = () => {
    const allSelected = cart.every(i => i.selected);
    setCart(prev => prev.map(i => ({ ...i, selected: !allSelected })));
  };

  const handleOpenCustomize = (product) => {
    setCustomizingItem(product);
    setSelectedToppings([]);
  };

  const handleSaveCustomization = () => {
    if (!customizingItem) return;
    handleAddToCart(customizingItem, 'Medium', 1, selectedToppings);
    setCustomizingItem(null);
  };

  const openProductDetail = (prod) => {
    setSelectedProduct(prod);
    setProductSize('Medium');
    setProductQty(1);
    setCurrentScreen('detail');
  };

  return (
    <div style={{ backgroundColor: '#1c1917', minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', fontFamily: 'system-ui, -apple-system, sans-serif', color: '#f5f5f4', padding: 0 }}>
      
      {/* Toast Notification */}
      {toastMessage && (
        <div style={{ position: 'fixed', top: '20px', zIndex: 50, backgroundColor: '#d97706', color: '#ffffff', padding: '10px 20px', borderRadius: '9999px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.5)', fontSize: '14px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sparkles size={16} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Mobile Frame Simulation */}
      <div style={{ width: '100%', maxWidth: '420px', minHeight: '100vh', backgroundColor: '#231710', display: 'flex', flexDirection: 'column', position: 'relative', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.8)', overflow: 'hidden' }}>
        
        {/* TOP STATUS BAR */}
        <div style={{ backgroundColor: '#1a110b', padding: '12px 24px 8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px', color: '#fde68a' }}>
          <span style={{ fontWeight: '600' }}>9:41</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ backgroundColor: 'rgba(120, 53, 15, 0.6)', color: '#fcd34d', padding: '2px 6px', borderRadius: '4px', fontSize: '10px', fontFamily: 'monospace' }}>UEP</span>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981' }}></div>
          </div>
        </div>

        {/* SCREEN 1: SPLASH LANDING */}
        {currentScreen === 'splash' && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', alignItems: 'center', padding: '32px', textAlign: 'center', background: 'linear-gradient(180deg, #3D2314 0%, #2A180D 50%, #170E08 100%)' }}>
            <div style={{ margin: 'auto 0', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ width: '176px', height: '176px', borderRadius: '50%', backgroundColor: 'rgba(254, 243, 199, 0.05)', border: '4px solid rgba(218, 165, 32, 0.4)', padding: '12px', marginBottom: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: '100%', height: '100%', borderRadius: '50%', backgroundColor: '#3D2314', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '1px solid rgba(245, 158, 11, 0.2)' }}>
                  <Coffee size={64} color="#fbbf24" style={{ marginBottom: '4px' }} />
                  <span style={{ fontWeight: '800', fontSize: '18px', letterSpacing: '2px', color: '#fef3c7' }}>DON</span>
                  <span style={{ fontSize: '10px', color: '#fcd34d', letterSpacing: '3px', fontWeight: '600' }}>MACCHIATOS</span>
                  <span style={{ fontSize: '8px', color: 'rgba(251, 191, 36, 0.6)', fontFamily: 'monospace' }}>UEP BRANCH</span>
                </div>
              </div>

              <h1 style={{ fontSize: '28px', fontWeight: '800', color: '#fef3c7', margin: '0 0 8px 0' }}>DON MACCHIATOS</h1>
              <p style={{ fontSize: '14px', color: 'rgba(252, 211, 77, 0.8)', maxWidth: '280px', margin: 0, lineHeight: 1.5 }}>
                Premium brewed macchiatos & artisanal milk teas crafted fresh daily for UEP coffee lovers.
              </p>
            </div>

            <button
              onClick={() => setCurrentScreen('auth')}
              style={{ width: '100%', padding: '16px', backgroundColor: '#d97706', color: '#1c1917', fontWeight: 'bold', borderRadius: '16px', border: 'none', fontSize: '16px', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}
            >
              <span>Get Started</span>
              <ArrowRight size={20} />
            </button>
          </div>
        )}

        {/* SCREEN 2: AUTHENTICATION */}
        {currentScreen === 'auth' && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '24px', backgroundColor: '#231710' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '24px' }}>
              <div style={{ width: '112px', height: '112px', borderRadius: '50%', backgroundColor: '#3D2314', border: '2px solid rgba(245, 158, 11, 0.3)', padding: '8px', marginBottom: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                <Coffee size={40} color="#fbbf24" style={{ marginBottom: '4px' }} />
                <span style={{ fontWeight: '900', fontSize: '12px', color: '#fef3c7' }}>DON</span>
                <span style={{ fontSize: '8px', color: '#fcd34d', letterSpacing: '2px' }}>MACCHIATOS</span>
              </div>

              <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: '#fef3c7', margin: '0 0 4px 0' }}>
                {authMode === 'login' ? 'Welcome Back!' : 'Create Account'}
              </h2>
              <p style={{ fontSize: '12px', color: 'rgba(253, 230, 138, 0.6)', marginBottom: '24px' }}>
                {authMode === 'login' ? 'Sign in to order your daily dose of coffee' : 'Register to unlock exclusive drinks & discounts'}
              </p>

              <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {authMode === 'signup' && (
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: '600', color: '#fde68a', display: 'block', marginBottom: '4px' }}>Full Name</label>
                    <input
                      type="text"
                      value={user.name}
                      onChange={e => setUser({ ...user, name: e.target.value })}
                      placeholder="e.g. Aira Bee"
                      style={{ width: '100%', backgroundColor: '#18100b', border: '1px solid rgba(120, 53, 15, 0.5)', borderRadius: '12px', padding: '12px', fontSize: '14px', color: '#fef3c7', boxSizing: 'border-box' }}
                    />
                  </div>
                )}

                <div>
                  <label style={{ fontSize: '11px', fontWeight: '600', color: '#fde68a', display: 'block', marginBottom: '4px' }}>
                    {authMode === 'login' ? 'User Name / Email' : 'Email Address'}
                  </label>
                  <input
                    type="text"
                    value={user.email}
                    onChange={e => setUser({ ...user, email: e.target.value })}
                    placeholder="airaaaa23@gmail.com"
                    style={{ width: '100%', backgroundColor: '#18100b', border: '1px solid rgba(120, 53, 15, 0.5)', borderRadius: '12px', padding: '12px', fontSize: '14px', color: '#fef3c7', boxSizing: 'border-box' }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '11px', fontWeight: '600', color: '#fde68a', display: 'block', marginBottom: '4px' }}>Password</label>
                  <input
                    type="password"
                    defaultValue="password123"
                    placeholder="••••••••"
                    style={{ width: '100%', backgroundColor: '#18100b', border: '1px solid rgba(120, 53, 15, 0.5)', borderRadius: '12px', padding: '12px', fontSize: '14px', color: '#fef3c7', boxSizing: 'border-box' }}
                  />
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '16px' }}>
              <button
                onClick={() => setCurrentScreen('home')}
                style={{ width: '100%', padding: '14px', backgroundColor: '#d97706', color: '#0c0a09', fontWeight: 'bold', borderRadius: '12px', border: 'none', cursor: 'pointer' }}
              >
                {authMode === 'login' ? 'Login' : 'Sign Up'}
              </button>

              <div style={{ textAlign: 'center' }}>
                <span style={{ fontSize: '12px', color: '#a8a29e' }}>
                  {authMode === 'login' ? "Don't have an Account? " : "Already have an account? "}
                </span>
                <button
                  onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
                  style={{ background: 'none', border: 'none', fontSize: '12px', fontWeight: 'bold', color: '#fbbf24', textDecoration: 'underline', cursor: 'pointer' }}
                >
                  {authMode === 'login' ? 'Sign up' : 'Login'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SCREEN 3: MENU / HOME DASHBOARD */}
        {currentScreen === 'home' && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#1f140e', overflowY: 'auto', paddingBottom: '90px' }}>
            <div style={{ padding: '20px 20px 12px', backgroundColor: '#2A180D', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 10, borderBottom: '1px solid rgba(120, 53, 15, 0.3)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <button 
                  onClick={() => setIsDrawerOpen(true)}
                  style={{ padding: '8px', borderRadius: '12px', backgroundColor: 'rgba(69, 26, 3, 0.8)', border: '1px solid rgba(146, 64, 14, 0.4)', color: '#fcd34d', cursor: 'pointer' }}
                >
                  <MenuIcon size={20} />
                </button>
                <div>
                  <h3 style={{ margin: 0, fontSize: '12px', color: 'rgba(251, 191, 36, 0.8)' }}>DON MACCHIATOS</h3>
                  <h2 style={{ margin: 0, fontSize: '18px', fontWeight: '800', color: '#fef3c7' }}>
                    Hi {user.name.split(' ')[0]}, find your coffee
                  </h2>
                </div>
              </div>

              <button 
                onClick={() => setCurrentScreen('cart')}
                style={{ position: 'relative', padding: '10px', borderRadius: '12px', backgroundColor: '#d97706', color: '#0c0a09', border: 'none', cursor: 'pointer' }}
              >
                <ShoppingBag size={20} />
                {cart.length > 0 && (
                  <span style={{ position: 'absolute', top: '-4px', right: '-4px', backgroundColor: '#e11d48', color: '#ffffff', fontSize: '10px', width: '20px', height: '20px', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', fontWeight: 'bold' }}>
                    {cart.reduce((sum, item) => sum + item.quantity, 0)}
                  </span>
                )}
              </button>
            </div>

            <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <h3 style={{ margin: 0, fontSize: '14px', fontWeight: 'bold', color: '#fde68a', textTransform: 'uppercase' }}>Featured Drinks</h3>
                  <span style={{ fontSize: '12px', color: 'rgba(251, 191, 36, 0.7)' }}>All @ ₱39.00</span>
                </div>

                <div style={{ display: 'flex', gap: '16px', overflowX: 'auto', paddingBottom: '8px' }}>
                  {INITIAL_PRODUCTS.filter(p => p.category === 'Featured').map(product => (
                    <div
                      key={product.id}
                      style={{ minWidth: '220px', backgroundColor: '#24150d', border: '1px solid rgba(120, 53, 15, 0.4)', borderRadius: '16px', padding: '12px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', position: 'relative' }}
                    >
                      <span style={{ position: 'absolute', top: '20px', left: '20px', zIndex: 1, backgroundColor: '#d97706', color: '#0c0a09', fontSize: '9px', fontWeight: '900', textTransform: 'uppercase', padding: '2px 8px', borderRadius: '9999px' }}>
                        {product.badge}
                      </span>

                      <div style={{ cursor: 'pointer' }} onClick={() => openProductDetail(product)}>
                        <div style={{ height: '128px', width: '100%', borderRadius: '12px', overflow: 'hidden', marginBottom: '12px', position: 'relative', backgroundColor: '#0c0a09' }}>
                          <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          <span style={{ position: 'absolute', bottom: '8px', right: '8px', backgroundColor: 'rgba(12, 10, 9, 0.8)', color: '#fcd34d', fontSize: '12px', fontWeight: 'bold', padding: '2px 8px', borderRadius: '8px' }}>
                            ₱{product.price}
                          </span>
                        </div>

                        <h4 style={{ margin: '0 0 4px 0', fontWeight: 'bold', fontSize: '14px', color: '#fef3c7' }}>{product.name}</h4>
                        <p style={{ margin: '0 0 12px 0', fontSize: '11px', color: '#a8a29e', lineHeight: 1.4 }}>
                          {product.description}
                        </p>
                      </div>

                      <button
                        onClick={() => handleOpenCustomize(product)}
                        style={{ width: '100%', padding: '8px', backgroundColor: 'rgba(146, 64, 14, 0.4)', border: '1px solid rgba(217, 119, 6, 0.4)', color: '#fcd34d', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '4px' }}
                      >
                        <Plus size={14} />
                        <span>Add - ₱{product.price}</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 style={{ margin: '0 0 12px 0', fontSize: '14px', fontWeight: 'bold', color: '#fde68a', textTransform: 'uppercase' }}>Regular Drinks</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {INITIAL_PRODUCTS.filter(p => p.category === 'Regular Drinks').map(product => (
                    <div
                      key={product.id}
                      style={{ backgroundColor: '#2a1a11', border: '1px solid rgba(120, 53, 15, 0.3)', borderRadius: '16px', padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }} onClick={() => openProductDetail(product)}>
                        <img src={product.image} alt={product.name} style={{ width: '64px', height: '64px', borderRadius: '12px', objectFit: 'cover' }} />
                        <div>
                          <h4 style={{ margin: 0, fontWeight: 'bold', fontSize: '14px', color: '#fef3c7' }}>{product.name}</h4>
                          <span style={{ fontSize: '12px', fontWeight: '600', color: '#fbbf24', display: 'block', marginTop: '2px' }}>₱{product.price}.00</span>
                        </div>
                      </div>

                      <button
                        onClick={() => handleOpenCustomize(product)}
                        style={{ padding: '8px 16px', backgroundColor: 'rgba(217, 119, 6, 0.2)', border: '1px solid rgba(245, 158, 11, 0.3)', color: '#fcd34d', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold', cursor: 'pointer' }}
                      >
                        Customize
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Bar */}
            <div style={{ position: 'fixed', bottom: 0, maxWidth: '420px', width: '100%', backgroundColor: '#18100b', borderTop: '1px solid rgba(120, 53, 15, 0.4)', padding: '16px', boxSizing: 'border-box', zIndex: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span style={{ fontSize: '10px', color: '#a8a29e', textTransform: 'uppercase', display: 'block' }}>Cart Total</span>
                <span style={{ fontSize: '18px', fontWeight: '900', color: '#fbbf24' }}>₱{cartSubtotal}.00</span>
              </div>
              <button
                onClick={() => setCurrentScreen('cart')}
                style={{ padding: '12px 24px', backgroundColor: '#d97706', color: '#0c0a09', fontWeight: 'bold', borderRadius: '12px', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                <span>Proceed Payment</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* CUSTOMIZATION MODAL */}
        {customizingItem && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 50, backgroundColor: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
            <div style={{ width: '100%', maxWidth: '420px', backgroundColor: '#251710', border: '1px solid rgba(120, 53, 15, 0.6)', borderRadius: '24px 24px 0 0', padding: '24px', boxSizing: 'border-box' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px', borderBottom: '1px solid rgba(120, 53, 15, 0.3)', paddingBottom: '12px' }}>
                <div>
                  <span style={{ fontSize: '10px', color: '#fbbf24', textTransform: 'uppercase', fontWeight: 'bold' }}>Customize Drink</span>
                  <h3 style={{ margin: '4px 0 0 0', fontSize: '20px', fontWeight: '800', color: '#fef3c7' }}>{customizingItem.name}</h3>
                  <span style={{ fontSize: '12px', color: '#fcd34d', fontWeight: '600' }}>Base Price: ₱{customizingItem.price}.00</span>
                </div>
                <button onClick={() => setCustomizingItem(null)} style={{ padding: '6px', borderRadius: '50%', backgroundColor: 'rgba(28, 25, 23, 0.5)', color: '#a8a29e', border: 'none', cursor: 'pointer' }}>
                  <X size={20} />
                </button>
              </div>

              <p style={{ fontSize: '12px', fontWeight: '600', color: '#fde68a', marginBottom: '12px' }}>Choose Toppings:</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px' }}>
                {TOPPINGS_OPTIONS.map(topping => {
                  const isChecked = selectedToppings.some(t => t.id === topping.id);
                  return (
                    <div
                      key={topping.id}
                      onClick={() => {
                        if (isChecked) {
                          setSelectedToppings(selectedToppings.filter(t => t.id !== topping.id));
                        } else {
                          setSelectedToppings([...selectedToppings, topping]);
                        }
                      }}
                      style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px', borderRadius: '12px', border: isChecked ? '1px solid #f59e0b' : '1px solid rgba(120, 53, 15, 0.4)', backgroundColor: isChecked ? 'rgba(120, 53, 15, 0.3)' : '#18100b', cursor: 'pointer' }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ width: '20px', height: '20px', borderRadius: '4px', border: '1px solid #d97706', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: isChecked ? '#f59e0b' : 'transparent', color: '#0c0a09' }}>
                          {isChecked && <Check size={14} />}
                        </div>
                        <span style={{ fontSize: '14px', color: '#e7e5e4' }}>{topping.name}</span>
                      </div>
                      <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#fbbf24' }}>+₱{topping.price}.00</span>
                    </div>
                  );
                })}
              </div>

              <div style={{ display: 'flex', gap: '12px' }}>
                <button onClick={() => setCustomizingItem(null)} style={{ flex: 1, padding: '12px', backgroundColor: '#292524', color: '#d6d3d1', fontWeight: 'bold', borderRadius: '12px', border: 'none', cursor: 'pointer' }}>
                  Cancel
                </button>
                <button onClick={handleSaveCustomization} style={{ flex: 1, padding: '12px', backgroundColor: '#d97706', color: '#0c0a09', fontWeight: 'bold', borderRadius: '12px', border: 'none', cursor: 'pointer' }}>
                  Add to Order
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SCREEN 4: PRODUCT DETAIL */}
        {currentScreen === 'detail' && selectedProduct && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#1f140e', overflowY: 'auto', paddingBottom: '90px' }}>
            <div style={{ position: 'relative', height: '288px', width: '100%', backgroundColor: '#0c0a09' }}>
              <img src={selectedProduct.image} alt={selectedProduct.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div style={{ position: 'absolute', top: '16px', left: '16px', right: '16px', display: 'flex', justifyContent: 'space-between', zIndex: 10 }}>
                <button onClick={() => setCurrentScreen('home')} style={{ padding: '10px', borderRadius: '50%', backgroundColor: 'rgba(12, 10, 9, 0.7)', color: '#fef3c7', border: 'none', cursor: 'pointer' }}>
                  <ChevronLeft size={24} />
                </button>
                <button onClick={() => setCurrentScreen('cart')} style={{ padding: '10px', borderRadius: '50%', backgroundColor: 'rgba(12, 10, 9, 0.7)', color: '#fef3c7', border: 'none', cursor: 'pointer' }}>
                  <ShoppingBag size={20} />
                </button>
              </div>

              <div style={{ position: 'absolute', bottom: '16px', left: '20px', right: '20px' }}>
                <span style={{ fontSize: '10px', textTransform: 'uppercase', fontWeight: 'bold', color: '#fbbf24', backgroundColor: 'rgba(69, 26, 3, 0.8)', padding: '2px 8px', borderRadius: '4px' }}>
                  DON MACCHIATOS
                </span>
                <h2 style={{ fontSize: '24px', fontWeight: '900', color: '#fef3c7', margin: '4px 0' }}>{selectedProduct.name}</h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fbbf24', fontSize: '12px' }}>
                  <Star size={16} fill="#fbbf24" />
                  <span>{selectedProduct.rating}</span>
                </div>
              </div>
            </div>

            <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div>
                <h4 style={{ margin: '0 0 8px 0', fontSize: '12px', fontWeight: 'bold', color: '#fcd34d', textTransform: 'uppercase' }}>Description</h4>
                <p style={{ margin: 0, color: '#d6d3d1', fontSize: '14px', lineHeight: 1.6 }}>{selectedProduct.description}</p>
              </div>

              <div>
                <h4 style={{ margin: '0 0 8px 0', fontSize: '12px', fontWeight: 'bold', color: '#fcd34d', textTransform: 'uppercase' }}>Select Size</h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                  {['Small', 'Medium', 'Large'].map(size => (
                    <button
                      key={size}
                      onClick={() => setProductSize(size)}
                      style={{ padding: '10px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold', border: productSize === size ? '1px solid #f59e0b' : '1px solid rgba(120, 53, 15, 0.4)', backgroundColor: productSize === size ? '#d97706' : '#2a1a11', color: productSize === size ? '#0c0a09' : '#d6d3d1', cursor: 'pointer' }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', backgroundColor: '#2a1a11', borderRadius: '16px', border: '1px solid rgba(120, 53, 15, 0.3)' }}>
                <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#fde68a', textTransform: 'uppercase' }}>Quantity</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', backgroundColor: '#18100b', padding: '6px 12px', borderRadius: '12px', border: '1px solid rgba(120, 53, 15, 0.5)' }}>
                  <button onClick={() => setProductQty(Math.max(1, productQty - 1))} style={{ background: 'none', border: 'none', color: '#fbbf24', cursor: 'pointer' }}><Minus size={16} /></button>
                  <span style={{ fontWeight: 'bold', color: '#fef3c7', fontSize: '16px' }}>{productQty}</span>
                  <button onClick={() => setProductQty(productQty + 1)} style={{ background: 'none', border: 'none', color: '#fbbf24', cursor: 'pointer' }}><Plus size={16} /></button>
                </div>
              </div>
            </div>

            <div style={{ position: 'fixed', bottom: 0, maxWidth: '420px', width: '100%', backgroundColor: '#18100b', borderTop: '1px solid rgba(120, 53, 15, 0.4)', padding: '16px', boxSizing: 'border-box', zIndex: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span style={{ fontSize: '10px', color: '#a8a29e', textTransform: 'uppercase', display: 'block' }}>Price</span>
                <span style={{ fontSize: '20px', fontWeight: '900', color: '#fbbf24' }}>₱{(selectedProduct.price * productQty).toFixed(2)}</span>
              </div>
              <button
                onClick={() => {
                  handleAddToCart(selectedProduct, productSize, productQty);
                  setCurrentScreen('cart');
                }}
                style={{ padding: '14px 32px', backgroundColor: '#d97706', color: '#0c0a09', fontWeight: '900', borderRadius: '12px', border: 'none', cursor: 'pointer' }}
              >
                Buy Now
              </button>
            </div>
          </div>
        )}

        {/* SCREEN 5: CART */}
        {currentScreen === 'cart' && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#1f140e', overflowY: 'auto', paddingBottom: '90px' }}>
            <div style={{ padding: '16px', backgroundColor: '#2A180D', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, zIndex: 10, borderBottom: '1px solid rgba(120, 53, 15, 0.3)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <button onClick={() => setCurrentScreen('home')} style={{ padding: '8px', borderRadius: '12px', backgroundColor: 'rgba(69, 26, 3, 0.8)', border: '1px solid rgba(146, 64, 14, 0.4)', color: '#fcd34d', cursor: 'pointer' }}>
                  <ChevronLeft size={20} />
                </button>
                <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 'bold', color: '#fef3c7' }}>Shopping Cart</h2>
              </div>
              <span style={{ fontSize: '12px', color: '#fbbf24' }}>{cart.length} items</span>
            </div>

            {cart.length === 0 ? (
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '32px', textAlign: 'center' }}>
                <Coffee size={64} color="#92400e" style={{ marginBottom: '16px' }} />
                <h3 style={{ margin: '0 0 4px 0', fontSize: '18px', fontWeight: 'bold', color: '#fde68a' }}>Your Cart is Empty</h3>
                <p style={{ margin: '0 0 24px 0', fontSize: '12px', color: '#a8a29e' }}>Looks like you haven't added any macchiato drinks to your order yet.</p>
                <button onClick={() => setCurrentScreen('home')} style={{ padding: '12px 24px', backgroundColor: '#d97706', color: '#0c0a09', fontWeight: 'bold', borderRadius: '12px', border: 'none', cursor: 'pointer' }}>
                  Browse Menu
                </button>
              </div>
            ) : (
              <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <button onClick={toggleSelectAll} style={{ background: 'none', border: 'none', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', fontWeight: '600', color: '#fcd34d', cursor: 'pointer' }}>
                  <div style={{ width: '16px', height: '16px', borderRadius: '4px', border: '1px solid #f59e0b', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: cart.every(i => i.selected) ? '#f59e0b' : 'transparent', color: '#0c0a09' }}>
                    {cart.every(i => i.selected) && <Check size={12} />}
                  </div>
                  <span>Select All</span>
                </button>

                {cart.map(item => {
                  const itemToppingsTotal = item.toppings.reduce((sum, t) => sum + t.price, 0);
                  const itemUnitPrice = item.price + itemToppingsTotal;

                  return (
                    <div
                      key={item.cartId}
                      style={{ padding: '14px', borderRadius: '16px', backgroundColor: item.selected ? '#2a1a11' : '#1b120c', border: item.selected ? '1px solid rgba(146, 64, 14, 0.6)' : '1px solid rgba(120, 53, 15, 0.2)', display: 'flex', alignItems: 'center', gap: '12px' }}
                    >
                      <button onClick={() => toggleCartItemSelect(item.cartId)} style={{ width: '20px', height: '20px', borderRadius: '50%', border: '1px solid #f59e0b', backgroundColor: item.selected ? '#f59e0b' : 'transparent', color: '#0c0a09', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                        {item.selected && <Check size={14} />}
                      </button>

                      <img src={item.image} alt={item.name} style={{ width: '64px', height: '64px', borderRadius: '12px', objectFit: 'cover' }} />

                      <div style={{ flex: 1 }}>
                        <h4 style={{ margin: 0, fontWeight: 'bold', fontSize: '14px', color: '#fef3c7' }}>{item.name}</h4>
                        <span style={{ fontSize: '11px', color: 'rgba(253, 230, 138, 0.8)', display: 'block', marginTop: '2px' }}>
                          Size: {item.size}
                          {item.toppings.length > 0 && ` | + ${item.toppings.map(t => t.name).join(', ')}`}
                        </span>
                        <span style={{ fontSize: '12px', fontWeight: '900', color: '#fbbf24', display: 'block', marginTop: '4px' }}>
                          ₱{(itemUnitPrice * item.quantity).toFixed(2)}
                        </span>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: '#18100b', padding: '4px 8px', borderRadius: '8px', border: '1px solid rgba(120, 53, 15, 0.4)' }}>
                        <button onClick={() => updateQuantity(item.cartId, -1)} style={{ background: 'none', border: 'none', color: '#a8a29e', cursor: 'pointer' }}><Minus size={12} /></button>
                        <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#fef3c7' }}>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.cartId, 1)} style={{ background: 'none', border: 'none', color: '#a8a29e', cursor: 'pointer' }}><Plus size={12} /></button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {cart.length > 0 && (
              <div style={{ position: 'fixed', bottom: 0, maxWidth: '420px', width: '100%', backgroundColor: '#18100b', borderTop: '1px solid rgba(120, 53, 15, 0.4)', padding: '16px', boxSizing: 'border-box', zIndex: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <span style={{ fontSize: '10px', color: '#a8a29e', textTransform: 'uppercase', display: 'block' }}>Total Amount</span>
                  <span style={{ fontSize: '20px', fontWeight: '900', color: '#fbbf24' }}>₱{cartSubtotal}.00</span>
                </div>
                <button
                  onClick={() => setCurrentScreen('checkout')}
                  disabled={cartSubtotal === 0}
                  style={{ padding: '14px 32px', backgroundColor: '#d97706', color: '#0c0a09', fontWeight: '900', borderRadius: '12px', border: 'none', cursor: 'pointer' }}
                >
                  Check out
                </button>
              </div>
            )}
          </div>
        )}

        {/* SCREEN 6: CHECKOUT / ORDER DETAILS */}
        {currentScreen === 'checkout' && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#1f140e', overflowY: 'auto', paddingBottom: '90px' }}>
            <div style={{ padding: '16px', backgroundColor: '#2A180D', display: 'flex', alignItems: 'center', gap: '12px', position: 'sticky', top: 0, zIndex: 10, borderBottom: '1px solid rgba(120, 53, 15, 0.3)' }}>
              <button onClick={() => setCurrentScreen('cart')} style={{ padding: '8px', borderRadius: '12px', backgroundColor: 'rgba(69, 26, 3, 0.8)', border: '1px solid rgba(146, 64, 14, 0.4)', color: '#fcd34d', cursor: 'pointer' }}>
                <ChevronLeft size={20} />
              </button>
              <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 'bold', color: '#fef3c7' }}>Order Details</h2>
            </div>

            <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', padding: '4px', backgroundColor: '#18100b', borderRadius: '16px', border: '1px solid rgba(120, 53, 15, 0.4)' }}>
                <button
                  onClick={() => setFulfillmentType('Delivery')}
                  style={{ padding: '10px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold', border: 'none', backgroundColor: fulfillmentType === 'Delivery' ? '#d97706' : 'transparent', color: fulfillmentType === 'Delivery' ? '#0c0a09' : '#a8a29e', cursor: 'pointer' }}
                >
                  Delivery
                </button>
                <button
                  onClick={() => setFulfillmentType('Pickup')}
                  style={{ padding: '10px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold', border: 'none', backgroundColor: fulfillmentType === 'Pickup' ? '#d97706' : 'transparent', color: fulfillmentType === 'Pickup' ? '#0c0a09' : '#a8a29e', cursor: 'pointer' }}
                >
                  Pickup
                </button>
              </div>

              {fulfillmentType === 'Delivery' && (
                <div style={{ backgroundColor: '#2a1a11', border: '1px solid rgba(120, 53, 15, 0.4)', borderRadius: '16px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(120, 53, 15, 0.3)', paddingBottom: '8px' }}>
                    <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#fbbf24', textTransform: 'uppercase' }}>Delivery Address</span>
                    <button onClick={() => setCurrentScreen('edit-address')} style={{ background: 'none', border: 'none', color: '#fbbf24', fontSize: '12px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer' }}>
                      <Edit3 size={14} />
                      <span>Edit address</span>
                    </button>
                  </div>
                  <div>
                    <h4 style={{ margin: '0 0 4px 0', fontSize: '14px', fontWeight: 'bold', color: '#fef3c7' }}>{user.name}</h4>
                    <p style={{ margin: '0 0 2px 0', fontSize: '12px', color: '#d6d3d1' }}>{user.address}</p>
                    <p style={{ margin: 0, fontSize: '12px', color: '#a8a29e' }}>{user.email}</p>
                  </div>
                </div>
              )}

              <div style={{ backgroundColor: '#2a1a11', border: '1px solid rgba(120, 53, 15, 0.4)', borderRadius: '16px', padding: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#d6d3d1', fontSize: '12px' }}>
                  <FileText size={16} color="#fbbf24" />
                  <span>Notes: {orderNotes || 'No special notes added'}</span>
                </div>
                <button
                  onClick={() => {
                    const note = prompt('Add order notes:', orderNotes);
                    if (note !== null) setOrderNotes(note);
                  }}
                  style={{ backgroundColor: 'rgba(120, 53, 15, 0.4)', border: '1px solid rgba(180, 83, 9, 0.4)', color: '#fcd34d', padding: '6px 12px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold', cursor: 'pointer' }}
                >
                  Add notes
                </button>
              </div>

              <div style={{ backgroundColor: '#2a1a11', border: '1px solid rgba(120, 53, 15, 0.4)', borderRadius: '16px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <h4 style={{ margin: 0, fontSize: '12px', fontWeight: 'bold', color: '#fbbf24', textTransform: 'uppercase', borderBottom: '1px solid rgba(120, 53, 15, 0.3)', paddingBottom: '8px' }}>
                  Items Ordered
                </h4>

                {cart.filter(i => i.selected).map(item => (
                  <div key={item.cartId} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                    <div>
                      <span style={{ fontWeight: '600', color: '#fef3c7' }}>{item.name}</span>
                      <span style={{ color: '#a8a29e', marginLeft: '8px' }}>x{item.quantity}</span>
                    </div>
                    <span style={{ fontWeight: 'bold', color: '#fcd34d' }}>₱{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}

                <div style={{ borderTop: '1px solid rgba(120, 53, 15, 0.4)', paddingTop: '12px', display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#a8a29e' }}>
                    <span>Price Subtotal</span>
                    <span>₱{cartSubtotal}.00</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#a8a29e' }}>
                    <span>Delivery Fee</span>
                    <span>₱{deliveryFee}.00</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', fontWeight: '900', color: '#fcd34d', paddingTop: '6px', borderTop: '1px solid rgba(120, 53, 15, 0.2)' }}>
                    <span>Total</span>
                    <span>₱{grandTotal}.00</span>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ position: 'fixed', bottom: 0, maxWidth: '420px', width: '100%', backgroundColor: '#18100b', borderTop: '1px solid rgba(120, 53, 15, 0.4)', padding: '16px', boxSizing: 'border-box', zIndex: 20 }}>
              <button
                onClick={() => setCurrentScreen('payment')}
                style={{ width: '100%', padding: '14px', backgroundColor: '#d97706', color: '#0c0a09', fontWeight: '900', borderRadius: '12px', border: 'none', cursor: 'pointer', fontSize: '16px' }}
              >
                Proceed to Payment
              </button>
            </div>
          </div>
        )}

        {/* SCREEN 7: PAYMENT */}
        {currentScreen === 'payment' && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#1f140e', overflowY: 'auto', paddingBottom: '90px' }}>
            <div style={{ padding: '16px', backgroundColor: '#2A180D', display: 'flex', alignItems: 'center', gap: '12px', position: 'sticky', top: 0, zIndex: 10, borderBottom: '1px solid rgba(120, 53, 15, 0.3)' }}>
              <button onClick={() => setCurrentScreen('checkout')} style={{ padding: '8px', borderRadius: '12px', backgroundColor: 'rgba(69, 26, 3, 0.8)', border: '1px solid rgba(146, 64, 14, 0.4)', color: '#fcd34d', cursor: 'pointer' }}>
                <ChevronLeft size={20} />
              </button>
              <div>
                <h2 style={{ margin: 0, fontSize: '16px', fontWeight: 'bold', color: '#fef3c7' }}>Don Macchiatos Payment</h2>
                <span style={{ fontSize: '10px', color: '#fbbf24', fontFamily: 'monospace' }}>Payment Simulation</span>
              </div>
            </div>

            <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div>
                <h3 style={{ margin: '0 0 12px 0', fontSize: '12px', fontWeight: 'bold', color: '#fcd34d', textTransform: 'uppercase' }}>
                  Select a Payment Method
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {['GCash', 'PayMaya', 'Cash on Delivery (COD)'].map(method => (
                    <div
                      key={method}
                      onClick={() => setPaymentMethod(method)}
                      style={{ padding: '16px', borderRadius: '16px', border: paymentMethod === method ? '1px solid #f59e0b' : '1px solid rgba(120, 53, 15, 0.3)', backgroundColor: paymentMethod === method ? 'rgba(120, 53, 15, 0.4)' : '#2a1a11', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <CreditCard size={20} color="#fbbf24" />
                        <span style={{ fontSize: '14px', fontWeight: 'bold', color: '#fef3c7' }}>{method}</span>
                      </div>
                      <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '1px solid #f59e0b', backgroundColor: paymentMethod === method ? '#f59e0b' : 'transparent', color: '#0c0a09', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        {paymentMethod === method && <Check size={14} />}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ backgroundColor: '#2a1a11', border: '1px solid rgba(120, 53, 15, 0.4)', borderRadius: '16px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <h4 style={{ margin: 0, fontSize: '12px', fontWeight: 'bold', color: '#fbbf24', textTransform: 'uppercase', borderBottom: '1px solid rgba(120, 53, 15, 0.3)', paddingBottom: '8px' }}>
                  Order Summary
                </h4>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '12px' }}>
                  {cart.filter(i => i.selected).map(i => (
                    <div key={i.cartId} style={{ display: 'flex', justifyContent: 'space-between', color: '#d6d3d1' }}>
                      <span>• {i.name}</span>
                      <span style={{ fontWeight: '600' }}>₱{(i.price * i.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#d6d3d1' }}>
                    <span>• Delivery</span>
                    <span style={{ fontWeight: '600' }}>₱{deliveryFee}.00</span>
                  </div>
                </div>

                <div style={{ borderTop: '1px solid rgba(120, 53, 15, 0.4)', paddingTop: '8px', display: 'flex', justifyContent: 'space-between', fontSize: '14px', fontWeight: '900', color: '#fcd34d' }}>
                  <span>Total:</span>
                  <span style={{ fontSize: '16px', color: '#fbbf24' }}>₱{grandTotal}.00</span>
                </div>
              </div>
            </div>

            <div style={{ position: 'fixed', bottom: 0, maxWidth: '420px', width: '100%', backgroundColor: '#18100b', borderTop: '1px solid rgba(120, 53, 15, 0.4)', padding: '16px', boxSizing: 'border-box', zIndex: 20 }}>
              <button
                onClick={() => setCurrentScreen('confirmation')}
                style={{ width: '100%', padding: '16px', backgroundColor: '#d97706', color: '#0c0a09', fontWeight: '900', borderRadius: '16px', border: 'none', cursor: 'pointer', fontSize: '16px' }}
              >
                Place Order
              </button>
            </div>
          </div>
        )}

        {/* SCREEN 8: ORDER CONFIRMATION & TRACKING */}
        {currentScreen === 'confirmation' && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#1f140e', padding: '24px', justifyContent: 'space-between', textAlign: 'center' }}>
            <div style={{ margin: 'auto 0', display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div style={{ width: '80px', height: '80px', backgroundColor: 'rgba(245, 158, 11, 0.2)', border: '2px solid #f59e0b', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto', color: '#fbbf24' }}>
                <CheckCircle2 size={48} />
              </div>

              <div>
                <h2 style={{ margin: '0 0 4px 0', fontSize: '24px', fontWeight: '900', color: '#fef3c7' }}>Order Confirmation</h2>
                <p style={{ margin: 0, fontSize: '12px', color: 'rgba(253, 230, 138, 0.8)', maxWidth: '280px', marginLeft: 'auto', marginRight: 'auto' }}>
                  Your order has been successfully placed! Thank you for choosing Don Macchiatos  UEP Branch.
                </p>
              </div>

              <div style={{ backgroundColor: '#2a1a11', border: '1px solid rgba(120, 53, 15, 0.5)', borderRadius: '16px', padding: '16px', textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: '#fbbf24', borderBottom: '1px solid rgba(120, 53, 15, 0.3)', paddingBottom: '12px' }}>
                  <Clock size={24} />
                  <div>
                    <span style={{ fontSize: '10px', textTransform: 'uppercase', fontWeight: 'bold', color: '#a8a29e', display: 'block' }}>Estimated Delivery Time</span>
                    <span style={{ fontSize: '20px', fontWeight: '900', color: '#fef3c7' }}>15 min</span>
                  </div>
                </div>

                <p style={{ margin: 0, fontSize: '12px', color: '#d6d3d1' }}>
                  Preparing your drink. Your rider will pick it up once it's ready.
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                setCart([]);
                setCurrentScreen('home');
              }}
              style={{ width: '100%', padding: '14px', backgroundColor: '#d97706', color: '#0c0a09', fontWeight: 'bold', borderRadius: '12px', border: 'none', cursor: 'pointer' }}
            >
              See order / Return Home
            </button>
          </div>
        )}

        {/* SCREEN 9: PROFILE DRAWER */}
        {isDrawerOpen && (
          <div style={{ position: 'fixed', inset: 0, zIndex: 50, backgroundColor: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(4px)', display: 'flex', justifyContent: 'flex-start' }}>
            <div style={{ width: '80%', maxWidth: '320px', backgroundColor: '#24160d', height: '100%', padding: '24px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', borderRight: '1px solid rgba(120, 53, 15, 0.4)' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '10px', textTransform: 'uppercase', fontWeight: 'bold', color: '#fbbf24', letterSpacing: '1px' }}>User Profile</span>
                  <button onClick={() => setIsDrawerOpen(false)} style={{ background: 'none', border: 'none', color: '#a8a29e', cursor: 'pointer' }}>
                    <X size={20} />
                  </button>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid rgba(120, 53, 15, 0.3)', paddingBottom: '16px' }}>
                  <div style={{ width: '56px', height: '56px', borderRadius: '50%', border: '2px solid #f59e0b', overflow: 'hidden', backgroundColor: '#0c0a09' }}>
                    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80" alt="Avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  <div>
                    <h3 style={{ margin: 0, fontWeight: 'bold', color: '#fef3c7', fontSize: '16px' }}>{user.name}</h3>
                    <p style={{ margin: 0, fontSize: '12px', color: '#a8a29e', fontFamily: 'monospace' }}>{user.email}</p>
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {[
                    { label: 'My Order', icon: ShoppingBag, action: () => { setIsDrawerOpen(false); setCurrentScreen('cart'); } },
                    { label: 'My Profile', icon: User, action: () => { setIsDrawerOpen(false); setCurrentScreen('edit-address'); } },
                    { label: 'Location', icon: MapPin, action: () => { setIsDrawerOpen(false); setCurrentScreen('edit-address'); } },
                    { label: 'Settings', icon: Settings, action: () => { setIsDrawerOpen(false); showToast('Settings clicked'); } },
                  ].map((item, idx) => (
                    <button
                      key={idx}
                      onClick={item.action}
                      style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', borderRadius: '12px', backgroundColor: 'transparent', border: 'none', color: 'rgba(253, 230, 138, 0.9)', fontSize: '14px', fontWeight: '500', cursor: 'pointer' }}
                    >
                      <item.icon size={16} color="#fbbf24" />
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={() => {
                  setIsDrawerOpen(false);
                  setCurrentScreen('splash');
                }}
                style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '8px', padding: '12px', backgroundColor: 'rgba(136, 19, 55, 0.4)', border: '1px solid rgba(159, 18, 57, 0.4)', color: '#fecdd3', borderRadius: '12px', fontSize: '14px', fontWeight: 'bold', cursor: 'pointer' }}
              >
                <LogOut size={16} />
                <span>Log Out</span>
              </button>
            </div>
          </div>
        )}

        {/* SCREEN 10: EDIT ADDRESS */}
        {currentScreen === 'edit-address' && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: '#1f140e', overflowY: 'auto' }}>
            <div style={{ padding: '16px', backgroundColor: '#2A180D', display: 'flex', alignItems: 'center', gap: '12px', position: 'sticky', top: 0, zIndex: 10, borderBottom: '1px solid rgba(120, 53, 15, 0.3)' }}>
              <button onClick={() => setCurrentScreen('checkout')} style={{ padding: '8px', borderRadius: '12px', backgroundColor: 'rgba(69, 26, 3, 0.8)', border: '1px solid rgba(146, 64, 14, 0.4)', color: '#fcd34d', cursor: 'pointer' }}>
                <ChevronLeft size={20} />
              </button>
              <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 'bold', color: '#fef3c7' }}>Edit Address</h2>
            </div>

            <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', flex: 1 }}>
              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#fde68a', marginBottom: '4px', display: 'block' }}>Full Name</label>
                <input
                  type="text"
                  value={user.name}
                  onChange={e => setUser({ ...user, name: e.target.value })}
                  style={{ width: '100%', backgroundColor: '#18100b', border: '1px solid rgba(120, 53, 15, 0.5)', borderRadius: '12px', padding: '12px', fontSize: '14px', color: '#fef3c7', boxSizing: 'border-box' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#fde68a', marginBottom: '4px', display: 'block' }}>Phone Number</label>
                <input
                  type="text"
                  value={user.phone}
                  onChange={e => setUser({ ...user, phone: e.target.value })}
                  style={{ width: '100%', backgroundColor: '#18100b', border: '1px solid rgba(120, 53, 15, 0.5)', borderRadius: '12px', padding: '12px', fontSize: '14px', color: '#fef3c7', boxSizing: 'border-box' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#fde68a', marginBottom: '4px', display: 'block' }}>Address</label>
                <textarea
                  rows={2}
                  value={user.address}
                  onChange={e => setUser({ ...user, address: e.target.value })}
                  style={{ width: '100%', backgroundColor: '#18100b', border: '1px solid rgba(120, 53, 15, 0.5)', borderRadius: '12px', padding: '12px', fontSize: '14px', color: '#fef3c7', resize: 'none', boxSizing: 'border-box' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '12px', fontWeight: '600', color: '#fde68a', marginBottom: '4px', display: 'block' }}>Address Details / Landmark</label>
                <input
                  type="text"
                  value={user.details}
                  onChange={e => setUser({ ...user, details: e.target.value })}
                  placeholder="e.g. purok 2"
                  style={{ width: '100%', backgroundColor: '#18100b', border: '1px solid rgba(120, 53, 15, 0.5)', borderRadius: '12px', padding: '12px', fontSize: '14px', color: '#fef3c7', boxSizing: 'border-box' }}
                />
              </div>
            </div>

            <div style={{ padding: '16px', backgroundColor: '#18100b', borderTop: '1px solid rgba(120, 53, 15, 0.4)' }}>
              <button
                onClick={() => {
                  showToast('Address saved successfully!');
                  setCurrentScreen('checkout');
                }}
                style={{ width: '100%', padding: '14px', backgroundColor: '#d97706', color: '#0c0a09', fontWeight: '900', borderRadius: '12px', border: 'none', cursor: 'pointer' }}
              >
                Save Address
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}