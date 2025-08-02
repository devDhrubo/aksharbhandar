import { useState } from 'react'
import { useAppContext } from '../context/AppContext'

const Moderator = () => {
  // For demo purposes, we'll assume this is moderator1
  const currentModeratorId = 'moderator1'
  
  const { 
    moderatorOrders, 
    notifications, 
    addModeratorOrder, 
    updateModeratorOrder, 
    markNotificationAsRead 
  } = useAppContext()

  const [activeTab, setActiveTab] = useState('orders')
  const [newOrderModal, setNewOrderModal] = useState(false)
  const [editOrderModal, setEditOrderModal] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [orderForm, setOrderForm] = useState({
    customerName: '',
    address: '',
    phone: '',
    quantity: 1,
    price: 0
  })

  // Filter notifications for current moderator
  const moderatorNotifications = notifications.filter(n => n.to === currentModeratorId && n.recipientType === 'moderator')
  const unreadNotifications = moderatorNotifications.filter(n => !n.read).length

  const filteredOrders = moderatorOrders.filter(order => 
    order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    order.phone.includes(searchTerm)
  )

  const orderStats = {
    total: moderatorOrders.length,
    totalEarnings: moderatorOrders.length * 10, // Fixed 10tk per order
    todayEarnings: moderatorOrders.filter(o => o.date === new Date().toISOString().split('T')[0]).length * 10
  }

  const handleOrderSubmit = () => {
    if (orderForm.customerName && orderForm.address && orderForm.phone && orderForm.quantity > 0) {
      addModeratorOrder(orderForm)
      setOrderForm({ customerName: '', address: '', phone: '', quantity: 1, price: 0 })
      setNewOrderModal(false)
    }
  }

  const handleOrderUpdate = () => {
    if (selectedOrder && orderForm.customerName && orderForm.address && orderForm.phone) {
      updateModeratorOrder(selectedOrder.id, orderForm)
      setEditOrderModal(false)
      setSelectedOrder(null)
    }
  }

  const openEditModal = (order) => {
    setSelectedOrder(order)
    setOrderForm({
      customerName: order.customerName,
      address: order.address,
      phone: order.phone,
      quantity: order.quantity,
      price: order.price
    })
    setEditOrderModal(true)
  }

  const getNotificationIcon = (type) => {
    const icons = {
      urgent: '🚨',
      praise: '👏',
      update: '📝'
    }
    return icons[type] || '📢'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Moderator Dashboard</h1>
            <p className="text-gray-600">Manage order details and track your earnings (10৳ per order)</p>
          </div>
          <div className="flex gap-4">
            <div className="indicator">
              <span className="indicator-item badge badge-error text-white">{unreadNotifications}</span>
              <button 
                className="btn btn-outline btn-info"
                onClick={() => setActiveTab('notifications')}
              >
                🔔 Notifications
              </button>
            </div>
            <button 
              className="btn bg-gradient-to-r from-green-500 to-blue-600 text-white border-0"
              onClick={() => setNewOrderModal(true)}
            >
              ➕ New Order
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="stat bg-white shadow-lg rounded-2xl border border-gray-100">
          <div className="stat-figure text-primary">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
          </div>
          <div className="stat-title text-gray-600">Total Orders</div>
          <div className="stat-value text-primary">{orderStats.total}</div>
          <div className="stat-desc">Fixed earning: 10৳ per order</div>
        </div>

        <div className="stat bg-white shadow-lg rounded-2xl border border-gray-100">
          <div className="stat-figure text-accent">
            <span className="text-2xl">💰</span>
          </div>
          <div className="stat-title text-gray-600">Total Earnings</div>
          <div className="stat-value text-accent">{orderStats.totalEarnings}৳</div>
          <div className="stat-desc">{orderStats.total} orders × 10৳</div>
        </div>

        <div className="stat bg-white shadow-lg rounded-2xl border border-gray-100">
          <div className="stat-figure text-success">
            <span className="text-2xl">📈</span>
          </div>
          <div className="stat-title text-gray-600">Today's Earnings</div>
          <div className="stat-value text-success">{orderStats.todayEarnings}৳</div>
          <div className="stat-desc">Orders created today</div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="tabs tabs-boxed bg-white shadow-lg rounded-2xl mb-6 p-2">
        <a 
          className={`tab tab-lg ${activeTab === 'orders' ? 'tab-active bg-gradient-to-r from-green-500 to-blue-600 text-white' : 'text-gray-600 hover:text-green-600'}`}
          onClick={() => setActiveTab('orders')}
        >
          📋 Order Management
        </a>
        <a 
          className={`tab tab-lg ${activeTab === 'notifications' ? 'tab-active bg-gradient-to-r from-green-500 to-blue-600 text-white' : 'text-gray-600 hover:text-green-600'}`}
          onClick={() => setActiveTab('notifications')}
        >
          🔔 Notifications {unreadNotifications > 0 && <span className="badge badge-error badge-sm ml-2">{unreadNotifications}</span>}
        </a>
        <a 
          className={`tab tab-lg ${activeTab === 'earnings' ? 'tab-active bg-gradient-to-r from-green-500 to-blue-600 text-white' : 'text-gray-600 hover:text-green-600'}`}
          onClick={() => setActiveTab('earnings')}
        >
          💰 Earnings Overview
        </a>
      </div>

      {/* Orders Tab */}
      {activeTab === 'orders' && (
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          {/* Search Controls */}
          <div className="p-6 bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="form-control">
                <input 
                  type="text" 
                  placeholder="Search orders, customers, phone..." 
                  className="input input-bordered w-full md:w-80 bg-white shadow-sm"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="text-sm text-gray-600">
                Showing {filteredOrders.length} of {moderatorOrders.length} orders
              </div>
            </div>
          </div>

          {/* Orders Table */}
          <div className="overflow-x-auto">
            <table className="table table-zebra w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="text-gray-700 font-semibold">Order ID</th>
                  <th className="text-gray-700 font-semibold">Customer Details</th>
                  <th className="text-gray-700 font-semibold">Address</th>
                  <th className="text-gray-700 font-semibold">Quantity</th>
                  <th className="text-gray-700 font-semibold">Price</th>
                  <th className="text-gray-700 font-semibold">Total</th>
                  <th className="text-gray-700 font-semibold">Date</th>
                  <th className="text-gray-700 font-semibold">Earnings</th>
                  <th className="text-gray-700 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-green-50 transition-colors">
                    <td className="font-mono text-green-600 font-semibold">{order.id}</td>
                    <td>
                      <div className="flex items-center space-x-3">
                        <div className="avatar placeholder">
                          <div className="bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-full w-10">
                            <span className="text-sm">{order.customerName.charAt(0)}</span>
                          </div>
                        </div>
                        <div>
                          <div className="font-semibold text-gray-800">{order.customerName}</div>
                          <div className="text-sm text-gray-500">{order.phone}</div>
                        </div>
                      </div>
                    </td>
                    <td className="text-gray-700 max-w-xs truncate">{order.address}</td>
                    <td className="text-center font-semibold">{order.quantity}</td>
                    <td className="font-semibold text-blue-600">{order.price}৳</td>
                    <td className="font-semibold text-green-600">{order.totalAmount}৳</td>
                    <td className="text-gray-600">{order.date}</td>
                    <td className="font-bold text-green-600">10৳</td>
                    <td>
                      <div className="flex gap-2">
                        <button 
                          className="btn btn-sm btn-info text-white"
                          onClick={() => openEditModal(order)}
                        >
                          ✏️ Edit
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Notifications Tab */}
      {activeTab === 'notifications' && (
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-6">📬 Admin Notifications</h3>
          <div className="space-y-4">
            {moderatorNotifications.map((notification) => (
              <div 
                key={notification.id} 
                className={`p-4 rounded-lg border-l-4 ${
                  notification.read 
                    ? 'bg-gray-50 border-gray-300' 
                    : notification.type === 'urgent' 
                      ? 'bg-red-50 border-red-500' 
                      : notification.type === 'praise'
                        ? 'bg-green-50 border-green-500'
                        : 'bg-blue-50 border-blue-500'
                } cursor-pointer transition-colors hover:shadow-md`}
                onClick={() => markNotificationAsRead(notification.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <span className="text-2xl">{getNotificationIcon(notification.type)}</span>
                    <div>
                      <p className={`${notification.read ? 'text-gray-600' : 'text-gray-800 font-semibold'}`}>
                        {notification.message}
                      </p>
                      <p className="text-sm text-gray-500 mt-1">{notification.timestamp}</p>
                    </div>
                  </div>
                  {!notification.read && (
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  )}
                </div>
              </div>
            ))}
            {moderatorNotifications.length === 0 && (
              <div className="text-center text-gray-500 py-8">
                <div className="text-4xl mb-2">📭</div>
                <p>No notifications yet</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Earnings Tab */}
      {activeTab === 'earnings' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Earnings Summary */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">💰 Earnings Summary</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                <span className="text-gray-700">Total Orders Created</span>
                <span className="badge badge-success text-white">{orderStats.total}</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                <span className="text-gray-700">Fixed Rate per Order</span>
                <span className="font-bold text-blue-600">10৳</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                <span className="text-gray-700">Total Earnings</span>
                <span className="font-bold text-green-600">{orderStats.totalEarnings}৳</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
                <span className="text-gray-700">Today's Earnings</span>
                <span className="font-bold text-green-600">{orderStats.todayEarnings}৳</span>
              </div>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">📝 Recent Orders</h3>
            <div className="space-y-3">
              {moderatorOrders.slice(-5).map((order) => (
                <div key={order.id} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="font-medium text-gray-800">{order.customerName}</span>
                    <span className="text-sm text-gray-600">({order.id})</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-600">{order.date}</span>
                    <span className="font-bold text-green-600">+10৳</span>
                  </div>
                </div>
              ))}
              {moderatorOrders.length === 0 && (
                <div className="text-center text-gray-500 py-8">
                  <div className="text-4xl mb-2">📋</div>
                  <p>No orders created yet</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* New Order Modal */}
      {newOrderModal && (
        <div className="modal modal-open">
          <div className="modal-box bg-white max-w-2xl">
            <h3 className="font-bold text-lg text-gray-800 mb-4">➕ Add New Order</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="label">
                  <span className="label-text text-gray-600">Customer Name</span>
                </label>
                <input 
                  type="text" 
                  className="input input-bordered w-full bg-white" 
                  value={orderForm.customerName}
                  onChange={(e) => setOrderForm({...orderForm, customerName: e.target.value})}
                  placeholder="Enter customer name"
                />
              </div>
              <div>
                <label className="label">
                  <span className="label-text text-gray-600">Phone Number</span>
                </label>
                <input 
                  type="tel" 
                  className="input input-bordered w-full bg-white" 
                  value={orderForm.phone}
                  onChange={(e) => setOrderForm({...orderForm, phone: e.target.value})}
                  placeholder="+880..."
                />
              </div>
              <div className="md:col-span-2">
                <label className="label">
                  <span className="label-text text-gray-600">Address</span>
                </label>
                <textarea 
                  className="textarea textarea-bordered w-full bg-white" 
                  value={orderForm.address}
                  onChange={(e) => setOrderForm({...orderForm, address: e.target.value})}
                  placeholder="Enter full address"
                ></textarea>
              </div>
              <div>
                <label className="label">
                  <span className="label-text text-gray-600">Quantity</span>
                </label>
                <input 
                  type="number" 
                  min="1"
                  className="input input-bordered w-full bg-white" 
                  value={orderForm.quantity}
                  onChange={(e) => setOrderForm({...orderForm, quantity: parseInt(e.target.value) || 1})}
                />
              </div>
              <div>
                <label className="label">
                  <span className="label-text text-gray-600">Price per Unit (৳)</span>
                </label>
                <input 
                  type="number" 
                  min="0"
                  className="input input-bordered w-full bg-white" 
                  value={orderForm.price}
                  onChange={(e) => setOrderForm({...orderForm, price: parseFloat(e.target.value) || 0})}
                />
              </div>
              <div className="md:col-span-2 p-3 bg-blue-50 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="text-gray-700">Total Amount:</span>
                  <span className="font-bold text-blue-600">{orderForm.quantity * orderForm.price}৳</span>
                </div>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-gray-700">Your Earnings:</span>
                  <span className="font-bold text-green-600">10৳</span>
                </div>
              </div>
            </div>
            <div className="modal-action">
              <button 
                className="btn btn-ghost" 
                onClick={() => setNewOrderModal(false)}
              >
                Cancel
              </button>
              <button 
                className="btn bg-gradient-to-r from-green-500 to-blue-600 text-white border-0" 
                onClick={handleOrderSubmit}
              >
                ➕ Add Order
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Order Modal */}
      {editOrderModal && (
        <div className="modal modal-open">
          <div className="modal-box bg-white max-w-2xl">
            <h3 className="font-bold text-lg text-gray-800 mb-4">✏️ Edit Order {selectedOrder?.id}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="label">
                  <span className="label-text text-gray-600">Customer Name</span>
                </label>
                <input 
                  type="text" 
                  className="input input-bordered w-full bg-white" 
                  value={orderForm.customerName}
                  onChange={(e) => setOrderForm({...orderForm, customerName: e.target.value})}
                />
              </div>
              <div>
                <label className="label">
                  <span className="label-text text-gray-600">Phone Number</span>
                </label>
                <input 
                  type="tel" 
                  className="input input-bordered w-full bg-white" 
                  value={orderForm.phone}
                  onChange={(e) => setOrderForm({...orderForm, phone: e.target.value})}
                />
              </div>
              <div className="md:col-span-2">
                <label className="label">
                  <span className="label-text text-gray-600">Address</span>
                </label>
                <textarea 
                  className="textarea textarea-bordered w-full bg-white" 
                  value={orderForm.address}
                  onChange={(e) => setOrderForm({...orderForm, address: e.target.value})}
                ></textarea>
              </div>
              <div>
                <label className="label">
                  <span className="label-text text-gray-600">Quantity</span>
                </label>
                <input 
                  type="number" 
                  min="1"
                  className="input input-bordered w-full bg-white" 
                  value={orderForm.quantity}
                  onChange={(e) => setOrderForm({...orderForm, quantity: parseInt(e.target.value) || 1})}
                />
              </div>
              <div>
                <label className="label">
                  <span className="label-text text-gray-600">Price per Unit (৳)</span>
                </label>
                <input 
                  type="number" 
                  min="0"
                  className="input input-bordered w-full bg-white" 
                  value={orderForm.price}
                  onChange={(e) => setOrderForm({...orderForm, price: parseFloat(e.target.value) || 0})}
                />
              </div>
            </div>
            <div className="modal-action">
              <button 
                className="btn btn-ghost" 
                onClick={() => setEditOrderModal(false)}
              >
                Cancel
              </button>
              <button 
                className="btn bg-gradient-to-r from-green-500 to-blue-600 text-white border-0" 
                onClick={handleOrderUpdate}
              >
                💾 Update Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Moderator
