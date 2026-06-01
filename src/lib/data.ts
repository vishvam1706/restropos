// ─── MENU ITEMS ─────────────────────────────────────────────────────────────
export const menuCategories = [
  { id: "1", name: "Starters", count: 12 },
  { id: "2", name: "Main Course", count: 18 },
  { id: "3", name: "Biryani", count: 8 },
  { id: "4", name: "Breads", count: 10 },
  { id: "5", name: "Desserts", count: 9 },
  { id: "6", name: "Beverages", count: 14 },
  { id: "7", name: "Combos", count: 6 },
];

export const menuItems = [
  { id: "1", name: "Paneer Tikka", category: "Starters", price: 280, cost: 120, available: true, veg: true, image: "🧀" },
  { id: "2", name: "Chicken 65", category: "Starters", price: 320, cost: 140, available: true, veg: false, image: "🍗" },
  { id: "3", name: "Veg Spring Roll", category: "Starters", price: 180, cost: 70, available: true, veg: true, image: "🥢" },
  { id: "4", name: "Seekh Kebab", category: "Starters", price: 350, cost: 160, available: false, veg: false, image: "🍢" },
  { id: "5", name: "Dal Makhani", category: "Main Course", price: 240, cost: 80, available: true, veg: true, image: "🫕" },
  { id: "6", name: "Butter Chicken", category: "Main Course", price: 380, cost: 170, available: true, veg: false, image: "🍛" },
  { id: "7", name: "Palak Paneer", category: "Main Course", price: 260, cost: 90, available: true, veg: true, image: "🥬" },
  { id: "8", name: "Chicken Biryani", category: "Biryani", price: 420, cost: 190, available: true, veg: false, image: "🍚" },
  { id: "9", name: "Veg Biryani", category: "Biryani", price: 320, cost: 110, available: true, veg: true, image: "🌾" },
  { id: "10", name: "Garlic Naan", category: "Breads", price: 60, cost: 20, available: true, veg: true, image: "🫓" },
  { id: "11", name: "Butter Roti", category: "Breads", price: 30, cost: 10, available: true, veg: true, image: "🫓" },
  { id: "12", name: "Gulab Jamun", category: "Desserts", price: 120, cost: 40, available: true, veg: true, image: "🍮" },
  { id: "13", name: "Mango Lassi", category: "Beverages", price: 100, cost: 35, available: true, veg: true, image: "🥭" },
  { id: "14", name: "Masala Chai", category: "Beverages", price: 60, cost: 15, available: true, veg: true, image: "☕" },
  { id: "15", name: "Cold Coffee", category: "Beverages", price: 140, cost: 50, available: true, veg: true, image: "☕" },
  { id: "16", name: "Family Combo", category: "Combos", price: 899, cost: 380, available: true, veg: false, image: "🎁" },
];

// ─── TABLES ──────────────────────────────────────────────────────────────────
export const tables = [
  { id: "T1", name: "Table 1", capacity: 2, status: "occupied", waiter: "Ravi", orderId: "ORD-001" },
  { id: "T2", name: "Table 2", capacity: 4, status: "available", waiter: null, orderId: null },
  { id: "T3", name: "Table 3", capacity: 4, status: "occupied", waiter: "Priya", orderId: "ORD-002" },
  { id: "T4", name: "Table 4", capacity: 6, status: "reserved", waiter: null, orderId: null },
  { id: "T5", name: "Table 5", capacity: 2, status: "available", waiter: null, orderId: null },
  { id: "T6", name: "Table 6", capacity: 4, status: "occupied", waiter: "Amit", orderId: "ORD-003" },
  { id: "T7", name: "Table 7", capacity: 8, status: "available", waiter: null, orderId: null },
  { id: "T8", name: "Table 8", capacity: 4, status: "occupied", waiter: "Sunita", orderId: "ORD-004" },
  { id: "T9", name: "Table 9", capacity: 2, status: "available", waiter: null, orderId: null },
  { id: "T10", name: "Table 10", capacity: 6, status: "reserved", waiter: null, orderId: null },
  { id: "T11", name: "Table 11", capacity: 4, status: "occupied", waiter: "Ravi", orderId: "ORD-005" },
  { id: "T12", name: "Table 12", capacity: 2, status: "available", waiter: null, orderId: null },
];

// ─── ORDERS ──────────────────────────────────────────────────────────────────
export const orders = [
  {
    id: "ORD-001", tableId: "T1", type: "dine-in", status: "preparing",
    items: [
      { itemId: "1", name: "Paneer Tikka", qty: 2, price: 280 },
      { itemId: "10", name: "Garlic Naan", qty: 4, price: 60 },
      { itemId: "5", name: "Dal Makhani", qty: 1, price: 240 },
    ],
    total: 1100, createdAt: "2024-01-15T12:30:00", waiter: "Ravi", source: "dine-in"
  },
  {
    id: "ORD-002", tableId: "T3", type: "dine-in", status: "served",
    items: [
      { itemId: "6", name: "Butter Chicken", qty: 1, price: 380 },
      { itemId: "8", name: "Chicken Biryani", qty: 2, price: 420 },
    ],
    total: 1220, createdAt: "2024-01-15T11:45:00", waiter: "Priya", source: "dine-in"
  },
  {
    id: "ORD-003", tableId: null, type: "delivery", status: "out-for-delivery",
    items: [
      { itemId: "8", name: "Chicken Biryani", qty: 1, price: 420 },
      { itemId: "13", name: "Mango Lassi", qty: 2, price: 100 },
    ],
    total: 620, createdAt: "2024-01-15T12:10:00", waiter: null, source: "swiggy", customer: "Rahul M."
  },
  {
    id: "ORD-004", tableId: "T8", type: "dine-in", status: "billed",
    items: [
      { itemId: "2", name: "Chicken 65", qty: 2, price: 320 },
      { itemId: "9", name: "Veg Biryani", qty: 1, price: 320 },
    ],
    total: 960, createdAt: "2024-01-15T11:00:00", waiter: "Sunita", source: "dine-in"
  },
  {
    id: "ORD-005", tableId: null, type: "takeaway", status: "ready",
    items: [
      { itemId: "16", name: "Family Combo", qty: 1, price: 899 },
    ],
    total: 899, createdAt: "2024-01-15T12:20:00", waiter: null, source: "zomato", customer: "Sneha K."
  },
  {
    id: "ORD-006", tableId: null, type: "delivery", status: "pending",
    items: [
      { itemId: "7", name: "Palak Paneer", qty: 1, price: 260 },
      { itemId: "10", name: "Garlic Naan", qty: 3, price: 60 },
    ],
    total: 440, createdAt: "2024-01-15T12:45:00", waiter: null, source: "swiggy", customer: "Kiran P."
  },
];

// ─── INVENTORY ───────────────────────────────────────────────────────────────
export const inventory = [
  { id: "1", name: "Chicken (Raw)", unit: "kg", stock: 45.5, minStock: 10, cost: 220, category: "Meat", lastUpdated: "2024-01-15" },
  { id: "2", name: "Paneer", unit: "kg", stock: 8.2, minStock: 5, cost: 340, category: "Dairy", lastUpdated: "2024-01-15" },
  { id: "3", name: "Basmati Rice", unit: "kg", stock: 60, minStock: 20, cost: 85, category: "Grains", lastUpdated: "2024-01-14" },
  { id: "4", name: "Tomatoes", unit: "kg", stock: 12.5, minStock: 5, cost: 40, category: "Vegetables", lastUpdated: "2024-01-15" },
  { id: "5", name: "Onions", unit: "kg", stock: 3.2, minStock: 5, cost: 30, category: "Vegetables", lastUpdated: "2024-01-15" },
  { id: "6", name: "Cooking Oil", unit: "litre", stock: 22, minStock: 10, cost: 180, category: "Oils", lastUpdated: "2024-01-13" },
  { id: "7", name: "Milk", unit: "litre", stock: 18, minStock: 10, cost: 65, category: "Dairy", lastUpdated: "2024-01-15" },
  { id: "8", name: "Butter", unit: "kg", stock: 4.5, minStock: 2, cost: 520, category: "Dairy", lastUpdated: "2024-01-14" },
  { id: "9", name: "Wheat Flour", unit: "kg", stock: 35, minStock: 15, cost: 45, category: "Grains", lastUpdated: "2024-01-12" },
  { id: "10", name: "Spice Mix (Garam Masala)", unit: "kg", stock: 1.2, minStock: 0.5, cost: 680, category: "Spices", lastUpdated: "2024-01-10" },
  { id: "11", name: "Cream", unit: "litre", stock: 6, minStock: 3, cost: 240, category: "Dairy", lastUpdated: "2024-01-15" },
  { id: "12", name: "Sugar", unit: "kg", stock: 14, minStock: 5, cost: 48, category: "Others", lastUpdated: "2024-01-11" },
];

// ─── EMPLOYEES ───────────────────────────────────────────────────────────────
export const employees = [
  { id: "1", name: "Ravi Kumar", role: "Waiter", phone: "9876543210", status: "active", salary: 18000, joinDate: "2022-03-15", shift: "Morning", attendance: 96 },
  { id: "2", name: "Priya Sharma", role: "Waiter", phone: "9876543211", status: "active", salary: 18000, joinDate: "2022-06-01", shift: "Evening", attendance: 98 },
  { id: "3", name: "Amit Patel", role: "Captain", phone: "9876543212", status: "active", salary: 25000, joinDate: "2021-11-20", shift: "Morning", attendance: 99 },
  { id: "4", name: "Sunita Rao", role: "Waiter", phone: "9876543213", status: "active", salary: 18000, joinDate: "2023-01-10", shift: "Morning", attendance: 94 },
  { id: "5", name: "Deepak Singh", role: "Chef", phone: "9876543214", status: "active", salary: 35000, joinDate: "2021-08-05", shift: "Both", attendance: 97 },
  { id: "6", name: "Meena Joshi", role: "Chef", phone: "9876543215", status: "active", salary: 28000, joinDate: "2022-09-18", shift: "Evening", attendance: 95 },
  { id: "7", name: "Suresh Nair", role: "Manager", phone: "9876543216", status: "active", salary: 45000, joinDate: "2020-05-12", shift: "Both", attendance: 100 },
  { id: "8", name: "Kavita Mehta", role: "Cashier", phone: "9876543217", status: "inactive", salary: 20000, joinDate: "2023-04-22", shift: "Morning", attendance: 88 },
];

// ─── CUSTOMERS ───────────────────────────────────────────────────────────────
export const customers = [
  { id: "1", name: "Rahul Mehta", phone: "9876501234", email: "rahul@email.com", visits: 24, totalSpent: 18450, lastVisit: "2024-01-14", loyalty: "Gold" },
  { id: "2", name: "Sneha Kapoor", phone: "9876501235", email: "sneha@email.com", visits: 15, totalSpent: 11200, lastVisit: "2024-01-15", loyalty: "Silver" },
  { id: "3", name: "Vikram Patel", phone: "9876501236", email: "vikram@email.com", visits: 38, totalSpent: 32600, lastVisit: "2024-01-12", loyalty: "Platinum" },
  { id: "4", name: "Ananya Singh", phone: "9876501237", email: "ananya@email.com", visits: 8, totalSpent: 5800, lastVisit: "2024-01-10", loyalty: "Bronze" },
  { id: "5", name: "Kiran Reddy", phone: "9876501238", email: "kiran@email.com", visits: 52, totalSpent: 48900, lastVisit: "2024-01-15", loyalty: "Platinum" },
  { id: "6", name: "Pooja Nair", phone: "9876501239", email: "pooja@email.com", visits: 11, totalSpent: 7650, lastVisit: "2024-01-08", loyalty: "Silver" },
];

// ─── SALES REPORT DATA ────────────────────────────────────────────────────────
export const dailySales = [
  { date: "Jan 9", revenue: 18200, orders: 42 },
  { date: "Jan 10", revenue: 22400, orders: 56 },
  { date: "Jan 11", revenue: 19800, orders: 48 },
  { date: "Jan 12", revenue: 28600, orders: 71 },
  { date: "Jan 13", revenue: 31200, orders: 78 },
  { date: "Jan 14", revenue: 35800, orders: 89 },
  { date: "Jan 15", revenue: 29400, orders: 73 },
];

export const categoryRevenue = [
  { name: "Main Course", value: 38 },
  { name: "Biryani", value: 22 },
  { name: "Starters", value: 18 },
  { name: "Beverages", value: 10 },
  { name: "Desserts", value: 7 },
  { name: "Breads", value: 5 },
];

export const sourceRevenue = [
  { name: "Dine-in", value: 52 },
  { name: "Swiggy", value: 24 },
  { name: "Zomato", value: 18 },
  { name: "Takeaway", value: 6 },
];

export const dashboardStats = {
  todayRevenue: 29400,
  todayOrders: 73,
  activeTablesPct: 67,
  avgOrderValue: 403,
  revenueGrowth: 12.4,
  ordersGrowth: 8.2,
  newCustomers: 14,
  inventoryAlerts: 2,
};
