
import Order from "../Models/orderModel.js";


export const placeOrder = async (req, res) => {
  try {
    const { name, email, address, items, totalAmount } = req.body;

    if (!name || !email || !address || !items || !totalAmount) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    const order = new Order({
      name,
      email,
      address,
      items,
      totalAmount,
      user: req.user.id
    });

    await order.save();

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
};


export const viewMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      orders
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};



export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      orders
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
};


export const updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    res.status(200).json({
      success: true,
      order
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};



export const cancelOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: "Order not found"
      });
    }

   
    if (order.user.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Not authorized"
      });
    }

    if (order.status !== "Pending") {
      return res.status(400).json({
        message: "Order cannot be cancelled"
      });
    }

    order.status = "Cancelled";
    await order.save();

    res.json({
      message: "Order cancelled successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: "Server Error"
    });
  }
};
