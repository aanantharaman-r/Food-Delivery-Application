
const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

const Order = require("../models/Order");
const Food = require("../models/Food");
const authMiddleware = require("../middleware/authMiddleware");

// GET /api/orders/my - get logged in user's orders
router.get("/my", authMiddleware, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate("items.food", "name image price")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    console.error("Fetch my orders error:", error.message);
    res.status(500).json({
      success: false,
      message: "Failed to fetch orders",
    });
  }
});

// POST /api/orders - place an order
router.post("/", authMiddleware, async (req, res) => {
  try {
    const {
      items,
      customerName,
      customerPhone,
      deliveryAddress,
      deliveryNotes,
      paymentMethod,
      couponCode,
    } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Order items cannot be empty",
      });
    }

    const resolvedName = (customerName || req.user?.name || "").trim();
    if (!resolvedName) {
      return res.status(400).json({
        success: false,
        message: "Customer name is required",
      });
    }

    const resolvedPhone = (customerPhone || req.user?.phone || "").trim();
    const digitsOnly = resolvedPhone.replace(/\D/g, "");
    if (!resolvedPhone || digitsOnly.length < 7 || digitsOnly.length > 15) {
      return res.status(400).json({
        success: false,
        message: "A valid phone number is required",
      });
    }

    if (!deliveryAddress || !deliveryAddress.trim() || deliveryAddress.trim().length < 5) {
      return res.status(400).json({
        success: false,
        message: "A complete delivery address is required",
      });
    }

    const normalizedMethod = String(paymentMethod || "").toUpperCase();
    if (normalizedMethod !== "COD" && normalizedMethod !== "RAZORPAY") {
      return res.status(400).json({
        success: false,
        message: "Invalid payment method. Supported: COD, RAZORPAY",
      });
    }

    // Verify items and check availability against MongoDB
    const verifiedItems = [];
    let calculatedSubtotal = 0;

    for (const item of items) {
      const foodId =
        typeof item.food === "string"
          ? item.food
          : item.food?._id || item.food?.id || item.foodId || item._id;
      if (!foodId || !mongoose.Types.ObjectId.isValid(foodId)) {
        return res.status(400).json({
          success: false,
          message: `Invalid food ID: ${foodId}`,
        });
      }

      const rawQty = Number(item.quantity);
      if (!Number.isInteger(rawQty) || rawQty < 1) {
        return res.status(400).json({
          success: false,
          message: "Item quantity must be a positive integer",
        });
      }

      const food = await Food.findById(foodId);
      if (!food) {
        return res.status(400).json({
          success: false,
          message: "Food item not found or has been removed.",
        });
      }

      if (!food.isAvailable) {
        return res.status(400).json({
          success: false,
          message: `"${food.name}" is currently unavailable and cannot be ordered.`,
        });
      }

      verifiedItems.push({
        food: food._id,
        name: food.name,
        price: food.price,
        quantity: rawQty,
      });

      calculatedSubtotal += food.price * rawQty;
    }

    // Server-side coupon validation (matches frontend promo codes)
    let discountAmount = 0;
    const normalizedCoupon = couponCode ? String(couponCode).trim().toUpperCase() : "";
    if (
      ["FEAST50", "FOODIE20", "TOMATO"].includes(normalizedCoupon) &&
      calculatedSubtotal >= 150
    ) {
      discountAmount = Math.min(Math.round((calculatedSubtotal * 20) / 100), 100);
    }

    // Server-side delivery, packaging, tax, and total calculation
    const deliveryFee = calculatedSubtotal > 499 ? 0 : 40;
    const packagingFee = 20;
    const taxableAmount = Math.max(0, calculatedSubtotal - discountAmount);
    const tax = Math.round(taxableAmount * 0.05);
    const totalAmount = Math.max(0, taxableAmount + deliveryFee + packagingFee + tax);

    const order = await Order.create({
      user: req.user._id,
      customerName: resolvedName,
      customerPhone: resolvedPhone,
      items: verifiedItems,
      totalAmount,
      deliveryAddress: deliveryAddress.trim(),
      deliveryNotes: deliveryNotes ? String(deliveryNotes).trim() : "",
      paymentMethod: normalizedMethod,
      paymentStatus: normalizedMethod === "RAZORPAY" ? "PAID" : "PENDING",
      orderStatus: "PLACED",
    });

    const populated = await Order.findById(order._id)
      .populate("user", "name email phone")
      .populate("items.food", "name image price");

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order: populated,
    });
  } catch (error) {
    console.error("Place order error:", error.message);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to place order",
    });
  }
});

module.exports = router;

