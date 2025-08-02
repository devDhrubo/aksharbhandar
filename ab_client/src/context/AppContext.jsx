import { createContext, useContext, useEffect, useState } from 'react'

const AppContext = createContext()

export const useAppContext = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [adminOrders, setAdminOrders] = useState([])
  const [moderatorOrders, setModeratorOrders] = useState([])
  const [notifications, setNotifications] = useState([])
  const [moderators, setModerators] = useState([])

  // Initialize mock data
  useEffect(() => {
    // Admin orders (from admin perspective)
    const mockAdminOrders = [
      {
        id: "ORD001",
        customerName: "John Doe",
        customerEmail: "john@example.com",
        product: "Premium Package",
        amount: 299.99,
        status: "pending",
        date: "2025-08-01",
        phone: "+1234567890",
        assignedTo: "moderator1"
      },
      {
        id: "ORD002",
        customerName: "Jane Smith",
        customerEmail: "jane@example.com",
        product: "Basic Package",
        amount: 99.99,
        status: "completed",
        date: "2025-07-30",
        phone: "+1234567891",
        assignedTo: "moderator1"
      },
      {
        id: "ORD003",
        customerName: "Mike Johnson",
        customerEmail: "mike@example.com",
        product: "Enterprise Package",
        amount: 599.99,
        status: "processing",
        date: "2025-08-02",
        phone: "+1234567892",
        assignedTo: "moderator2"
      },
      {
        id: "ORD004",
        customerName: "Sarah Wilson",
        customerEmail: "sarah@example.com",
        product: "Standard Package",
        amount: 199.99,
        status: "cancelled",
        date: "2025-07-28",
        phone: "+1234567893",
        assignedTo: "moderator1"
      }
    ]

    // Moderator orders (orders created by moderator)
    const mockModeratorOrders = [
      {
        id: 'MOD001',
        customerName: 'Ahmed Rahman',
        address: 'Dhaka, Bangladesh',
        phone: '+8801712345678',
        quantity: 2,
        price: 150,
        totalAmount: 300,
        date: '2025-08-01',
        moderatorEarning: 20, // Fixed 10tk per order
        moderatorId: 'moderator1'
      },
      {
        id: 'MOD002',
        customerName: 'Fatima Khan',
        address: 'Chittagong, Bangladesh',
        phone: '+8801812345679',
        quantity: 1,
        price: 200,
        totalAmount: 200,
        date: '2025-08-02',
        moderatorEarning: 10, // Fixed 10tk per order
        moderatorId: 'moderator1'
      }
    ]

    // Moderator list
    const mockModerators = [
      {
        id: 'moderator1',
        name: 'Moderator One',
        email: 'moderator1@example.com',
        phone: '+8801712345678',
        status: 'active',
        ordersCompleted: 2,
        totalEarnings: 30
      },
      {
        id: 'moderator2',
        name: 'Moderator Two', 
        email: 'moderator2@example.com',
        phone: '+8801812345679',
        status: 'active',
        ordersCompleted: 1,
        totalEarnings: 10
      }
    ]

    // Initial notifications
    const mockNotifications = [
      {
        id: 'NOTIF001',
        message: 'Please prioritize order ORD002 - urgent delivery required',
        timestamp: '2025-08-02 10:30',
        read: false,
        type: 'urgent',
        from: 'admin',
        to: 'moderator1',
        recipientType: 'moderator'
      },
      {
        id: 'NOTIF002',
        message: 'Great job on completing 2 orders today! Keep up the excellent work.',
        timestamp: '2025-08-01 16:45',
        read: true,
        type: 'praise',
        from: 'admin',
        to: 'moderator1',
        recipientType: 'moderator'
      }
    ]

    setAdminOrders(mockAdminOrders)
    setModeratorOrders(mockModeratorOrders)
    setModerators(mockModerators)
    setNotifications(mockNotifications)
  }, [])

  // Add new moderator order and sync to admin
  const addModeratorOrder = (orderData) => {
    const newOrder = {
      id: `MOD${String(moderatorOrders.length + 1).padStart(3, '0')}`,
      ...orderData,
      totalAmount: orderData.quantity * orderData.price,
      date: new Date().toISOString().split('T')[0],
      moderatorEarning: 10 // Fixed 10tk per order
    }

    // Add to moderator orders
    setModeratorOrders(prev => [...prev, newOrder])

    // Sync to admin orders with admin-specific fields
    const adminOrderData = {
      id: newOrder.id,
      customerName: newOrder.customerName,
      customerEmail: `${newOrder.customerName.toLowerCase().replace(' ', '.')}@example.com`,
      product: `Custom Order (Qty: ${newOrder.quantity})`,
      amount: newOrder.totalAmount,
      status: "pending",
      date: newOrder.date,
      phone: newOrder.phone,
      assignedTo: "moderator",
      address: newOrder.address
    }
    
    setAdminOrders(prev => [...prev, adminOrderData])

    return newOrder
  }

  // Update moderator order
  const updateModeratorOrder = (orderId, orderData) => {
    const updatedOrder = {
      ...orderData,
      totalAmount: orderData.quantity * orderData.price,
      moderatorEarning: 10 // Fixed 10tk per order
    }

    setModeratorOrders(prev => 
      prev.map(order => 
        order.id === orderId ? { ...order, ...updatedOrder } : order
      )
    )

    // Sync update to admin orders
    const adminOrderData = {
      customerName: updatedOrder.customerName,
      customerEmail: `${updatedOrder.customerName.toLowerCase().replace(' ', '.')}@example.com`,
      product: `Custom Order (Qty: ${updatedOrder.quantity})`,
      amount: updatedOrder.totalAmount,
      phone: updatedOrder.phone,
      address: updatedOrder.address
    }

    setAdminOrders(prev => 
      prev.map(order => 
        order.id === orderId ? { ...order, ...adminOrderData } : order
      )
    )
  }

  // Update admin order status
  const updateAdminOrderStatus = (orderId, newStatus) => {
    setAdminOrders(prev => 
      prev.map(order => 
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    )
  }

  // Send notification from admin to specific moderator
  const sendNotificationToModerator = (moderatorId, message, type = 'info') => {
    const targetModerator = moderators.find(m => m.id === moderatorId)
    if (!targetModerator) return null

    const newNotification = {
      id: `NOTIF${String(notifications.length + 1).padStart(3, '0')}`,
      message,
      timestamp: new Date().toLocaleString(),
      read: false,
      type,
      from: 'admin',
      to: moderatorId,
      recipientType: 'moderator',
      recipientName: targetModerator.name
    }

    setNotifications(prev => [newNotification, ...prev])
    return newNotification
  }

  // Send notification to all moderators
  const sendNotificationToAllModerators = (message, type = 'info') => {
    const newNotifications = moderators.map((moderator, index) => ({
      id: `NOTIF${String(notifications.length + index + 1).padStart(3, '0')}`,
      message,
      timestamp: new Date().toLocaleString(),
      read: false,
      type,
      from: 'admin',
      to: moderator.id,
      recipientType: 'moderator',
      recipientName: moderator.name
    }))

    setNotifications(prev => [...newNotifications, ...prev])
    return newNotifications
  }

  // Mark notification as read
  const markNotificationAsRead = (notifId) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === notifId ? { ...notif, read: true } : notif
      )
    )
  }

  const value = {
    adminOrders,
    moderatorOrders,
    notifications,
    moderators,
    addModeratorOrder,
    updateModeratorOrder,
    updateAdminOrderStatus,
    sendNotificationToModerator,
    sendNotificationToAllModerators,
    markNotificationAsRead
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}
