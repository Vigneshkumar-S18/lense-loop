export type UserRole = 'customer' | 'shop_owner' | 'admin';

export type VerificationStatus = 'pending' | 'verified' | 'rejected';

export type SubscriptionStatus = 'active' | 'grace_period' | 'expired' | 'pending_payment';

export type ProductStatus = 'published' | 'draft' | 'archived' | 'flagged';

export type FrameCategory = 'Eyeglasses' | 'Sunglasses' | 'Blue Light' | 'Contact Lens';

export type GenderAudience = 'Men' | 'Women' | 'Kids' | 'Unisex';

export type FrameShape = 'Wayfarer' | 'Round' | 'Rectangle' | 'Aviator' | 'Cat-Eye' | 'Rimless';

export type FrameMaterial = 'Acetate' | 'Titanium' | 'TR90' | 'Stainless Steel' | 'Polycarbonate';

export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export type PaymentStatus = 'paid' | 'pending' | 'failed' | 'refunded';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatarInitials: string;
  city: string;
  pincode: string;
}

export interface Plan {
  id: string;
  name: string;
  monthlyPrice: number;
  activeProductLimit: number;
  billingPeriod: 'monthly';
  featuredAddonPrice: number;
  status: 'active' | 'inactive';
  features: string[];
}

export interface Shop {
  id: string;
  ownerId: string;
  name: string;
  city: string;
  area: string;
  pincode: string;
  gstNumber: string;
  phone: string;
  rating: number;
  reviewCount: number;
  verificationStatus: VerificationStatus;
  subscriptionStatus: SubscriptionStatus;
  planId: string;
  hasFeaturedAddon: boolean;
  renewalDate: string;
  joinedAt: string;
  totalViews: number;
  totalEnquiries: number;
}

export interface ProductVariant {
  id: string;
  sku: string;
  colorName: string;
  colorHex: string;
  frameSizeMm: 48 | 50 | 52 | 54;
  bridgeMm: number;
  templeMm: number;
  price: number;
  mrp: number;
  stock: number;
}

export interface Product {
  id: string;
  shopId: string;
  name: string;
  brand: string;
  subtitle: string;
  category: FrameCategory;
  audience: GenderAudience;
  shape: FrameShape;
  material: FrameMaterial;
  lensCompatibility: string[];
  warrantyText: string;
  returnPolicyText: string;
  deliveryEstimate: string;
  rating: number;
  reviewCount: number;
  badge?: 'Bestseller' | 'New' | 'Value Pick';
  isSponsored: boolean;
  status: ProductStatus;
  frameStyleKey: 'wayfarer' | 'round' | 'aviator' | 'cateye' | 'rectangle' | 'rimless' | 'contact';
  variants: ProductVariant[];
  views: number;
  createdAt: string;
}

export interface Address {
  id: string;
  label: string;
  recipientName: string;
  phone: string;
  line1: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}

export interface CartItem {
  id: string;
  productId: string;
  variantId: string;
  shopId: string;
  quantity: number;
}

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  brand: string;
  variantId: string;
  sku: string;
  colorName: string;
  colorHex: string;
  frameSizeMm: number;
  unitPriceSnapshot: number;
  quantity: number;
  frameStyleKey: Product['frameStyleKey'];
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  shopId: string;
  shopName: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: 'UPI' | 'Card' | 'NetBanking';
  totalAmount: number;
  shippingAddress: Address;
  items: OrderItem[];
  createdAt: string;
  updatedAt: string;
}

export interface PaymentRecord {
  id: string;
  referenceId: string;
  type: 'subscription' | 'order';
  entityName: string;
  amount: number;
  provider: 'Razorpay' | 'Cashfree';
  status: PaymentStatus;
  webhookVerified: boolean;
  createdAt: string;
}

export interface Complaint {
  id: string;
  orderNumber: string;
  customerName: string;
  shopName: string;
  subject: string;
  status: 'open' | 'investigating' | 'resolved';
  createdAt: string;
}

export interface AuditLog {
  id: string;
  actor: string;
  actorRole: UserRole;
  action: string;
  target: string;
  timestamp: string;
}

export interface Prescription {
  id: string;
  label: string;
  rightSph: string;
  rightCyl: string;
  leftSph: string;
  leftCyl: string;
  pdMm: string;
  updatedAt: string;
}
