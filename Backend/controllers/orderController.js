import Order from '../model/orderModel.js';
import User from '../model/usermodel.js';

export const createOrder = async (req, res) => {
  try {
    const { paymentIntentId, totalAmount, items } = req.body;
    const userId = req.userId; // Assuming userId is set by isAuth middleware

    if (!userId) {
      return res.status(401).json({ message: 'User not authenticated.' });
    }

    const newOrder = new Order({
      user: userId,
      items,
      totalAmount,
      paymentIntentId,
      status: 'completed', // Mark as completed since payment was successful
    });

    const savedOrder = await newOrder.save();

    // Optionally, clear the user's cart after order creation
    await User.findByIdAndUpdate(userId, { cartData: {} });

    res.status(201).json(savedOrder);
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ message: error.message });
  }
};

export const getMyOrders = async (req, res) => {
  try {
    const userId = req.userId; // Assuming userId is set by isAuth middleware

    if (!userId) {
      return res.status(401).json({ message: 'User not authenticated.' });
    }

    const orders = await Order.find({ user: userId }).populate('items.productId');

    res.status(200).json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.status(500).json({ message: error.message });
  }
};