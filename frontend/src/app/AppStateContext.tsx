import React, { createContext, useContext, useMemo, useState } from 'react';
import {
  SEED_ADDRESSES,
  SEED_AUDIT_LOGS,
  SEED_COMPLAINTS,
  SEED_ORDERS,
  SEED_PAYMENTS,
  SEED_PLANS,
  SEED_PRESCRIPTIONS,
  SEED_PRODUCTS,
  SEED_SHOPS,
  SEED_USERS,
} from '../services/mockData';
import {
  Address,
  AuditLog,
  CartItem,
  Complaint,
  Order,
  OrderItem,
  OrderStatus,
  PaymentRecord,
  Plan,
  Prescription,
  Product,
  ProductStatus,
  Shop,
  User,
  UserRole,
  VerificationStatus,
} from '../types/domain';

interface AppStateContextValue {
  currentUser: User;
  switchRole: (role: UserRole) => void;
  plans: Plan[];
  shops: Shop[];
  products: Product[];
  publicProducts: Product[];
  wishlistIds: string[];
  toggleWishlist: (productId: string) => void;
  cart: CartItem[];
  addToCart: (productId: string, variantId: string, shopId: string, qty?: number) => void;
  updateCartQty: (cartItemId: string, delta: number) => void;
  removeFromCart: (cartItemId: string) => void;
  clearCart: () => void;
  addresses: Address[];
  addAddress: (addr: Omit<Address, 'id'>) => void;
  prescriptions: Prescription[];
  addPrescription: (rx: Omit<Prescription, 'id' | 'updatedAt'>) => void;
  orders: Order[];
  placeOrdersFromCart: (address: Address, paymentMethod: Order['paymentMethod']) => Order[];
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  // Seller actions
  currentShop: Shop;
  upsertSellerProduct: (product: Product) => { ok: boolean; error?: string };
  toggleProductStatus: (productId: string, nextStatus: ProductStatus) => { ok: boolean; error?: string };
  toggleShopFeaturedAddon: (shopId: string) => void;
  // Admin actions
  verifyShop: (shopId: string, status: VerificationStatus) => void;
  moderateProduct: (productId: string, status: ProductStatus) => void;
  resolveComplaint: (complaintId: string) => void;
  payments: PaymentRecord[];
  complaints: Complaint[];
  auditLogs: AuditLog[];
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<UserRole>('customer');
  const [plans] = useState<Plan[]>(SEED_PLANS);
  const [shops, setShops] = useState<Shop[]>(SEED_SHOPS);
  const [products, setProducts] = useState<Product[]>(SEED_PRODUCTS);
  const [wishlistIds, setWishlistIds] = useState<string[]>(['prod-1', 'prod-4']);
  const [cart, setCart] = useState<CartItem[]>([
    { id: 'ci-1', productId: 'prod-1', variantId: 'var-1a', shopId: 'shop-1', quantity: 1 },
    { id: 'ci-2', productId: 'prod-2', variantId: 'var-2a', shopId: 'shop-2', quantity: 1 },
  ]);
  const [addresses, setAddresses] = useState<Address[]>(SEED_ADDRESSES);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>(SEED_PRESCRIPTIONS);
  const [orders, setOrders] = useState<Order[]>(SEED_ORDERS);
  const [payments, setPayments] = useState<PaymentRecord[]>(SEED_PAYMENTS);
  const [complaints, setComplaints] = useState<Complaint[]>(SEED_COMPLAINTS);
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(SEED_AUDIT_LOGS);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const currentUser = SEED_USERS[role];

  const currentShop = useMemo(
    () => shops.find((s) => s.ownerId === SEED_USERS.shop_owner.id) ?? shops[0],
    [shops]
  );

  // Blueprint rule: A shop is only publicly enabled when verified AND subscription active
  const publicProducts = useMemo(() => {
    const activeVerifiedShopIds = new Set(
      shops
        .filter((s) => s.verificationStatus === 'verified' && s.subscriptionStatus === 'active')
        .map((s) => s.id)
    );
    return products.filter((p) => p.status === 'published' && activeVerifiedShopIds.has(p.shopId));
  }, [products, shops]);

  const switchRole = (nextRole: UserRole) => {
    setRole(nextRole);
    showToast(`Switched preview persona to ${nextRole.replace('_', ' ')}`);
  };

  const toggleWishlist = (productId: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      showToast(exists ? 'Removed from saved items' : 'Saved to your wishlist');
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const addToCart = (productId: string, variantId: string, shopId: string, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId && item.variantId === variantId);
      if (existing) {
        return prev.map((item) =>
          item.id === existing.id ? { ...item, quantity: item.quantity + qty } : item
        );
      }
      return [...prev, { id: `ci-${Date.now()}`, productId, variantId, shopId, quantity: qty }];
    });
    showToast('Added eyewear to your cart');
  };

  const updateCartQty = (cartItemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === cartItemId ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== cartItemId));
    showToast('Removed item from cart');
  };

  const clearCart = () => setCart([]);

  const addAddress = (addr: Omit<Address, 'id'>) => {
    const newAddr: Address = { ...addr, id: `addr-${Date.now()}` };
    setAddresses((prev) =>
      addr.isDefault ? [...prev.map((a) => ({ ...a, isDefault: false })), newAddr] : [...prev, newAddr]
    );
    showToast('Delivery address saved');
  };

  const addPrescription = (rx: Omit<Prescription, 'id' | 'updatedAt'>) => {
    const next: Prescription = {
      ...rx,
      id: `rx-${Date.now()}`,
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    setPrescriptions((prev) => [next, ...prev]);
    showToast('Prescription saved securely');
  };

  // Multi-shop checkout: splits cart into seller-level fulfilment orders with immutable price snapshots
  const placeOrdersFromCart = (address: Address, paymentMethod: Order['paymentMethod']): Order[] => {
    const groupedByShop = new Map<string, CartItem[]>();
    cart.forEach((ci) => {
      const list = groupedByShop.get(ci.shopId) ?? [];
      list.push(ci);
      groupedByShop.set(ci.shopId, list);
    });

    const createdOrders: Order[] = [];
    const now = new Date().toISOString().slice(0, 10);

    groupedByShop.forEach((items, shopId) => {
      const shop = shops.find((s) => s.id === shopId);
      const orderItems: OrderItem[] = [];
      let totalAmount = 0;

      items.forEach((ci, idx) => {
        const product = products.find((p) => p.id === ci.productId);
        const variant = product?.variants.find((v) => v.id === ci.variantId);
        if (!product || !variant) return;
        totalAmount += variant.price * ci.quantity;
        orderItems.push({
          id: `oi-${Date.now()}-${idx}`,
          productId: product.id,
          productName: product.name,
          brand: product.brand,
          variantId: variant.id,
          sku: variant.sku,
          colorName: variant.colorName,
          colorHex: variant.colorHex,
          frameSizeMm: variant.frameSizeMm,
          unitPriceSnapshot: variant.price,
          quantity: ci.quantity,
          frameStyleKey: product.frameStyleKey,
        });
      });

      const orderNumber = `LL-2026-${Math.floor(9000 + Math.random() * 999)}`;
      const newOrder: Order = {
        id: `ord-${Date.now()}-${shopId}`,
        orderNumber,
        customerId: SEED_USERS.customer.id,
        customerName: SEED_USERS.customer.name,
        shopId,
        shopName: shop?.name ?? 'Verified Optical Shop',
        status: 'confirmed',
        paymentStatus: 'paid',
        paymentMethod,
        totalAmount,
        shippingAddress: address,
        items: orderItems,
        createdAt: now,
        updatedAt: now,
      };
      createdOrders.push(newOrder);

      setPayments((prev) => [
        {
          id: `pay-${Date.now()}-${shopId}`,
          referenceId: `rzp_ord_${Math.floor(100000 + Math.random() * 899999)}`,
          type: 'order',
          entityName: `Order ${orderNumber}`,
          amount: totalAmount,
          provider: 'Razorpay',
          status: 'paid',
          webhookVerified: true,
          createdAt: now,
        },
        ...prev,
      ]);
    });

    // Deduct stock per ordered variant
    setProducts((prev) =>
      prev.map((prod) => ({
        ...prod,
        variants: prod.variants.map((v) => {
          const orderedQty = cart
            .filter((ci) => ci.variantId === v.id)
            .reduce((sum, ci) => sum + ci.quantity, 0);
          return orderedQty > 0 ? { ...v, stock: Math.max(0, v.stock - orderedQty) } : v;
        }),
      }))
    );

    setOrders((prev) => [...createdOrders, ...prev]);
    clearCart();
    showToast(`Confirmed ${createdOrders.length} seller order(s)`);
    return createdOrders;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    const now = new Date().toISOString().slice(0, 10);
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status, updatedAt: now } : o)));
    setAuditLogs((prev) => [
      {
        id: `aud-${Date.now()}`,
        actor: currentUser.name,
        actorRole: currentUser.role,
        action: `ORDER_${status.toUpperCase()}`,
        target: orderId,
        timestamp: 'Just now',
      },
      ...prev,
    ]);
    showToast(`Order marked as ${status}`);
  };

  const getActiveLimitForShop = (shopId: string): number => {
    const shop = shops.find((s) => s.id === shopId);
    const plan = plans.find((p) => p.id === shop?.planId) ?? plans[0];
    return plan.activeProductLimit;
  };

  const upsertSellerProduct = (product: Product): { ok: boolean; error?: string } => {
    const limit = getActiveLimitForShop(product.shopId);
    const existing = products.find((p) => p.id === product.id);
    const currentPublishedCount = products.filter(
      (p) => p.shopId === product.shopId && p.status === 'published' && p.id !== product.id
    ).length;

    if (product.status === 'published' && currentPublishedCount >= limit) {
      return {
        ok: false,
        error: `Active listing cap (${limit}) reached for your current plan. Archive an existing listing or save as draft.`,
      };
    }

    setProducts((prev) =>
      existing ? prev.map((p) => (p.id === product.id ? product : p)) : [product, ...prev]
    );
    showToast(existing ? 'Listing updated' : 'New eyewear listing created');
    return { ok: true };
  };

  const toggleProductStatus = (
    productId: string,
    nextStatus: ProductStatus
  ): { ok: boolean; error?: string } => {
    const target = products.find((p) => p.id === productId);
    if (!target) return { ok: false, error: 'Product not found' };

    if (nextStatus === 'published') {
      const limit = getActiveLimitForShop(target.shopId);
      const publishedCount = products.filter(
        (p) => p.shopId === target.shopId && p.status === 'published' && p.id !== productId
      ).length;
      if (publishedCount >= limit) {
        return { ok: false, error: `Active listing limit (${limit}) reached.` };
      }
    }

    setProducts((prev) => prev.map((p) => (p.id === productId ? { ...p, status: nextStatus } : p)));
    showToast(`Listing moved to ${nextStatus}`);
    return { ok: true };
  };

  const toggleShopFeaturedAddon = (shopId: string) => {
    setShops((prev) =>
      prev.map((s) => (s.id === shopId ? { ...s, hasFeaturedAddon: !s.hasFeaturedAddon } : s))
    );
    showToast('Updated Featured Visibility add-on');
  };

  const verifyShop = (shopId: string, status: VerificationStatus) => {
    setShops((prev) =>
      prev.map((s) =>
        s.id === shopId
          ? {
              ...s,
              verificationStatus: status,
              subscriptionStatus: status === 'verified' ? 'active' : s.subscriptionStatus,
              renewalDate: status === 'verified' && s.renewalDate === '—' ? '2027-01-07' : s.renewalDate,
            }
          : s
      )
    );
    setAuditLogs((prev) => [
      {
        id: `aud-${Date.now()}`,
        actor: SEED_USERS.admin.name,
        actorRole: 'admin',
        action: `SHOP_${status.toUpperCase()}`,
        target: shopId,
        timestamp: 'Just now',
      },
      ...prev,
    ]);
    showToast(`Shop verification updated to ${status}`);
  };

  const moderateProduct = (productId: string, status: ProductStatus) => {
    setProducts((prev) => prev.map((p) => (p.id === productId ? { ...p, status } : p)));
    setAuditLogs((prev) => [
      {
        id: `aud-${Date.now()}`,
        actor: SEED_USERS.admin.name,
        actorRole: 'admin',
        action: `MODERATE_PRODUCT_${status.toUpperCase()}`,
        target: productId,
        timestamp: 'Just now',
      },
      ...prev,
    ]);
    showToast(`Product moderation set to ${status}`);
  };

  const resolveComplaint = (complaintId: string) => {
    setComplaints((prev) =>
      prev.map((c) => (c.id === complaintId ? { ...c, status: 'resolved' } : c))
    );
    showToast('Complaint marked resolved');
  };

  return (
    <AppStateContext.Provider
      value={{
        currentUser,
        switchRole,
        plans,
        shops,
        products,
        publicProducts,
        wishlistIds,
        toggleWishlist,
        cart,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        addresses,
        addAddress,
        prescriptions,
        addPrescription,
        orders,
        placeOrdersFromCart,
        updateOrderStatus,
        currentShop,
        upsertSellerProduct,
        toggleProductStatus,
        toggleShopFeaturedAddon,
        verifyShop,
        moderateProduct,
        resolveComplaint,
        payments,
        complaints,
        auditLogs,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
};

export const useAppState = (): AppStateContextValue => {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used inside AppStateProvider');
  return ctx;
};
