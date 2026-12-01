import React from 'react'
import { useLocation, Link } from 'react-router-dom'
import { 
  CheckCircle2, 
  Clock, 
  MapPin, 
  ArrowRight, 
  User,
  Phone,
  CreditCard,
  Receipt
} from 'lucide-react'
import { OrderStatusTimeline } from '../components/OrderStatusTimeline'

export const OrderSuccess = () => {
  const location = useLocation()
  const order = location.state?.order

  // Default fallback order if opened directly
  const displayOrder = order || {
    id: 'ORD-98214',
    restaurant: 'Foodie Partner Kitchen',
    total: 627,
    status: 'Order Placed',
    paymentMethod: 'Cash on Delivery',
    paymentStatus: 'PENDING',
    stepIndex: 0,
    address: 'Apt 4B, Emerald Green Residency, 74 Elm Street',
    eta: '25-35 mins',
    items: [],
    deliveryPartner: {
      name: 'Michael Davis',
      rating: 4.9,
      phone: '+1 (555) 789-0123',
      vehicle: 'Honda Activa • NY 4829'
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10 pb-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Success Header Hero Card */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-100 shadow-xl text-center">
          <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center bg-gradient-to-tr from-emerald-500 to-teal-400 text-white rounded-full shadow-lg shadow-emerald-500/25">
            <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
          </div>

          <span className="inline-block bg-emerald-100 text-emerald-800 text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full mb-3">
            {displayOrder.paymentStatus === 'PAID' ? 'Payment Confirmed' : 'Order Confirmed'}
          </span>

          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-2">
            Woohoo! Your Feast is Being Prepared!
          </h1>
          <p className="text-sm text-slate-500 max-w-lg mx-auto">
            Order <strong className="text-slate-900 font-bold">{displayOrder.id}</strong> has been saved and accepted by{' '}
            <strong className="text-slate-800 font-semibold">{displayOrder.restaurant}</strong>.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/my-orders"
              className="px-6 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2"
            >
              <Clock className="w-4 h-4" />
              Track in My Orders
            </Link>

            <Link
              to="/"
              className="px-6 py-3.5 rounded-2xl bg-orange-50 hover:bg-orange-100 text-orange-700 font-bold text-xs border border-orange-200 transition-all flex items-center gap-2"
            >
              Order More Food
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Saved Order Details Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Receipt className="w-5 h-5 text-[#ff4c24]" />
              <h2 className="text-lg font-extrabold text-slate-900">Saved Order Details</h2>
            </div>
            <span className="text-xs font-bold text-slate-500">Order ID: {displayOrder.id}</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#ff4c24]" />
                <span>Customer</span>
              </p>
              <p className="font-bold text-slate-900">{displayOrder.customerName || 'Customer'}</p>
              {displayOrder.customerPhone && (
                <p className="text-slate-500 flex items-center gap-1">
                  <Phone className="w-3 h-3" />
                  <span>{displayOrder.customerPhone}</span>
                </p>
              )}
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#ff4c24]" />
                <span>Delivery Address</span>
              </p>
              <p className="font-medium text-slate-700 leading-relaxed">{displayOrder.address}</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <CreditCard className="w-3.5 h-3.5 text-[#ff4c24]" />
                <span>Payment</span>
              </p>
              <p className="font-bold text-slate-900">{displayOrder.paymentMethod}</p>
              <span
                className={`inline-block text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                  displayOrder.paymentStatus === 'PAID'
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-amber-100 text-amber-700'
                }`}
              >
                {displayOrder.paymentStatus || 'PENDING'}
              </span>
            </div>
          </div>

          {Array.isArray(displayOrder.items) && displayOrder.items.length > 0 && (
            <div className="space-y-2 pt-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Ordered Items ({displayOrder.items.length})
              </h3>
              <div className="divide-y divide-slate-100 rounded-2xl border border-slate-100 px-4">
                {displayOrder.items.map((item, idx) => (
                  <div key={idx} className="py-3 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-bold text-[#ff4c24] shrink-0">{item.quantity}x</span>
                      <span className="font-semibold text-slate-800 truncate">{item.name}</span>
                    </div>
                    <span className="font-bold text-slate-900 shrink-0 ml-2">
                      ₹{(Number(item.price) || 0) * (item.quantity || 1)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-3 border-t border-slate-100">
            <span className="text-sm font-bold text-slate-700">Total Amount</span>
            <span className="text-2xl font-black text-[#ff4c24]">₹{displayOrder.total}</span>
          </div>
        </div>

        {/* Real-time Order Tracking Status Component */}
        <OrderStatusTimeline order={displayOrder} />

      </div>
    </div>
  )
}

export default OrderSuccess