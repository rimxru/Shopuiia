// LocalStorage utilities for 3C Gadget Hub

const STORAGE_KEYS = {
  CART: 'gadgethub_cart',
  USER: 'gadgethub_user',
  USERS: 'gadgethub_users',
  ORDERS: 'gadgethub_orders',
  REVIEWS: 'gadgethub_reviews',
  ADMIN: 'gadgethub_admin'
};

// Generic storage helpers
export const storage = {
  get: (key) => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch {
      return null;
    }
  },
  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  },
  remove: (key) => {
    localStorage.removeItem(key);
  }
};

// Cart functions
export const cartStorage = {
  get: () => storage.get(STORAGE_KEYS.CART) || [],
  
  add: (product, quantity = 1) => {
    const cart = cartStorage.get();
    const existingIndex = cart.findIndex(item => item.id === product.id);
    
    if (existingIndex >= 0) {
      cart[existingIndex].quantity += quantity;
    } else {
      cart.push({ ...product, quantity });
    }
    
    storage.set(STORAGE_KEYS.CART, cart);
    return cart;
  },
  
  update: (productId, quantity) => {
    const cart = cartStorage.get();
    const index = cart.findIndex(item => item.id === productId);
    
    if (index >= 0) {
      if (quantity <= 0) {
        cart.splice(index, 1);
      } else {
        cart[index].quantity = quantity;
      }
    }
    
    storage.set(STORAGE_KEYS.CART, cart);
    return cart;
  },
  
  remove: (productId) => {
    const cart = cartStorage.get().filter(item => item.id !== productId);
    storage.set(STORAGE_KEYS.CART, cart);
    return cart;
  },
  
  clear: () => {
    storage.set(STORAGE_KEYS.CART, []);
    return [];
  },
  
  getTotal: () => {
    const cart = cartStorage.get();
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  },
  
  getCount: () => {
    const cart = cartStorage.get();
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }
};

// User authentication
export const userStorage = {
  getCurrentUser: () => storage.get(STORAGE_KEYS.USER),
  
  login: (email, password) => {
    const users = storage.get(STORAGE_KEYS.USERS) || [];
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
      const { password: _, ...safeUser } = user;
      storage.set(STORAGE_KEYS.USER, safeUser);
      return { success: true, user: safeUser };
    }
    return { success: false, error: 'อีเมลหรือรหัสผ่านไม่ถูกต้อง' };
  },
  
  register: (userData) => {
    const users = storage.get(STORAGE_KEYS.USERS) || [];
    
    if (users.some(u => u.email === userData.email)) {
      return { success: false, error: 'อีเมลนี้ถูกใช้งานแล้ว' };
    }
    
    const newUser = {
      id: Date.now(),
      ...userData,
      createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    storage.set(STORAGE_KEYS.USERS, users);
    
    const { password: _, ...safeUser } = newUser;
    storage.set(STORAGE_KEYS.USER, safeUser);
    
    return { success: true, user: safeUser };
  },
  
  logout: () => {
    storage.remove(STORAGE_KEYS.USER);
  },
  
  updateProfile: (updates) => {
    const user = userStorage.getCurrentUser();
    if (!user) return { success: false, error: 'ไม่พบข้อมูลผู้ใช้' };
    
    const updatedUser = { ...user, ...updates };
    storage.set(STORAGE_KEYS.USER, updatedUser);
    
    // Update in users list too
    const users = storage.get(STORAGE_KEYS.USERS) || [];
    const index = users.findIndex(u => u.id === user.id);
    if (index >= 0) {
      users[index] = { ...users[index], ...updates };
      storage.set(STORAGE_KEYS.USERS, users);
    }
    
    return { success: true, user: updatedUser };
  }
};

// Orders
export const orderStorage = {
  getAll: () => storage.get(STORAGE_KEYS.ORDERS) || [],
  
  getByUser: (userId) => {
    const orders = orderStorage.getAll();
    return orders.filter(o => o.userId === userId);
  },
  
  create: (orderData) => {
    const orders = orderStorage.getAll();
    const newOrder = {
      id: `ORD${Date.now()}`,
      ...orderData,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    
    orders.push(newOrder);
    storage.set(STORAGE_KEYS.ORDERS, orders);
    
    // Clear cart after order
    cartStorage.clear();
    
    return newOrder;
  },
  
  updateStatus: (orderId, status) => {
    const orders = orderStorage.getAll();
    const index = orders.findIndex(o => o.id === orderId);
    
    if (index >= 0) {
      orders[index].status = status;
      orders[index].updatedAt = new Date().toISOString();
      storage.set(STORAGE_KEYS.ORDERS, orders);
      return orders[index];
    }
    return null;
  }
};

// Reviews
export const reviewStorage = {
  getByProduct: (productId) => {
    const reviews = storage.get(STORAGE_KEYS.REVIEWS) || [];
    return reviews.filter(r => r.productId === productId);
  },
  
  add: (reviewData) => {
    const reviews = storage.get(STORAGE_KEYS.REVIEWS) || [];
    const newReview = {
      id: Date.now(),
      ...reviewData,
      createdAt: new Date().toISOString()
    };
    
    reviews.push(newReview);
    storage.set(STORAGE_KEYS.REVIEWS, reviews);
    return newReview;
  }
};

// Admin authentication
export const adminStorage = {
  login: (username, password) => {
    // Default admin credentials
    if (username === 'admin' && password === 'admin123') {
      const admin = { id: 1, username: 'admin', role: 'admin' };
      storage.set(STORAGE_KEYS.ADMIN, admin);
      return { success: true, admin };
    }
    return { success: false, error: 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง' };
  },
  
  getCurrentAdmin: () => storage.get(STORAGE_KEYS.ADMIN),
  
  logout: () => {
    storage.remove(STORAGE_KEYS.ADMIN);
  },
  
  getAllUsers: () => {
    const users = storage.get(STORAGE_KEYS.USERS) || [];
    return users.map(({ password, ...user }) => user);
  }
};

// Format helpers
export const formatPrice = (price) => {
  return new Intl.NumberFormat('th-TH', {
    style: 'currency',
    currency: 'THB',
    minimumFractionDigits: 0
  }).format(price);
};

export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('th-TH', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

export const ORDER_STATUS = {
  pending: { label: 'รอชำระเงิน', color: '#ffaa00' },
  paid: { label: 'ชำระเงินแล้ว', color: '#00d4ff' },
  processing: { label: 'กำลังจัดเตรียม', color: '#0099ff' },
  shipped: { label: 'จัดส่งแล้ว', color: '#00ff88' },
  delivered: { label: 'สำเร็จ', color: '#00ff88' },
  cancelled: { label: 'ยกเลิก', color: '#ff4466' }
};
