import { create } from 'zustand';

const STORAGE_KEY = 'sdp_cart_items';

const loadCart = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const saveCart = (items) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {}
};

const useCartStore = create((set, get) => ({
  cartItems: loadCart(),
  isCartOpen: false,
  setIsCartOpen: (value) => set({ isCartOpen: !!value }),
  addToCart: (item, qty = 1) => {
    const clean = {
      id: String(item?.id || item?.uuid || item?.title || Date.now()),
      title: String(item?.title || item?.name || item?.authorName || 'Ítem'),
      price: Number(item?.price || 0),
      qty: Math.max(1, Number(qty) || 1),
      imageUrl: item?.imageUrl || item?.avatar_url || null,
      type: item?.type || 'product',
      authorName: item?.authorName || null,
      content: item?.content || null,
    };
    set((state) => {
      const existing = state.cartItems.find((entry) => entry.id === clean.id);
      const next = existing
        ? state.cartItems.map((entry) => entry.id === clean.id ? { ...entry, qty: entry.qty + clean.qty } : entry)
        : [...state.cartItems, clean];
      saveCart(next);
      return { cartItems: next };
    });
  },
  updateQuantity: (itemId, qty) => {
    set((state) => {
      const next = state.cartItems
        .map((entry) => entry.id === itemId ? { ...entry, qty: Math.max(1, Number(qty) || 1) } : entry)
        .filter(Boolean);
      saveCart(next);
      return { cartItems: next };
    });
  },
  removeFromCart: (itemId) => {
    set((state) => {
      const next = state.cartItems.filter((entry) => entry.id !== itemId);
      saveCart(next);
      return { cartItems: next };
    });
  },
  clearCart: () => {
    saveCart([]);
    set({ cartItems: [] });
  },
  get totalPrice() {
    return get().cartItems.reduce((sum, item) => sum + (Number(item.price) || 0) * (Number(item.qty) || 1), 0);
  },
}));

export const useCart = () => useCartStore();

