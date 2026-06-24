import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { supabase } from "./supabase";
import {
  menuItems as seedMenuItems,
  menuCategories as seedMenuCategories,
  tables as seedTables,
  orders as seedOrders,
  inventory as seedInventory,
  employees as seedEmployees,
  customers as seedCustomers,
} from "@/lib/data";

// ─── TYPES ───────────────────────────────────────────────────────────────────

export type MenuItem = {
  id: string;
  name: string;
  category: string;
  price: number;
  cost: number;
  available: boolean;
  veg: boolean;
  image: string;
};

export type MenuCategory = { id: string; name: string; count: number };

export type TableStatus = "available" | "occupied" | "reserved";
export type Table = {
  id: string;
  name: string;
  capacity: number;
  status: TableStatus;
  waiter: string | null;
  orderId: string | null;
};

export type OrderStatus =
  | "pending"
  | "preparing"
  | "served"
  | "ready"
  | "out-for-delivery"
  | "billed"
  | "cancelled";

export type OrderItem = {
  itemId: string;
  name: string;
  qty: number;
  price: number;
};

export type Order = {
  id: string;
  tableId: string | null;
  type: "dine-in" | "takeaway" | "delivery";
  status: OrderStatus;
  items: OrderItem[];
  total: number;
  subtotal: number;
  gst: number;
  discount: number;
  createdAt: string;
  waiter: string | null;
  source: string;
  customer?: string;
  customerId?: string | null;
};

export type InventoryItem = {
  id: string;
  name: string;
  unit: string;
  stock: number;
  minStock: number;
  cost: number;
  category: string;
  lastUpdated: string;
};

// Added Restaurant type for SaaS platform
export type Restaurant = {
  id: string;
  name: string;
  subscription_status?: string;
  plan?: string;
};

export type Employee = {
  id: string;
  name: string;
  role: string;
  phone: string;
  status: "active" | "inactive";
  salary: number;
  joinDate: string;
  shift: string;
  attendance: number;
  pin: string | null; // PIN authorization for SaaS locks
};

export type LoyaltyTier = "Bronze" | "Silver" | "Gold" | "Platinum";

export type Customer = {
  id: string;
  name: string;
  phone: string;
  email: string;
  visits: number;
  totalSpent: number;
  lastVisit: string;
  loyalty: LoyaltyTier;
};

export type Settings = {
  restaurantName: string;
  address: string;
  phone: string;
  gstin: string;
  taxRate: number;
  serviceCharge: number;
  currency: string;
};

export type SubscriptionState = {
  status: string; // 'trial' | 'active' | 'expired'
  plan: string;   // 'trial' | 'starter' | 'pro'
  trialEndsAt: string;
};

// ─── RECIPE ENGINE ────────────────────────────────────────────────────────────
const RECIPES: Record<string, { name: string; qty: number }[]> = {
  "Paneer Tikka": [
    { name: "Paneer", qty: 0.2 },
    { name: "Spice Mix (Garam Masala)", qty: 0.05 },
  ],
  "Chicken 65": [
    { name: "Chicken (Raw)", qty: 0.25 },
    { name: "Spice Mix (Garam Masala)", qty: 0.04 },
  ],
  "Dal Makhani": [
    { name: "Butter", qty: 0.08 },
    { name: "Cream", qty: 0.05 },
    { name: "Tomatoes", qty: 0.1 },
  ],
  "Butter Chicken": [
    { name: "Chicken (Raw)", qty: 0.25 },
    { name: "Butter", qty: 0.05 },
    { name: "Cream", qty: 0.05 },
    { name: "Tomatoes", qty: 0.1 },
  ],
  "Palak Paneer": [
    { name: "Paneer", qty: 0.15 },
    { name: "Tomatoes", qty: 0.1 },
    { name: "Cream", qty: 0.03 },
  ],
  "Chicken Biryani": [
    { name: "Chicken (Raw)", qty: 0.3 },
    { name: "Basmati Rice", qty: 0.2 },
    { name: "Spice Mix (Garam Masala)", qty: 0.05 },
    { name: "Onions", qty: 0.1 },
  ],
  "Veg Biryani": [
    { name: "Basmati Rice", qty: 0.25 },
    { name: "Tomatoes", qty: 0.1 },
    { name: "Onions", qty: 0.1 },
    { name: "Spice Mix (Garam Masala)", qty: 0.03 },
  ],
  "Garlic Naan": [
    { name: "Wheat Flour", qty: 0.15 },
    { name: "Butter", qty: 0.02 },
  ],
  "Butter Roti": [
    { name: "Wheat Flour", qty: 0.1 },
    { name: "Butter", qty: 0.01 },
  ],
  "Gulab Jamun": [{ name: "Sugar", qty: 0.08 }, { name: "Milk", qty: 0.1 }],
  "Cold Coffee": [{ name: "Milk", qty: 0.25 }, { name: "Sugar", qty: 0.04 }],
  "Mango Lassi": [{ name: "Milk", qty: 0.25 }, { name: "Sugar", qty: 0.03 }],
  "Masala Chai": [{ name: "Milk", qty: 0.15 }, { name: "Sugar", qty: 0.02 }],
  "Veg Spring Roll": [
    { name: "Wheat Flour", qty: 0.15 },
    { name: "Cooking Oil", qty: 0.05 },
  ],
  "Seekh Kebab": [
    { name: "Chicken (Raw)", qty: 0.25 },
    { name: "Spice Mix (Garam Masala)", qty: 0.04 },
  ],
  "Family Combo": [
    { name: "Chicken (Raw)", qty: 0.5 },
    { name: "Basmati Rice", qty: 0.3 },
    { name: "Wheat Flour", qty: 0.1 },
    { name: "Butter", qty: 0.05 },
    { name: "Spice Mix (Garam Masala)", qty: 0.08 },
  ],
};

// ─── LOYALTY TIER LOGIC ───────────────────────────────────────────────────────
function calcLoyalty(totalSpent: number): LoyaltyTier {
  if (totalSpent >= 30000) return "Platinum";
  if (totalSpent >= 10000) return "Gold";
  if (totalSpent >= 5000) return "Silver";
  return "Bronze";
}

// ─── ORDER ID GENERATOR ───────────────────────────────────────────────────────
let _orderSeq = 100;
function nextOrderId(): string {
  _orderSeq += 1;
  return `ORD-${String(_orderSeq).padStart(3, "0")}`;
}

// ─── NORMALIZE SEED DATA (add missing fields) ─────────────────────────────────
const normalizeOrders = (): Order[] =>
  seedOrders.map((o) => ({
    ...o,
    type: o.type as Order["type"],
    status: o.status as OrderStatus,
    subtotal: o.total,
    gst: Math.round(o.total * 0.05),
    discount: 0,
    source: o.source ?? "dine-in",
  }));

// ─── STORE SEEDING ENGINE ──────────────────────────────────────────────────────
const seedNewRestaurantData = async (resId: string, restaurantName: string, ownerName: string) => {
  if (!supabase) return;
  try {
    // 1. Settings
    await supabase.from("settings").upsert({
      restaurant_id: resId,
      restaurant_name: restaurantName,
      address: "Enter address here",
      phone: "+91 98765 43210",
      gstin: "Enter GSTIN",
      tax_rate: 5,
      service_charge: 0,
      currency: "INR",
    });

    // 2. Employees (includes default PIN assignments)
    // We only seed 1 employee (the Owner/Manager) so the terminal is unlockable and they can access the panel.
    const empId = `${resId}-manager`;
    await supabase.from("employees").insert({
      id: empId,
      name: ownerName,
      role: "Manager",
      phone: "",
      status: "active",
      salary: 0,
      shift: "Both",
      attendance: 100,
      join_date: new Date().toISOString().split("T")[0],
      restaurant_id: resId,
      pin: "1111"
    });
  } catch (err) {
    console.error("Error seeding new restaurant data in database:", err);
  }
};

// ─── STORE ────────────────────────────────────────────────────────────────────

type Store = {
  // ─── RECIPE ENGINE ───────────────────────────────────────────────────────
  // Added SaaS multi-tenant fields
  restaurants: Restaurant[];
  activeTenant: string | null; // currently selected tenant in admin view
  // Actions
  setActiveTenant: (tenantId: string) => void;
  updatePlatformSettings: (payload: {
    defaultTrialLength?: number;
    smtpHost?: string;
    smtpPort?: number;
    smtpUser?: string;
    smtpPass?: string;
  }) => Promise<void>;
  // State
  restaurantId: string | null;
  impersonatingId: string | null; // Stores admin's own restaurant ID during impersonation
  activeUser: any | null;
  activeEmployee: Employee | null; // Currently unlocked staff
  lockScreen: boolean;            // Lock overlay trigger
  subscription: SubscriptionState | null; // SaaS Billing State
  menuItems: MenuItem[];
  menuCategories: MenuCategory[];
  tables: Table[];
  orders: Order[];
  inventory: InventoryItem[];
  employees: Employee[];
  customers: Customer[];
  settings: Settings;

  // Initialize & Auth Actions
  initializeStore: () => Promise<void>;
  clearSessionState: () => void;
  unlockWithPin: (pin: string) => boolean;
  lockSession: () => void;
  updateSubscriptionStatus: (status: string, plan?: string) => Promise<void>;
  impersonateTenant: (tenantId: string) => Promise<void>;
  stopImpersonating: () => Promise<void>;

  // Menu actions
  addMenuItem: (item: Omit<MenuItem, "id">) => Promise<void>;
  updateMenuItem: (id: string, data: Partial<MenuItem>) => Promise<void>;
  deleteMenuItem: (id: string) => Promise<void>;
  toggleMenuItemAvailability: (id: string) => Promise<void>;
  addMenuCategory: (name: string) => Promise<void>;
  deleteMenuCategory: (id: string) => Promise<void>;

  // Order actions
  placeOrder: (params: {
    type: Order["type"];
    tableId: string | null;
    items: OrderItem[];
    subtotal: number;
    gst: number;
    discount: number;
    total: number;
    waiter: string | null;
    source: string;
    customer?: string;
    customerId?: string | null;
    status: OrderStatus;
  }) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => Promise<void>;
  cancelOrder: (orderId: string) => Promise<void>;

  // Table actions
  setTableStatus: (tableId: string, status: TableStatus, orderId?: string | null, waiter?: string | null) => Promise<void>;

  // Inventory actions
  addInventoryItem: (item: Omit<InventoryItem, "id" | "lastUpdated">) => Promise<void>;
  updateInventoryItem: (id: string, data: Partial<InventoryItem>) => Promise<void>;
  deleteInventoryItem: (id: string) => Promise<void>;
  adjustStock: (id: string, delta: number) => Promise<void>;
  deductIngredients: (orderItems: OrderItem[]) => void;

  // Employee actions
  addEmployee: (emp: Omit<Employee, "id">) => Promise<void>;
  updateEmployee: (id: string, data: Partial<Employee>) => Promise<void>;
  deleteEmployee: (id: string) => Promise<void>;

  // Customer actions
  addCustomer: (c: Omit<Customer, "id" | "visits" | "totalSpent" | "lastVisit" | "loyalty">) => Promise<void>;
  updateCustomer: (id: string, data: Partial<Customer>) => Promise<void>;
  deleteCustomer: (id: string) => Promise<void>;
  recordCustomerVisit: (customerId: string, spentAmount: number) => void;

  // Settings
  updateSettings: (data: Partial<Settings>) => Promise<void>;

  // Reset (for dev/demo)
  resetToSeedData: () => void;
};

const defaultSettings: Settings = {
  restaurantName: "Spice Garden",
  address: "12, MG Road, Bengaluru - 560001",
  phone: "+91 98765 43210",
  gstin: "29AADCS1234A1Z5",
  taxRate: 5,
  serviceCharge: 0,
  currency: "INR",
};

export const useStore = create<Store>()(
  persist(
    (set, get) => ({
      // ── Initial state ────────────────────────────────────────────────
      restaurantId: null,
      impersonatingId: null,
      activeUser: null,
      activeEmployee: null,
      lockScreen: false,
      subscription: {
        status: "trial",
        plan: "trial",
        trialEndsAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
      },
      menuItems: seedMenuItems as MenuItem[],
      menuCategories: seedMenuCategories as MenuCategory[],
      tables: seedTables as Table[],
      // Initialize added fields
      restaurants: [],
      activeTenant: null,
      // Action implementations
      setActiveTenant: (tenantId: string) => {
        set({ activeTenant: tenantId });
      },
      updatePlatformSettings: async (payload) => {
        const state = get();
        if (supabase && state.restaurantId) {
          // Assuming a platform_settings table with a single row per platform
          await supabase.from('platform_settings').upsert({
            id: 1,
            ...payload,
          });
        } else {
          // Fallback: direct fetch to API endpoint
          await fetch('/api/platform/settings', {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
          });
        }
        // Update local settings if applicable
        // (e.g., defaultTrialLength, smtp configs could be stored elsewhere)
      },
      orders: normalizeOrders(),
      inventory: seedInventory as InventoryItem[],
      employees: seedEmployees.map(e => ({ ...e, pin: null })) as Employee[],
      customers: seedCustomers as Customer[],
      settings: defaultSettings,

      // ── Clear Auth State ─────────────────────────────────────────────
      clearSessionState: () => {
        set({
          restaurantId: null,
          impersonatingId: null,
          activeUser: null,
          activeEmployee: null,
          lockScreen: false,
          subscription: {
            status: "trial",
            plan: "trial",
            trialEndsAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
          },
          menuItems: seedMenuItems as MenuItem[],
          menuCategories: seedMenuCategories as MenuCategory[],
          tables: seedTables as Table[],
          orders: normalizeOrders(),
          inventory: seedInventory as InventoryItem[],
          employees: seedEmployees.map(e => ({ ...e, pin: null })) as Employee[],
          customers: seedCustomers as Customer[],
          settings: defaultSettings,
        });
      },

      // ── PIN Screen Authorization ────────────────────────────────────
      unlockWithPin: (pin) => {
        const emp = get().employees.find((e) => e.pin === pin && e.status === "active");
        if (emp) {
          set({ activeEmployee: emp, lockScreen: false });
          return true;
        }
        return false;
      },

      lockSession: () => {
        set({ activeEmployee: null, lockScreen: true });
      },

      updateSubscriptionStatus: async (status, plan = "pro") => {
        const resId = get().restaurantId;
        set((s) => ({
          subscription: s.subscription ? { ...s.subscription, status, plan } : null,
        }));
        
        if (supabase && resId) {
          await supabase
            .from("restaurants")
            .update({
              subscription_status: status,
              subscription_plan: plan,
            })
            .eq("id", resId);
        }
      },

      impersonateTenant: async (tenantId) => {
        if (!supabase) return;
        const currentResId = get().restaurantId;
        const currentImpersonatingId = get().impersonatingId;
        
        // Save current restaurantId if we aren't already in an impersonating session
        const originalAdminId = currentImpersonatingId || currentResId;
        set({ impersonatingId: originalAdminId, restaurantId: tenantId });
        
        // Fetch target restaurant record to load subscription status
        const { data: restaurant } = await supabase
          .from("restaurants")
          .select("*")
          .eq("id", tenantId)
          .single();
          
        if (restaurant) {
          set({
            subscription: {
              status: restaurant.subscription_status || "trial",
              plan: restaurant.subscription_plan || "trial",
              trialEndsAt: restaurant.trial_ends_at || new Date().toISOString(),
            }
          });
        }
        
        // Load target tenant settings and data
        const { data: settingsData } = await supabase.from("settings").select("*").eq("restaurant_id", tenantId).single();
        if (settingsData) {
          set({
            settings: {
              restaurantName: settingsData.restaurant_name,
              address: settingsData.address,
              phone: settingsData.phone,
              gstin: settingsData.gstin,
              taxRate: Number(settingsData.tax_rate),
              serviceCharge: Number(settingsData.service_charge),
              currency: settingsData.currency,
            }
          });
        }
        
        const { data: catData } = await supabase.from("menu_categories").select("*").eq("restaurant_id", tenantId);
        if (catData) {
          set({ menuCategories: catData.map(c => ({ id: c.id, name: c.name, count: c.count })) });
        }
        
        const { data: menuData } = await supabase.from("menu_items").select("*").eq("restaurant_id", tenantId);
        if (menuData) {
          set({ menuItems: menuData.map(m => ({ id: m.id, name: m.name, category: m.category, price: Number(m.price), cost: Number(m.cost), available: m.available, veg: m.veg, image: m.image })) });
        }
        
        const { data: tablesData } = await supabase.from("tables").select("*").eq("restaurant_id", tenantId);
        if (tablesData) {
          set({ tables: tablesData.map(t => ({ id: t.id, name: t.name, capacity: Number(t.capacity), status: t.status, waiter: t.waiter, orderId: t.order_id })) });
        }
        
        const { data: custData } = await supabase.from("customers").select("*").eq("restaurant_id", tenantId);
        if (custData) {
          set({ customers: custData.map(c => ({ id: c.id, name: c.name, phone: c.phone, email: c.email || "", visits: Number(c.visits), totalSpent: Number(c.total_spent), lastVisit: c.last_visit, loyalty: c.loyalty })) });
        }
        
        const { data: ordersData } = await supabase.from("orders").select("*, order_items(*)").eq("restaurant_id", tenantId).order("created_at", { ascending: false });
        if (ordersData) {
          set({ orders: ordersData.map(o => ({ id: o.id, tableId: o.table_id, type: o.type, status: o.status, items: o.order_items.map((oi: any) => ({ itemId: oi.item_id, name: oi.name, qty: Number(oi.qty), price: Number(oi.price) })), subtotal: Number(o.subtotal), gst: Number(o.gst), discount: Number(o.discount), total: Number(o.total), createdAt: o.created_at, waiter: o.waiter, source: o.source, customer: o.customer, customerId: o.customer_id })) });
        }
        
        const { data: invData } = await supabase.from("inventory").select("*").eq("restaurant_id", tenantId);
        if (invData) {
          set({ inventory: invData.map(i => ({ id: i.id, name: i.name, unit: i.unit, stock: Number(i.stock), minStock: Number(i.min_stock), cost: Number(i.cost), category: i.category, lastUpdated: i.last_updated })) });
        }
        
        const { data: empData } = await supabase.from("employees").select("*").eq("restaurant_id", tenantId);
        if (empData) {
          set({ employees: empData.map(e => ({ id: e.id, name: e.name, role: e.role, phone: e.phone || "", status: e.status, salary: Number(e.salary), shift: e.shift, attendance: Number(e.attendance), joinDate: e.join_date, pin: e.pin || null })) });
          const manager = get().employees.find(e => e.role === "Manager") || get().employees[0];
          set({ activeEmployee: manager, lockScreen: false });
        }
      },

      stopImpersonating: async () => {
        const adminId = get().impersonatingId;
        if (adminId) {
          set({ impersonatingId: null });
          await get().impersonateTenant(adminId);
          set({ activeEmployee: null, lockScreen: false });
        }
      },

      // ── Database Initialization ───────────────────────────────────────
      initializeStore: async () => {
        if (!supabase) return;

        try {
          // 1. Get authenticated user session
          const { data: { user } } = await supabase.auth.getUser();
          if (!user) {
            get().clearSessionState();
            return;
          }

          set({ activeUser: user });

          // 2. Fetch or create the user's restaurant tenant
          let { data: restaurant } = await supabase
            .from("restaurants")
            .select("*")
            .eq("owner_id", user.id)
            .single();

          if (!restaurant) {
            // Auto create tenant if not present
            const defaultName = user.email ? user.email.split("@")[0] + "'s Kitchen" : "Spice Garden";
            const { data: newRes, error: createError } = await supabase
              .from("restaurants")
              .insert({
                name: defaultName,
                owner_id: user.id,
                city: "Local",
                type: "dine-in",
                outlets: "1",
              })
              .select("*")
              .single();

            if (createError) throw createError;
            restaurant = newRes;
          }

          const resId = restaurant.id;
          set({
            restaurantId: resId,
            subscription: {
              status: restaurant.subscription_status || "trial",
              plan: restaurant.subscription_plan || "trial",
              trialEndsAt: restaurant.trial_ends_at || new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
            }
          });

          // 3. Load settings or seed onboarding templates
          let { data: settingsData } = await supabase
            .from("settings")
            .select("*")
            .eq("restaurant_id", resId)
            .single();

          if (!settingsData) {
            console.log("🆕 Brand new SaaS restaurant tenant. Auto-seeding settings and owner...");
            await seedNewRestaurantData(resId, restaurant.name, user.user_metadata?.name || "Owner");

            const { data: reFetchedSettings } = await supabase
              .from("settings")
              .select("*")
              .eq("restaurant_id", resId)
              .single();
            settingsData = reFetchedSettings;
          }

          if (settingsData) {
            set({
              settings: {
                restaurantName: settingsData.restaurant_name,
                address: settingsData.address,
                phone: settingsData.phone,
                gstin: settingsData.gstin,
                taxRate: Number(settingsData.tax_rate),
                serviceCharge: Number(settingsData.service_charge),
                currency: settingsData.currency,
              },
            });
          }

          // 4. Categories
          const { data: catData } = await supabase
            .from("menu_categories")
            .select("*")
            .eq("restaurant_id", resId);
          if (catData) {
            set({ menuCategories: catData.map((c) => ({ id: c.id, name: c.name, count: c.count })) });
          }

          // 5. Menu Items
          const { data: menuData } = await supabase
            .from("menu_items")
            .select("*")
            .eq("restaurant_id", resId);
          if (menuData) {
            set({
              menuItems: menuData.map((m) => ({
                id: m.id,
                name: m.name,
                category: m.category,
                price: Number(m.price),
                cost: Number(m.cost),
                available: m.available,
                veg: m.veg,
                image: m.image,
              })),
            });
          }

          // 6. Tables
          const { data: tablesData } = await supabase
            .from("tables")
            .select("*")
            .eq("restaurant_id", resId);
          if (tablesData) {
            set({
              tables: tablesData.map((t) => ({
                id: t.id,
                name: t.name,
                capacity: Number(t.capacity),
                status: t.status,
                waiter: t.waiter,
                orderId: t.order_id,
              })),
            });
          }

          // 7. Customers
          const { data: custData } = await supabase
            .from("customers")
            .select("*")
            .eq("restaurant_id", resId);
          if (custData) {
            set({
              customers: custData.map((c) => ({
                id: c.id,
                name: c.name,
                phone: c.phone,
                email: c.email || "",
                visits: Number(c.visits),
                totalSpent: Number(c.total_spent),
                lastVisit: c.last_visit,
                loyalty: c.loyalty,
              })),
            });
          }

          // 8. Orders & Order Items
          const { data: ordersData } = await supabase
            .from("orders")
            .select("*, order_items(*)")
            .eq("restaurant_id", resId)
            .order("created_at", { ascending: false });
          if (ordersData) {
            set({
              orders: ordersData.map((o) => ({
                id: o.id,
                tableId: o.table_id,
                type: o.type,
                status: o.status,
                items: o.order_items.map((oi: any) => ({
                  itemId: oi.item_id,
                  name: oi.name,
                  qty: Number(oi.qty),
                  price: Number(oi.price),
                })),
                subtotal: Number(o.subtotal),
                gst: Number(o.gst),
                discount: Number(o.discount),
                total: Number(o.total),
                createdAt: o.created_at,
                waiter: o.waiter,
                source: o.source,
                customer: o.customer,
                customerId: o.customer_id,
              })),
            });
          }

          // 9. Inventory
          const { data: invData } = await supabase
            .from("inventory")
            .select("*")
            .eq("restaurant_id", resId);
          if (invData) {
            set({
              inventory: invData.map((i) => ({
                id: i.id,
                name: i.name,
                unit: i.unit,
                stock: Number(i.stock),
                minStock: Number(i.min_stock),
                cost: Number(i.cost),
                category: i.category,
                lastUpdated: i.last_updated,
              })),
            });
          }

          // 10. Employees with PIN configurations
          const { data: empData } = await supabase
            .from("employees")
            .select("*")
            .eq("restaurant_id", resId);
          if (empData) {
            set({
              employees: empData.map((e) => ({
                id: e.id,
                name: e.name,
                role: e.role,
                phone: e.phone || "",
                status: e.status,
                salary: Number(e.salary),
                shift: e.shift,
                attendance: Number(e.attendance),
                joinDate: e.join_date,
                pin: e.pin || null,
              })),
            });

            // Set default employee as Owner/Manager if not locked initially
            if (!get().activeEmployee && get().employees.length > 0) {
              const manager = get().employees.find(e => e.role === "Manager") || get().employees[0];
              set({ activeEmployee: manager });
            }
          }
        } catch (error) {
          console.error("Failed to load multi-tenant Supabase state:", error);
        }
      },

      // ── Menu ─────────────────────────────────────────────────────────
      addMenuItem: async (item) => {
        const newItem: MenuItem = { ...item, id: String(Date.now()) };
        set((s) => ({ menuItems: [...s.menuItems, newItem] }));

        if (supabase && get().restaurantId) {
          await supabase.from("menu_items").insert({
            id: newItem.id,
            name: newItem.name,
            category: newItem.category,
            price: newItem.price,
            cost: newItem.cost,
            available: newItem.available,
            veg: newItem.veg,
            image: newItem.image,
            restaurant_id: get().restaurantId,
          });
        }
      },

      updateMenuItem: async (id, data) => {
        set((s) => ({
          menuItems: s.menuItems.map((i) => (i.id === id ? { ...i, ...data } : i)),
        }));

        if (supabase && get().restaurantId) {
          await supabase
            .from("menu_items")
            .update({
              name: data.name,
              category: data.category,
              price: data.price,
              cost: data.cost,
              available: data.available,
              veg: data.veg,
              image: data.image,
            })
            .eq("id", id)
            .eq("restaurant_id", get().restaurantId);
        }
      },

      deleteMenuItem: async (id) => {
        set((s) => ({ menuItems: s.menuItems.filter((i) => i.id !== id) }));

        if (supabase && get().restaurantId) {
          await supabase.from("menu_items").delete().eq("id", id).eq("restaurant_id", get().restaurantId);
        }
      },

      toggleMenuItemAvailability: async (id) => {
        let newAvailable = true;
        set((s) => {
          const updated = s.menuItems.map((i) => {
            if (i.id === id) {
              newAvailable = !i.available;
              return { ...i, available: newAvailable };
            }
            return i;
          });
          return { menuItems: updated };
        });

        if (supabase && get().restaurantId) {
          await supabase
            .from("menu_items")
            .update({ available: newAvailable })
            .eq("id", id)
            .eq("restaurant_id", get().restaurantId);
        }
      },

      addMenuCategory: async (name) => {
        const newCat: MenuCategory = { id: String(Date.now()), name, count: 0 };
        set((s) => ({ menuCategories: [...s.menuCategories, newCat] }));

        if (supabase && get().restaurantId) {
          await supabase.from("menu_categories").insert({
            id: newCat.id,
            name: newCat.name,
            count: newCat.count,
            restaurant_id: get().restaurantId,
          });
        }
      },

      deleteMenuCategory: async (id) => {
        set((s) => ({ menuCategories: s.menuCategories.filter((c) => c.id !== id) }));

        if (supabase && get().restaurantId) {
          await supabase.from("menu_categories").delete().eq("id", id).eq("restaurant_id", get().restaurantId);
        }
      },

      // ── Orders ───────────────────────────────────────────────────────
      placeOrder: (params) => {
        const newOrder: Order = {
          id: nextOrderId(),
          ...params,
          createdAt: new Date().toISOString(),
        };
        set((s) => ({ orders: [newOrder, ...s.orders] }));

        if (params.type === "dine-in" && params.tableId) {
          get().setTableStatus(params.tableId, "occupied", newOrder.id, params.waiter);
        }

        if (params.status === "billed") {
          get().deductIngredients(params.items);
          if (params.customerId) {
            get().recordCustomerVisit(params.customerId, params.total);
          }
        }

        if (supabase && get().restaurantId) {
          (async () => {
            try {
              await supabase.from("orders").insert({
                id: newOrder.id,
                table_id: newOrder.tableId,
                type: newOrder.type,
                status: newOrder.status,
                subtotal: newOrder.subtotal,
                gst: newOrder.gst,
                discount: newOrder.discount,
                total: newOrder.total,
                waiter: newOrder.waiter,
                source: newOrder.source,
                customer: newOrder.customer,
                customer_id: newOrder.customerId,
                created_at: newOrder.createdAt,
                restaurant_id: get().restaurantId,
              });

              const orderItemsInsert = newOrder.items.map((item) => ({
                order_id: newOrder.id,
                item_id: item.itemId,
                name: item.name,
                qty: item.qty,
                price: item.price,
              }));
              await supabase.from("order_items").insert(orderItemsInsert);
            } catch (err) {
              console.error("Supabase placeOrder failure:", err);
            }
          })();
        }

        return newOrder;
      },

      updateOrderStatus: async (orderId, status) => {
        const order = get().orders.find((o) => o.id === orderId);
        if (!order) return;

        set((s) => ({
          orders: s.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
        }));

        if (status === "billed") {
          if (order.tableId) {
            await get().setTableStatus(order.tableId, "available", null, null);
          }
          get().deductIngredients(order.items);
          if (order.customerId) {
            get().recordCustomerVisit(order.customerId, order.total);
          }
        }

        if (supabase && get().restaurantId) {
          await supabase
            .from("orders")
            .update({ status })
            .eq("id", orderId)
            .eq("restaurant_id", get().restaurantId);
        }
      },

      cancelOrder: async (orderId) => {
        const order = get().orders.find((o) => o.id === orderId);
        if (!order) return;
        set((s) => ({
          orders: s.orders.map((o) => (o.id === orderId ? { ...o, status: "cancelled" } : o)),
        }));
        if (order.tableId) {
          await get().setTableStatus(order.tableId, "available", null, null);
        }

        if (supabase && get().restaurantId) {
          await supabase
            .from("orders")
            .update({ status: "cancelled" })
            .eq("id", orderId)
            .eq("restaurant_id", get().restaurantId);
        }
      },

      // ── Tables ────────────────────────────────────────────────────────
      setTableStatus: async (tableId, status, orderId = null, waiter = null) => {
        set((s) => ({
          tables: s.tables.map((t) => (t.id === tableId ? { ...t, status, orderId, waiter } : t)),
        }));

        if (supabase && get().restaurantId) {
          await supabase
            .from("tables")
            .update({ status, order_id: orderId, waiter })
            .eq("id", tableId)
            .eq("restaurant_id", get().restaurantId);
        }
      },

      // ── Inventory ─────────────────────────────────────────────────────
      addInventoryItem: async (item) => {
        const newItem: InventoryItem = {
          ...item,
          id: String(Date.now()),
          lastUpdated: new Date().toISOString().split("T")[0],
        };
        set((s) => ({ inventory: [...s.inventory, newItem] }));

        if (supabase && get().restaurantId) {
          await supabase.from("inventory").insert({
            id: newItem.id,
            name: newItem.name,
            unit: newItem.unit,
            stock: newItem.stock,
            min_stock: newItem.minStock,
            cost: newItem.cost,
            category: newItem.category,
            last_updated: newItem.lastUpdated,
            restaurant_id: get().restaurantId,
          });
        }
      },

      updateInventoryItem: async (id, data) => {
        const lastUpdated = new Date().toISOString().split("T")[0];
        set((s) => ({
          inventory: s.inventory.map((i) => (i.id === id ? { ...i, ...data, lastUpdated } : i)),
        }));

        if (supabase && get().restaurantId) {
          await supabase
            .from("inventory")
            .update({
              name: data.name,
              unit: data.unit,
              stock: data.stock,
              min_stock: data.minStock,
              cost: data.cost,
              category: data.category,
              last_updated: lastUpdated,
            })
            .eq("id", id)
            .eq("restaurant_id", get().restaurantId);
        }
      },

      deleteInventoryItem: async (id) => {
        set((s) => ({ inventory: s.inventory.filter((i) => i.id !== id) }));

        if (supabase && get().restaurantId) {
          await supabase.from("inventory").delete().eq("id", id).eq("restaurant_id", get().restaurantId);
        }
      },

      adjustStock: async (id, delta) => {
        let finalStock = 0;
        const lastUpdated = new Date().toISOString().split("T")[0];
        set((s) => {
          const updated = s.inventory.map((i) => {
            if (i.id === id) {
              finalStock = Math.max(0, parseFloat((i.stock + delta).toFixed(3)));
              return { ...i, stock: finalStock, lastUpdated };
            }
            return i;
          });
          return { inventory: updated };
        });

        if (supabase && get().restaurantId) {
          await supabase
            .from("inventory")
            .update({ stock: finalStock, last_updated: lastUpdated })
            .eq("id", id)
            .eq("restaurant_id", get().restaurantId);
        }
      },

      deductIngredients: (orderItems) => {
        const { inventory } = get();
        const updates: Record<string, number> = {};

        for (const oi of orderItems) {
          const recipe = RECIPES[oi.name];
          if (!recipe) continue;
          for (const ing of recipe) {
            const invItem = inventory.find((i) => i.name === ing.name);
            if (!invItem) continue;
            updates[invItem.id] =
              (updates[invItem.id] ?? invItem.stock) - parseFloat((ing.qty * oi.qty).toFixed(3));
          }
        }

        if (Object.keys(updates).length === 0) return;

        const lastUpdated = new Date().toISOString().split("T")[0];
        set((s) => ({
          inventory: s.inventory.map((i) =>
            updates[i.id] !== undefined
              ? {
                  ...i,
                  stock: Math.max(0, parseFloat(updates[i.id].toFixed(3))),
                  lastUpdated,
                }
              : i
          ),
        }));

        if (supabase && get().restaurantId) {
          (async () => {
            try {
              for (const [id, stockVal] of Object.entries(updates)) {
                const finalVal = Math.max(0, parseFloat(stockVal.toFixed(3)));
                await supabase
                  .from("inventory")
                  .update({ stock: finalVal, last_updated: lastUpdated })
                  .eq("id", id)
                  .eq("restaurant_id", get().restaurantId);
              }
            } catch (err) {
              console.error("Supabase deductIngredients failure:", err);
            }
          })();
        }
      },

      // ── Employees ─────────────────────────────────────────────────────
      addEmployee: async (emp) => {
        const newEmp: Employee = { ...emp, id: String(Date.now()), pin: emp.pin || "1234" };
        set((s) => ({ employees: [...s.employees, newEmp] }));

        if (supabase && get().restaurantId) {
          await supabase.from("employees").insert({
            id: newEmp.id,
            name: newEmp.name,
            role: newEmp.role,
            phone: newEmp.phone,
            status: newEmp.status,
            salary: newEmp.salary,
            shift: newEmp.shift,
            attendance: newEmp.attendance,
            join_date: newEmp.joinDate,
            restaurant_id: get().restaurantId,
            pin: newEmp.pin,
          });
        }
      },

      updateEmployee: async (id, data) => {
        set((s) => ({
          employees: s.employees.map((e) => (e.id === id ? { ...e, ...data } : e)),
        }));

        if (supabase && get().restaurantId) {
          await supabase
            .from("employees")
            .update({
              name: data.name,
              role: data.role,
              phone: data.phone,
              status: data.status,
              salary: data.salary,
              shift: data.shift,
              attendance: data.attendance,
              join_date: data.joinDate,
              pin: data.pin,
            })
            .eq("id", id)
            .eq("restaurant_id", get().restaurantId);
        }
      },

      deleteEmployee: async (id) => {
        set((s) => ({ employees: s.employees.filter((e) => e.id !== id) }));

        if (supabase && get().restaurantId) {
          await supabase.from("employees").delete().eq("id", id).eq("restaurant_id", get().restaurantId);
        }
      },

      // ── Customers ─────────────────────────────────────────────────────
      addCustomer: async (c) => {
        const newCust: Customer = {
          ...c,
          id: String(Date.now()),
          visits: 0,
          totalSpent: 0,
          lastVisit: new Date().toISOString().split("T")[0],
          loyalty: "Bronze" as const,
        };
        set((s) => ({ customers: [...s.customers, newCust] }));

        if (supabase && get().restaurantId) {
          await supabase.from("customers").insert({
            id: newCust.id,
            name: newCust.name,
            phone: newCust.phone,
            email: newCust.email,
            visits: newCust.visits,
            total_spent: newCust.totalSpent,
            last_visit: newCust.lastVisit,
            loyalty: newCust.loyalty,
            restaurant_id: get().restaurantId,
          });
        }
      },

      updateCustomer: async (id, data) => {
        set((s) => ({
          customers: s.customers.map((c) => (c.id === id ? { ...c, ...data } : c)),
        }));

        if (supabase && get().restaurantId) {
          await supabase
            .from("customers")
            .update({
              name: data.name,
              phone: data.phone,
              email: data.email,
            })
            .eq("id", id)
            .eq("restaurant_id", get().restaurantId);
        }
      },

      deleteCustomer: async (id) => {
        set((s) => ({ customers: s.customers.filter((c) => c.id !== id) }));

        if (supabase && get().restaurantId) {
          await supabase.from("customers").delete().eq("id", id).eq("restaurant_id", get().restaurantId);
        }
      },

      recordCustomerVisit: (customerId, spentAmount) => {
        let finalSpent = 0;
        let finalVisits = 0;
        let finalLoyalty: LoyaltyTier = "Bronze";
        const todayDate = new Date().toISOString().split("T")[0];

        set((s) => {
          const updated = s.customers.map((c) => {
            if (c.id !== customerId) return c;
            finalSpent = c.totalSpent + spentAmount;
            finalVisits = c.visits + 1;
            finalLoyalty = calcLoyalty(finalSpent);
            return {
              ...c,
              visits: finalVisits,
              totalSpent: finalSpent,
              lastVisit: todayDate,
              loyalty: finalLoyalty,
            };
          });
          return { customers: updated };
        });

        if (supabase && get().restaurantId) {
          (async () => {
            try {
              await supabase
                .from("customers")
                .update({
                  visits: finalVisits,
                  total_spent: finalSpent,
                  last_visit: todayDate,
                  loyalty: finalLoyalty,
                })
                .eq("id", customerId)
                .eq("restaurant_id", get().restaurantId);
            } catch (err) {
              console.error("Supabase recordCustomerVisit failure:", err);
            }
          })();
        }
      },

      // ── Settings ──────────────────────────────────────────────────────
      updateSettings: async (data) => {
        set((s) => ({ settings: { ...s.settings, ...data } }));

        if (supabase && get().restaurantId) {
          await supabase
            .from("settings")
            .update({
              restaurant_name: data.restaurantName,
              address: data.address,
              phone: data.phone,
              gstin: data.gstin,
              tax_rate: data.taxRate,
              service_charge: data.serviceCharge,
              currency: data.currency,
            })
            .eq("restaurant_id", get().restaurantId);
        }
      },
        // ── Admin Actions ──────────────────────────────────────────────────────
        updateTenantInfo: async (tenantId: string, data: Record<string, unknown>) => {
          // Optimistic UI update – we could refresh tenants list elsewhere
          if (supabase) {
            await supabase.from('restaurants').update(data).eq('id', tenantId);
          }
        },
        setTrialLength: async (days: number) => {
          if (supabase) {
            await supabase.from('platform_settings').upsert({ key: 'default_trial_days', value: days });
          }
        },
        updateBillingPlan: async (tenantId: string, plan: string) => {
          const status = plan === 'trial' ? 'trial' : 'active';
          if (supabase) {
            await supabase.from('restaurants').update({ subscription_plan: plan, subscription_status: status }).eq('id', tenantId);
          }
        },
        changePassword: async (userId: string, currentPwd: string, newPwd: string) => {
          if (supabase) {
            // Supabase does not expose password verification via client SDK;
            // In production use a server‑side RPC. Here we simply call updateUser.
            const { error } = await supabase.auth.updateUser({ password: newPwd });
            if (error) throw error;
          }
        },
        enable2FA: async (userId: string, enabled: boolean) => {
          if (supabase) {
            await supabase.from('user_security').upsert({ user_id: userId, two_fa_enabled: enabled });
          }
        },

      // ── Reset ─────────────────────────────────────────────────────────
      resetToSeedData: () => {
        const isDev = process.env.NODE_ENV !== 'production';
        set({
          restaurantId: null,
          activeUser: null,
          activeEmployee: null,
          lockScreen: false,
          subscription: {
            status: "trial",
            plan: "trial",
            trialEndsAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
          },
          menuItems: isDev ? (seedMenuItems as MenuItem[]) : [],
          menuCategories: isDev ? (seedMenuCategories as MenuCategory[]) : [],
          tables: isDev ? (seedTables as Table[]) : [],
          orders: isDev ? normalizeOrders() : [],
          inventory: isDev ? (seedInventory as InventoryItem[]) : [],
          employees: isDev ? seedEmployees.map(e => ({ ...e, pin: null })) as Employee[] : [],
          customers: isDev ? (seedCustomers as Customer[]) : [],
          settings: defaultSettings,
        });
      },
    }),
    {
      name: "restropos-store",
      storage: createJSONStorage(() => (typeof window !== "undefined" ? localStorage : ({} as Storage))),
    }
  )
);
