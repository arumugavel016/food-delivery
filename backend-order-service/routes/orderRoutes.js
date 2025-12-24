const express = require("express");
const Order = require("../models/Order");
const Delivery = require("../models/Delivery");

const router = express.Router();

// CHANGE THIS: Match the URL pattern from your frontend
router.post("/restaurants/:id/order", async (req, res) => {
  try {
    const { userId, items } = req.body;
    const restaurantId = req.params.id; // Get the ID from the URL parameter

    const order = await Order.create({
      userId,
      restaurantId,
      items
    });

    const delivery = await Delivery.create({
      orderId: order._id,
      deliveryPartnerName: "Rider 1"
    });

    res.json({
      order,
      delivery
    });
  } catch (error) {
    console.error("Order Creation Error:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
});

module.exports = router;