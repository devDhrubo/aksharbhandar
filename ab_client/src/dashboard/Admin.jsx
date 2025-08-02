import { useState } from 'react'
import { useAppContext } from '../context/AppContext'

const Admin = () => {
  const { 
    adminOrders,
    moderators,
    updateAdminOrderStatus, 
    sendNotificationToModerator,
    sendNotificationToAllModerators
  } = useAppContext()

  const [activeTab, setActiveTab] = useState('orders')
  const [searchTerm, setSearchTerm] = useState('')
  const [notificationModal, setNotificationModal] = useState(false)
  const [selectedModerator, setSelectedModerator] = useState(null)
  const [notificationMessage, setNotificationMessage] = useState('')
  const [orderFilter, setOrderFilter] = useState('all')
  const [notifyAllModerators, setNotifyAllModerators] = useState(false)

  const handleStatusChange = (orderId, newStatus) => {
    updateAdminOrderStatus(orderId, newStatus)
  }

  const openNotificationModal = (moderator) => {
    setSelectedModerator(moderator)
    setNotificationModal(true)
  }

  const handleSendNotification = () => {
    if (notificationMessage.trim()) {
      const notificationType = notificationMessage.toLowerCase().includes('urgent') ? 'urgent' : 
                              notificationMessage.toLowerCase().includes('great') || notificationMessage.toLowerCase().includes('good') ? 'praise' : 'update'
      
      if (notifyAllModerators) {
        sendNotificationToAllModerators(notificationMessage, notificationType)
        alert(`Notification sent to all moderators: ${notificationMessage}`)
      } else if (selectedModerator) {
        sendNotificationToModerator(selectedModerator.id, notificationMessage, notificationType)
        alert(`Notification sent to ${selectedModerator.name}: ${notificationMessage}`)
      }
      
      setNotificationModal(false)
      setNotificationMessage('')
      setSelectedModerator(null)
      setNotifyAllModerators(false)
    }
  }

  const getStatusBadge = (status) => {
    const statusColors = {
      pending: 'badge-warning',
      completed: 'badge-success',
      processing: 'badge-info',
      cancelled: 'badge-error'
    }
    return `badge ${statusColors[status]} text-white`
  }

  const filteredOrders = adminOrders.filter(order => {
    const matchesSearch = order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customerEmail.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = orderFilter === 'all' || order.status === orderFilter
    return matchesSearch && matchesFilter
  })

  const orderStats = {
    total: adminOrders.length,
    pending: adminOrders.filter(o => o.status === 'pending').length,
    completed: adminOrders.filter(o => o.status === 'completed').length,
    processing: adminOrders.filter(o => o.status === 'processing').length,
    revenue: adminOrders.filter(o => o.status === 'completed').reduce((sum, o) => sum + o.amount, 0)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Admin Dashboard</h1>
            <p className="text-gray-600">Manage orders, moderators, and notifications</p>
          </div>
          <button 
            className="btn bg-gradient-to-r from-purple-500 to-pink-600 text-white border-0"
            onClick={() => setNotificationModal(true)}
          >
            📢 Send Notification
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
        <div className="stat bg-white shadow-lg rounded-2xl border border-gray-100">
          <div className="stat-figure text-primary">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
          </div>
          <div className="stat-title text-gray-600">Total Orders</div>
          <div className="stat-value text-primary">{orderStats.total}</div>
        </div>

        <div className="stat bg-white shadow-lg rounded-2xl border border-gray-100">
          <div className="stat-figure text-warning">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.268 16.5c-.77.833.192 2.5 1.732 2.5z"></path>
            </svg>
          </div>
          <div className="stat-title text-gray-600">Pending</div>
          <div className="stat-value text-warning">{orderStats.pending}</div>
        </div>

        <div className="stat bg-white shadow-lg rounded-2xl border border-gray-100">
          <div className="stat-figure text-info">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path>
            </svg>
          </div>
          <div className="stat-title text-gray-600">Processing</div>
          <div className="stat-value text-info">{orderStats.processing}</div>
        </div>

        <div className="stat bg-white shadow-lg rounded-2xl border border-gray-100">
          <div className="stat-figure text-success">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
          <div className="stat-title text-gray-600">Completed</div>
          <div className="stat-value text-success">{orderStats.completed}</div>
        </div>

        <div className="stat bg-white shadow-lg rounded-2xl border border-gray-100">
          <div className="stat-figure text-accent">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="inline-block w-8 h-8 stroke-current">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 2v20m-8-8h16"></path>
            </svg>
          </div>
          <div className="stat-title text-gray-600">Revenue</div>
          <div className="stat-value text-accent">${orderStats.revenue}</div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="tabs tabs-boxed bg-white shadow-lg rounded-2xl mb-6 p-2">
        <a 
          className={`tab tab-lg ${activeTab === 'orders' ? 'tab-active bg-gradient-to-r from-blue-500 to-purple-600 text-white' : 'text-gray-600 hover:text-blue-600'}`}
          onClick={() => setActiveTab('orders')}
        >
          📋 Order Management
        </a>
        <a 
          className={`tab tab-lg ${activeTab === 'moderators' ? 'tab-active bg-gradient-to-r from-blue-500 to-purple-600 text-white' : 'text-gray-600 hover:text-blue-600'}`}
          onClick={() => setActiveTab('moderators')}
        >
          👥 Moderators
        </a>
        <a 
          className={`tab tab-lg ${activeTab === 'analytics' ? 'tab-active bg-gradient-to-r from-blue-500 to-purple-600 text-white' : 'text-gray-600 hover:text-blue-600'}`}
          onClick={() => setActiveTab('analytics')}
        >
          📊 Analytics
        </a>
      </div>

      {/* Orders Tab */}
      {activeTab === 'orders' && (
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          {/* Search and Filter Controls */}
          <div className="p-6 bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="flex flex-col md:flex-row gap-4 items-center">
                <div className="form-control">
                  <input 
                    type="text" 
                    placeholder="Search orders, customers..." 
                    className="input input-bordered w-full md:w-80 bg-white shadow-sm"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <select 
                  className="select select-bordered bg-white shadow-sm"
                  value={orderFilter}
                  onChange={(e) => setOrderFilter(e.target.value)}
                >
                  <option value="all">All Orders</option>
                  <option value="pending">Pending</option>
                  <option value="processing">Processing</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
              <div className="text-sm text-gray-600">
                Showing {filteredOrders.length} of {adminOrders.length} orders
              </div>
            </div>
          </div>

          {/* Orders Table */}
          <div className="overflow-x-auto">
            <table className="table table-zebra w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="text-gray-700 font-semibold">Order ID</th>
                  <th className="text-gray-700 font-semibold">Customer</th>
                  <th className="text-gray-700 font-semibold">Product</th>
                  <th className="text-gray-700 font-semibold">Amount</th>
                  <th className="text-gray-700 font-semibold">Status</th>
                  <th className="text-gray-700 font-semibold">Date</th>
                  <th className="text-gray-700 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-blue-50 transition-colors">
                    <td className="font-mono text-blue-600 font-semibold">{order.id}</td>
                    <td>
                      <div className="flex items-center space-x-3">
                        <div className="avatar placeholder">
                          <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full w-10">
                            <span className="text-sm">{order.customerName.charAt(0)}</span>
                          </div>
                        </div>
                        <div>
                          <div className="font-semibold text-gray-800">{order.customerName}</div>
                          <div className="text-sm text-gray-500">{order.customerEmail}</div>
                        </div>
                      </div>
                    </td>
                    <td className="text-gray-700">{order.product}</td>
                    <td className="font-semibold text-green-600">${order.amount}</td>
                    <td>
                      <select 
                        className={`select select-sm ${getStatusBadge(order.status)} border-0`}
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                      >
                        <option value="pending">Pending</option>
                        <option value="processing">Processing</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="text-gray-600">{order.date}</td>
                    <td>
                      <div className="flex gap-2">
                        <button 
                          className="btn btn-sm btn-info text-white"
                          onClick={() => openNotificationModal(order)}
                        >
                          📧 Notify
                        </button>
                        <div className="dropdown dropdown-end">
                          <label tabIndex={0} className="btn btn-sm btn-ghost">⋮</label>
                          <ul tabIndex={0} className="dropdown-content menu p-2 shadow bg-base-100 rounded-box w-52">
                            <li><a>📄 View Details</a></li>
                            <li><a>✏️ Edit Order</a></li>
                            <li><a>🔄 Refund</a></li>
                          </ul>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Moderators Tab */}
      {activeTab === 'moderators' && (
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          {/* Moderators Header */}
          <div className="p-6 bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold text-gray-800">👥 Moderators Management</h3>
              <button 
                className="btn btn-primary"
                onClick={() => setNotificationModal(true)}
              >
                📢 Send Notification
              </button>
            </div>
          </div>

          {/* Moderators Table */}
          <div className="overflow-x-auto">
            <table className="table table-zebra w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="text-gray-700 font-semibold">Moderator</th>
                  <th className="text-gray-700 font-semibold">Contact</th>
                  <th className="text-gray-700 font-semibold">Status</th>
                  <th className="text-gray-700 font-semibold">Orders Completed</th>
                  <th className="text-gray-700 font-semibold">Total Earnings</th>
                  <th className="text-gray-700 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {moderators.map((moderator) => (
                  <tr key={moderator.id} className="hover:bg-blue-50 transition-colors">
                    <td>
                      <div className="flex items-center space-x-3">
                        <div className="avatar placeholder">
                          <div className="bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-full w-10">
                            <span className="text-sm">{moderator.name.charAt(0)}</span>
                          </div>
                        </div>
                        <div>
                          <div className="font-semibold text-gray-800">{moderator.name}</div>
                          <div className="text-sm text-gray-500">ID: {moderator.id}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div>
                        <div className="text-gray-700">{moderator.email}</div>
                        <div className="text-sm text-gray-500">{moderator.phone}</div>
                      </div>
                    </td>
                    <td>
                      <span className={`badge ${moderator.status === 'active' ? 'badge-success' : 'badge-error'} text-white`}>
                        {moderator.status}
                      </span>
                    </td>
                    <td className="text-center font-semibold">{moderator.ordersCompleted}</td>
                    <td className="font-bold text-green-600">{moderator.totalEarnings}৳</td>
                    <td>
                      <div className="flex gap-2">
                        <button 
                          className="btn btn-sm btn-info text-white"
                          onClick={() => {
                            setSelectedModerator(moderator)
                            setNotificationModal(true)
                          }}
                        >
                          📧 Notify
                        </button>
                        <div className="dropdown dropdown-end">
                          <label tabIndex={0} className="btn btn-sm btn-ghost">⋮</label>
                          <ul tabIndex={0} className="dropdown-content menu p-2 shadow bg-base-100 rounded-box w-52">
                            <li><a>👤 View Profile</a></li>
                            <li><a>📊 View Performance</a></li>
                            <li><a>⚙️ Manage Access</a></li>
                          </ul>
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Moderator Stats */}
          <div className="p-6 bg-gray-50 border-t border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="stat bg-white shadow rounded-xl p-4">
                <div className="stat-title text-gray-600">Total Moderators</div>
                <div className="stat-value text-blue-600">{moderators.length}</div>
              </div>
              <div className="stat bg-white shadow rounded-xl p-4">
                <div className="stat-title text-gray-600">Active Moderators</div>
                <div className="stat-value text-green-600">{moderators.filter(m => m.status === 'active').length}</div>
              </div>
              <div className="stat bg-white shadow rounded-xl p-4">
                <div className="stat-title text-gray-600">Total Orders</div>
                <div className="stat-value text-purple-600">{moderators.reduce((sum, m) => sum + m.ordersCompleted, 0)}</div>
              </div>
              <div className="stat bg-white shadow rounded-xl p-4">
                <div className="stat-title text-gray-600">Total Earnings</div>
                <div className="stat-value text-green-600">{moderators.reduce((sum, m) => sum + m.totalEarnings, 0)}৳</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Analytics Tab */}
      {activeTab === 'analytics' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Revenue Chart Placeholder */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">📈 Revenue Trend</h3>
            <div className="h-64 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl flex items-center justify-center">
              <div className="text-center text-gray-500">
                <div className="text-4xl mb-2">📊</div>
                <p>Chart visualization would go here</p>
                <p className="text-sm">Integration with chart library needed</p>
              </div>
            </div>
          </div>

          {/* Order Status Distribution */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-4">🥧 Order Distribution</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Completed</span>
                <span className="badge badge-success text-white">{orderStats.completed}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Processing</span>
                <span className="badge badge-info text-white">{orderStats.processing}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Pending</span>
                <span className="badge badge-warning text-white">{orderStats.pending}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Cancelled</span>
                <span className="badge badge-error text-white">{adminOrders.filter(o => o.status === 'cancelled').length}</span>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 lg:col-span-2">
            <h3 className="text-xl font-bold text-gray-800 mb-4">🕒 Recent Activity</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-gray-700">Order ORD003 status changed to Processing</span>
                <span className="text-sm text-gray-500 ml-auto">2 hours ago</span>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-gray-700">Order ORD002 completed successfully</span>
                <span className="text-sm text-gray-500 ml-auto">5 hours ago</span>
              </div>
              <div className="flex items-center space-x-3 p-3 bg-yellow-50 rounded-lg">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span className="text-gray-700">New order ORD001 received</span>
                <span className="text-sm text-gray-500 ml-auto">1 day ago</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Notification Modal */}
      {notificationModal && (
        <div className="modal modal-open">
          <div className="modal-box bg-white">
            <h3 className="font-bold text-lg text-gray-800 mb-4">
              📧 Send Notification to Moderators
            </h3>
            <div className="space-y-4">
              <div>
                <label className="label">
                  <span className="label-text text-gray-600">Recipients</span>
                </label>
                <div className="space-y-2">
                  <label className="cursor-pointer label">
                    <span className="label-text">Send to all moderators</span>
                    <input 
                      type="checkbox" 
                      className="checkbox checkbox-primary" 
                      checked={notifyAllModerators}
                      onChange={(e) => setNotifyAllModerators(e.target.checked)}
                    />
                  </label>
                  {!notifyAllModerators && (
                    <select 
                      className="select select-bordered w-full bg-white"
                      value={selectedModerator?.id || ''}
                      onChange={(e) => {
                        const moderator = moderators.find(m => m.id === e.target.value)
                        setSelectedModerator(moderator || null)
                      }}
                    >
                      <option value="">Select a moderator</option>
                      {moderators.map((moderator) => (
                        <option key={moderator.id} value={moderator.id}>
                          {moderator.name} ({moderator.email})
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              </div>
              <div>
                <label className="label">
                  <span className="label-text text-gray-600">Message</span>
                </label>
                <textarea 
                  className="textarea textarea-bordered w-full h-32 bg-white" 
                  placeholder="Enter your notification message for moderators..."
                  value={notificationMessage}
                  onChange={(e) => setNotificationMessage(e.target.value)}
                ></textarea>
              </div>
              <div className="alert alert-info">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" className="stroke-current shrink-0 w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                <span className="text-sm">
                  Use keywords like "urgent", "great job", or "good work" to automatically categorize notifications.
                </span>
              </div>
            </div>
            <div className="modal-action">
              <button 
                className="btn btn-ghost" 
                onClick={() => {
                  setNotificationModal(false)
                  setSelectedModerator(null)
                  setNotifyAllModerators(false)
                  setNotificationMessage('')
                }}
              >
                Cancel
              </button>
              <button 
                className="btn bg-gradient-to-r from-blue-500 to-purple-600 text-white border-0" 
                onClick={handleSendNotification}
                disabled={!notificationMessage.trim() || (!notifyAllModerators && !selectedModerator)}
              >
                📤 Send Notification
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Admin
