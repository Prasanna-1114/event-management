// some madatories
import bcrypt from "bcryptjs";
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import nodemailer from "nodemailer";
// express app init
dotenv.config();
const app = express()
app.use(express.json())
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.set("trust proxy", 1);


mongoose.connect("mongodb+srv://ynagadivya36_db_user:Naga%405678@cluster0.i1v24ex.mongodb.net/EventManagementDB")
  .then(() => console.log("Connected to server"))
  .catch((err) => console.log(err));

// schemas 🙃


const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
  },
  { timestamps: true }
);

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
});

// const Hello = mongoose.model("Hello", HelloSchema);
const User = mongoose.model("User", userSchema);


app.post("/register", async (req, res) => {
  const { name, email, password } = req.body;

  const userExists = await User.findOne({ email });
  if (userExists)
    return res.status(400).json({ message: "User already exists" });

  const user = await User.create({ name, email, password });

  res.json({
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    token: generateToken(user._id, user.role),
  });
});

app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user)
    return res.status(400).json({ message: "Invalid credentials" });

  const match = await bcrypt.compare(password, user.password);
  if (!match)
    return res.status(400).json({ message: "Invalid credentials" });

  res.json({
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    token: generateToken(user._id, user.role),
  });
});


export const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Not authorized, no token" });
    }
    console.log("AUTH HEADER:", req.headers.authorization);

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = await User.findById(decoded.id).select("-password");

    if (!req.user) {
      return res.status(401).json({ message: "User not found" });
    }

    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};



export const adminOnly = (req, res, next) => {
  if (req.user.role !== "admin")
    return res.status(403).json({ message: "Admin only" });
  next();
};

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });
};

const serviceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String }
});

const Service = mongoose.model("Service", serviceSchema);

const themeSchema = new mongoose.Schema({
  package: { type: mongoose.Schema.Types.ObjectId, ref: "Package", required: true },
  name: { type: String, required: true },
  price: { type: Number, default: 0 },
}, { timestamps: true });

const Theme = mongoose.model("Theme", themeSchema);

export const addTheme = async (req, res) => {
  const { name, price } = req.body;
  const packageId = req.params.id;

  try {
    const pkg = await Package.findById(packageId);
    if (!pkg) return res.status(404).json({ message: "Package not found" });

    const theme = await Theme.create({ package: packageId, name, price });
    res.status(201).json(theme);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};


export const getThemesByPackage = async (req, res) => {
  const packageId = req.params.id;
  try {
    const themes = await Theme.find({ package: packageId });
    res.json(themes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const packageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  eventType: {
    type: String,
    enum: [
      "birthday",
      "wedding",
      "anniversary",
      "baby_shower",
      "newborn",
      "house_warming",
      "surprise"
    ],
    required: true
  },
  services: [
    {
      serviceId: { type: mongoose.Schema.Types.ObjectId, ref: "Service" },
      quantity: { type: Number, default: 1 }
    }
  ],
  basePrice: { type: Number, required: true },
  image: String,
  description: String,

  isActive: { type: Boolean, default: true }
}, { timestamps: true });

const Package = mongoose.model("Package", packageSchema);

// Get all packages
app.get("/api/packages", async (req, res) => {
  try {
    const packages = await Package.find({ isActive: true })
      .populate({
        path: "services.serviceId",
        select: "name price category",
        strictPopulate: false
      });

    res.status(200).json(packages);

  } catch (error) {
    console.error("❌ GET /api/packages FAILED:");
    console.error(error); // 🔥 THIS IS KEY

    res.status(500).json({
      message: "Failed to fetch packages",
      error: error.message
    });
  }
});



//  Get single package
// app.get("/api/packages/:id", async (req, res) => {
//   try {
//     const pkg = await Package.findById(req.params.id);
//     if (!pkg) return res.status(404).json({ message: "Package not found" });
//     res.json(pkg);
//   } catch {
//     res.status(400).json({ message: "Invalid package ID" });
//   }
// });

// Create Package
app.post("/api/packages", protect, adminOnly, async (req, res) => {
  try {
    const newPackage = await Package.create(req.body);
    res.status(201).json(newPackage);
  } catch (error) { // ✅ include "error" here
    console.error("Failed to create package:", error);
    res.status(400).json({ message: error.message });
  }
});

// Update package
app.put("/api/packages/:id", protect, adminOnly, async (req, res) => {
  try {
    const updated = await Package.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch {
    res.status(400).json({ message: "Failed to update package" });
  }
});

// Delete package
app.delete("/api/packages/:id", protect, adminOnly, async (req, res) => {
  try {
    await Package.findByIdAndDelete(req.params.id);
    res.json({ message: "Package deleted successfully" });
  } catch {
    res.status(400).json({ message: "Failed to delete package" });
  }
});


const productSchema = new mongoose.Schema({
  category: { type: String, required: true, enum: ["decorations", "catering", "entertainment", "photography", "venues","mehendi", "makeup", "others"] },
  title: { type: String, required: true },
  desc: String,
  price: { type: Number, required: true, min: 0 },
  img: String,
  unit: {type: String},
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

const Product = mongoose.model("Product", productSchema);


app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find({ isActive: true });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch products" });
  }
});

/* ADD product (admin only – later we protect) */
app.post("/api/products", protect, adminOnly, async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    console.log("ROLE:", req.user.role);
    res.json({ success: true, product });
  } catch (err) {
    res.status(400).json({ message: "Product creation failed" });
  }
});

/* DELETE product (admin only – later we protect) */
app.delete("/api/products/:id", protect, adminOnly, async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    console.log("ROLE:", req.user.role);
    res.json({ success: true, message: "Product deleted" });
  } catch (err) {
    res.status(400).json({ message: "Product deletion failed" });
  }
});

export const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ error: "No token provided" });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user info to the request
    req.user = { id: decoded.id };

    next(); // pass control to the route
  } catch (err) {
    console.error(err);
    res.status(401).json({ error: "Unauthorized" });
  }
};

const cartItemSchema = new mongoose.Schema({
  itemId: { type: String, required: true },
  name: String,
  price: Number,
  img: String,
  type: { type: String, enum: ["product", "package", "event"] },
  qty: { type: Number, default: 1 },
});

const cartSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items: [cartItemSchema],
}, { timestamps: true });

const Cart = mongoose.model("Cart", cartSchema);

app.get("/api/cart", authMiddleware, async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user.id });
    if (!cart) cart = await Cart.create({ user: req.user.id, items: [] });
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/api/cart", authMiddleware, async (req, res) => {
  const { itemId, name, price, img, type } = req.body;

  let cart = await Cart.findOne({ user: req.user.id });
  if (!cart) {
    cart = await Cart.create({ user: req.user.id, items: [] });
  }

  const existing = cart.items.find(i => i.itemId === itemId);

  if (existing) {
    existing.qty += 1;
  } else {
    cart.items.push({
      itemId,
      name,
      price,
      img,
      type,
      qty: 1
    });
  }

  await cart.save();
  res.json(cart);
});


app.put("/api/cart/:itemId", authMiddleware, async (req, res) => {
  const { qty } = req.body;
  const { itemId } = req.params;
  try {
    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) return res.status(404).json({ error: "Cart not found" });

    const item = cart.items.find(i => i.itemId === itemId);
    if (!item) return res.status(404).json({ error: "Item not in cart" });

    if (qty <= 0) cart.items = cart.items.filter(i => i.itemId !== itemId);
    else item.qty = qty;

    await cart.save();
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/api/cart/:itemId", authMiddleware, async (req, res) => {
  const { itemId } = req.params;
  try {
    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) return res.status(404).json({ error: "Cart not found" });

    cart.items = cart.items.filter(i => i.itemId !== itemId);
    await cart.save();
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const bookingItemSchema = new mongoose.Schema({
  itemId: { type: String, required: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  qty: { type: Number, required: true },
  type: { type: String, enum: ["product", "package"], required: true }
});
const bookingSchema = new mongoose.Schema(
  {
    user: {type: mongoose.Schema.Types.ObjectId,ref: "User",required: true},
    items: {type: [bookingItemSchema],required: true},
    totalAmount: {type: Number,required: true},
    eventType: String,
    guests: Number,
    eventDate: Date,
    eventLocation: String,
    contactPhone: {type: String},
    notes: String,
    paymentStatus: {type: String,enum: ["unpaid", "paid"],default: "unpaid"},
    status: {type: String,enum: ["pending", "confirmed", "cancelled"],default: "pending"}
  },
  { timestamps: true }
);


const Booking = mongoose.model("Booking", bookingSchema);

// app.post("/api/bookings", authMiddleware, async (req, res) => {
//   try {
//     const userId = req.user.id;

//     // ✅ 1. FETCH CART FIRST
//     let cart = await Cart.findOne({ user: userId });

//     if (!cart || cart.items.length === 0) {
//       return res.status(400).json({ error: "Cart is empty" });
//     }

//     // ✅ 2. NORMALIZE ITEMS AFTER cart EXISTS
//     const normalizedItems = cart.items.map(item => {
//       if (typeof item === "string") {
//         throw new Error("Corrupted cart item (string found)");
//       }

//       return {
//         itemId: item.itemId,
//         name: item.name,
//         price: item.price,
//         qty: item.qty,
//         type: item.type
//       };
//     });

//     // ✅ 3. CALCULATE TOTAL
//     const totalAmount = normalizedItems.reduce(
//       (sum, i) => sum + i.price * i.qty,
//       0
//     );

//     // ✅ 4. CREATE BOOKING
//     const booking = await Booking.create({
//       user: userId,
//       items: normalizedItems,
//       totalAmount,
//       eventType: req.body.eventType,
//       guests: req.body.guests,
//       eventDate: req.body.eventDate,
//       eventLocation: req.body.eventLocation,
//       contactPhone: req.body.contactPhone,
//       notes: req.body.notes
//     });

//     // ✅ 5. CLEAR CART
//     cart.items = [];
//     await cart.save();

//     res.json({ success: true, booking });

//   } catch (err) {
//     console.error("BOOKING ERROR:", err.message);
//     res.status(500).json({ error: err.message });
//   }
// });
app.post("/api/bookings", authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;

    let items = [];
    let totalAmount = 0;
    let source = "unknown"; // for debugging

    // === CASE 1: DIRECT BOOKING (items sent in body) ===
    if (req.body.items && Array.isArray(req.body.items) && req.body.items.length > 0) {
      source = "direct";

      items = req.body.items.map(item => ({
        itemId: item.itemId || item._id,
        name: item.name || item.title,     // ← accept both name or title
        price: Number(item.price),
        qty: Number(item.qty || 1),
        type: item.type || "package",      // ← default to package for direct
      }));

      // Validate required fields
      for (const item of items) {
        if (!item.name) {
          return res.status(400).json({ error: "Item name is required" });
        }
        if (!["product", "package"].includes(item.type)) {
          return res.status(400).json({ error: `Invalid type: ${item.type}. Must be 'product' or 'package'` });
        }
      }

      totalAmount = items.reduce((sum, i) => sum + i.price * i.qty, 0);

    } 
    // === CASE 2: CART-BASED BOOKING (old way) ===
    else {
      source = "cart";

      const cart = await Cart.findOne({ user: userId });
      if (!cart || cart.items.length === 0) {
        return res.status(400).json({ error: "Cart is empty" });
      }

      items = cart.items.map(item => ({
        itemId: item.itemId,
        name: item.name,
        price: item.price,
        qty: item.qty,
        type: item.type
      }));

      totalAmount = items.reduce((sum, i) => sum + i.price * i.qty, 0);

      // Clear cart after successful normalization
      cart.items = [];
      await cart.save();
    }

    // === CREATE BOOKING (common for both) ===
    const booking = await Booking.create({
      user: userId,
      items,
      totalAmount,
      eventType: req.body.eventType,
      guests: req.body.guests,
      eventDate: req.body.eventDate ? new Date(req.body.eventDate) : null,
      eventTime: req.body.eventTime, // if you store separately
      eventLocation: req.body.eventLocation,
      contactPhone: req.body.contactPhone,
      notes: req.body.notes || "",
    });

    console.log(`Booking created from ${source} source`);
    res.json({ success: true, booking });

  } catch (err) {
    console.error("BOOKING ERROR:", err);
    res.status(500).json({ 
      error: "Failed to create booking", 
      details: err.message 
    });
  }
});

app.get("/api/orders/my", authMiddleware, async (req, res) => {
  try {
    const orders = await Booking.find({ user: req.user.id })
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/api/admin/dashboard", protect, adminOnly, async (req, res) => {
  try {
    const totalBookings = await Booking.countDocuments();

    const confirmedBookings = await Booking.countDocuments({
      status: "confirmed",
    });

    const pendingBookings = await Booking.countDocuments({
      status: "pending",
    });

    const revenueAgg = await Booking.aggregate([
      { $match: { status: "confirmed" } },
      { $group: { _id: null, total: { $sum: "$totalAmount" } } },
    ]);

    const recentBookings = await Booking.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      totalBookings,
      confirmedBookings,
      pendingBookings,
      totalRevenue: revenueAgg[0]?.total || 0,
      recentBookings,
    });
  } catch (err) {
    console.error("ADMIN DASHBOARD ERROR:", err);
    res.status(500).json({ message: "Dashboard fetch failed" });
  }
});

app.get("/api/admin/bookings", protect, adminOnly, async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: "Bookings fetch failed" });
  }
});

app.patch("/api/admin/bookings/:id/status", protect, adminOnly, async (req, res) => {
  const { status } = req.body;

  if (!["confirmed", "cancelled"].includes(status)) {
    return res.status(400).json({ message: "Invalid status" });
  }

  try {
    const updateData = { status };

    // 🔥 IMPORTANT BUSINESS RULE
    if (status === "confirmed") {
      updateData.paymentStatus = "paid";
    }

    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    res.json(booking);
  } catch (err) {
    console.error("STATUS UPDATE ERROR:", err);
    res.status(500).json({ message: "Status update failed" });
  }
});


// Routes

// Get logged-in user info
app.get("/me", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password"); // remove password
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch user" });
  }
});


export const sendEmail = async ({ to, subject, html }) => {
  try {
    console.log("📨 Preparing mail to:", to);

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const info = await transporter.sendMail({
      from: `"Venora Events" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html,
    });

    console.log("✅ EMAIL SENT:", info.response);
  } catch (err) {
    console.error("❌ EMAIL SEND FAILED:", err);
    throw err;
  }
};


const bookingReceiptTemplate = (booking) => {
  const itemsHtml = booking.items
    .map(
      item => `
        <tr>
          <td>${item.name}</td>
          <td>${item.qty}</td>
          <td>₹${item.price}</td>
          <td>₹${item.qty * item.price}</td>
        </tr>
      `
    )
    .join("");

  return `
    <h2>🎉 Booking Confirmed – Venora Events</h2>
    <p>Hi ${booking.user.name},</p>

    <p>Your booking has been <strong>confirmed</strong>.</p>

    <h3>Event Details</h3>
    <ul>
      <li><strong>Event:</strong> ${booking.eventType}</li>
      <li><strong>Date:</strong> ${new Date(booking.eventDate).toDateString()}</li>
      <li><strong>Location:</strong> ${booking.eventLocation}</li>
    </ul>

    <h3>Items</h3>
    <table border="1" cellpadding="6" cellspacing="0">
      <tr>
        <th>Item</th>
        <th>Qty</th>
        <th>Price</th>
        <th>Total</th>
      </tr>
      ${itemsHtml}
    </table>

    <h3>Total Amount: ₹${booking.totalAmount}</h3>

    <p>Thank you for choosing <strong>Venora Events</strong>.</p>
  `;
};

app.patch(
  "/api/admin/bookings/:id/status",
  protect,
  adminOnly,
  async (req, res) => {
    try {
      const { status } = req.body;

      const oldBooking = await Booking.findById(req.params.id);
      if (!oldBooking) {
        return res.status(404).json({ message: "Booking not found" });
      }

      if (oldBooking.status === status) {
        return res.json(oldBooking);
      }

      const updateData = { status };
      if (status === "confirmed") {
        updateData.paymentStatus = "paid";
      }

      const booking = await Booking.findByIdAndUpdate(
        req.params.id,
        updateData,
        { new: true }
      ).populate("user", "name email");

      console.log("BOOKING USER:", booking.user);
      console.log("USER EMAIL:", booking.user?.email);

      if (status === "confirmed" && booking.user?.email) {
        console.log("📧 Sending confirmation mail...");

        await sendEmail({
          to: booking.user.email,
          subject: "Venora Booking Confirmation 🎉",
          html: bookingReceiptTemplate(booking),
        });
      }

      res.json(booking);
    } catch (err) {
      console.error("CONFIRM ERROR:", err);
      res.status(500).json({ message: err.message });
    }
  }
);

const eventSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },
  title: String,
  description: String,
  includes: [String],
  price: Number,
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

const Event = mongoose.model("Event", eventSchema);

app.get("/api/events/:slug", async (req, res) => {
  const event = await Event.findOne({ slug: req.params.slug });

  if (!event) {
    return res.status(404).json({ message: "Event not found" });
  }

  res.json(event);
});

app.post("/api/events", async (req, res) => {
  try {
    const event = new Event(req.body);
    await event.save();
    res.status(201).json(event);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// test protected route
app.get("/admin", protect, adminOnly, (req, res) => {
  res.json({ message: "Welcome Admin" });
});

app.get("/api/packages/event/:eventType", async (req, res) => {
  const packages = await Package.find({
    eventType: req.params.eventType,
    isActive: true
  });

  if (!packages.length) {
    return res.status(404).json({ message: "No packages found" });
  }

  res.json(packages);
});
app.get("/api/packages/:id", async (req, res) => {
  try {
    const pkg = await Package.findById(req.params.id)
      .populate("services.serviceId");

    if (!pkg) {
      return res.status(404).json({ message: "Package not found" });
    }

    res.json(pkg);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

app.get("/event/:id", async (req, res) => {
  try {
    const event = await Package.findById(req.params.id);

    if (!event) {
      return res.status(404).json({ message: "Event not found" });
    }

    res.json(event);
  } catch (err) {
    res.status(500).json({ message: "Invalid ID or server error" });
  }
});
// server start

app.listen(4000, () => {
  console.log("Server started at 4000")
})