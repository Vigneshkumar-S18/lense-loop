import React, { useState } from 'react';
import { Package, Store } from 'lucide-react';
import { useAppState } from '../app/AppStateContext';
import { EyewearIllustration } from '../components/EyewearVisuals';
import { OrderStatus } from '../types/domain';
import { formatINR } from '../utils/format';

const STATUS_STYLE: Record<OrderStatus, string> = {
  pending: 'bg-slate-100 text-slate-700',
  confirmed: 'bg-indigo-50 text-indigo-700',
  processing: 'bg-amber-50 text-amber-700',
  shipped: 'bg-sky-50 text-sky-700',
  delivered: 'bg-emerald-50 text-emerald-700',
  cancelled: 'bg-rose-50 text-rose-700',
};

export const OrdersPage: React.FC = () => {
  const { orders } = useAppState();
  const [statusFilter, setStatusFilter] = useState<'all' | 'processing' | 'shipped' | 'delivered'>('all');

  const filtered = orders.filter((o) => {
    if (statusFilter === 'all') return true;
    if (statusFilter === 'processing') return o.status === 'processing' || o.status === 'confirmed' || o.status === 'pending';
    return o.status === statusFilter;
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">My Orders</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Track seller fulfilment status across independent optical shops
          </p>
        </div>

        <div className="flex items-center gap-1.5 bg-white p-1 rounded-full border border-slate-200 shadow-sm">
          {(
            [
              { key: 'all', label: 'All' },
              { key: 'processing', label: 'Processing' },
              { key: 'shipped', label: 'Shipped' },
              { key: 'delivered', label: 'Delivered' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setStatusFilter(tab.key)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                statusFilter === tab.key
                  ? 'bg-brand-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-white border border-slate-200 p-12 text-center">
          <Package className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <p className="font-bold text-slate-800">No orders in this state</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((order) => (
            <div
              key={order.id}
              className="rounded-2xl bg-white border border-slate-200/80 p-5 shadow-card"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                <div>
                  <span className="font-extrabold text-slate-900 text-sm">{order.orderNumber}</span>
                  <span className="text-xs text-slate-500 ml-3">Ordered on {order.createdAt}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-500 flex items-center gap-1">
                    <Store className="w-3.5 h-3.5 text-brand-600" />
                    {order.shopName}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold capitalize ${
                      STATUS_STYLE[order.status]
                    }`}
                  >
                    {order.status}
                  </span>
                </div>
              </div>

              <div className="divide-y divide-slate-100">
                {order.items.map((item) => (
                  <div key={item.id} className="py-3 flex items-center gap-4">
                    <div className="w-20 h-14 rounded-xl bg-slate-50 flex items-center justify-center p-1.5 shrink-0">
                      <EyewearIllustration
                        styleKey={item.frameStyleKey}
                        colorHex={item.colorHex}
                        className="w-full h-12"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-slate-900 text-sm">{item.productName}</p>
                      <p className="text-xs text-slate-500">
                        {item.colorName} • {item.frameSizeMm}mm • Qty: {item.quantity}
                      </p>
                    </div>
                    <p className="font-extrabold text-slate-900 text-sm">
                      {formatINR(item.unitPriceSnapshot * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-100 flex flex-wrap justify-between items-center text-xs text-slate-500 gap-2">
                <span>
                  Deliver to: {order.shippingAddress.line1}, {order.shippingAddress.city} —{' '}
                  {order.shippingAddress.pincode}
                </span>
                <span className="font-bold text-slate-800 text-sm">
                  Total Paid ({order.paymentMethod}): {formatINR(order.totalAmount)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
