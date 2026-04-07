import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import cors from "cors";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import { JSONFilePreset } from 'lowdb/node';

const PORT = 3000;
const JWT_SECRET = process.env.JWT_SECRET || "waste-to-money-secret-key";

async function startServer() {
  const app = express();
  app.use(express.json());
  app.use(cors());

  // Database Initialization
  const defaultData = { 
    users: [
      {
        id: "seed-user-1",
        email: "seller@example.com",
        password: await bcrypt.hash("password123", 10),
        name: "Eco Seller",
        role: "seller",
        location: { lat: 12.9716, lng: 77.5946, address: "MG Road, Bangalore" },
        rating: 5,
        transactionsCount: 20,
        verified: true
      },
      {
        id: "seed-user-2",
        email: "buyer@example.com",
        password: await bcrypt.hash("password123", 10),
        name: "Green Buyer",
        role: "buyer",
        location: { lat: 12.9352, lng: 77.6245, address: "Koramangala, Bangalore" },
        rating: 4.8,
        transactionsCount: 10,
        verified: true
      }
    ], 
    products: [
    ], 
    bids: [], 
    transactions: [], 
    schedules: [] 
  };
  const db = await JSONFilePreset('db.json', defaultData);

  // --- Middleware ---
  const authenticateToken = (req: any, res: any, next: any) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.sendStatus(401);

    jwt.verify(token, JWT_SECRET, (err: any, user: any) => {
      if (err) return res.sendStatus(403);
      req.user = user;
      next();
    });
  };

  // --- Auth Routes ---
  app.post("/api/auth/register", async (req, res) => {
    const { email, password, name, role, location } = req.body;
    const existingUser = db.data.users.find(u => u.email === email);
    if (existingUser) return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
      id: Date.now().toString(),
      email,
      password: hashedPassword,
      name,
      role, // 'buyer', 'seller', 'hybrid'
      location, // { lat, lng }
      rating: 5,
      transactionsCount: 0,
      verified: true // Auto-verify for MVP
    };

    db.data.users.push(newUser);
    await db.write();
    res.status(201).json({ message: "User registered" });
  });

  app.post("/api/auth/login", async (req, res) => {
    const { email, password } = req.body;
    const user = db.data.users.find(u => u.email === email);
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET);
    res.json({ token, user: { id: user.id, name: user.name, role: user.role, transactionsCount: user.transactionsCount, location: user.location } });
  });

  // --- Product Routes ---
  app.get("/api/products", (req, res) => {
    const productsWithBids = db.data.products.map(p => {
      const productBids = db.data.bids.filter(b => b.productId === p.id);
      const highestBid = productBids.length > 0 ? Math.max(...productBids.map(b => b.amount)) : p.minPrice;
      return { ...p, highestBid, bidCount: productBids.length };
    });
    res.json(productsWithBids);
  });

  app.post("/api/products", authenticateToken, async (req: any, res: any) => {
    const product = {
      ...req.body,
      id: Date.now().toString(),
      sellerId: req.user.id,
      status: 'active',
      createdAt: new Date().toISOString()
    };
    db.data.products.push(product);
    await db.write();
    res.status(201).json(product);
  });

  // --- Bidding Routes ---
  app.post("/api/bids", authenticateToken, async (req: any, res: any) => {
    const { productId, amount } = req.body;
    const product = db.data.products.find(p => p.id === productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const productBids = db.data.bids.filter(b => b.productId === productId);
    const highestBid = productBids.length > 0 ? Math.max(...productBids.map(b => b.amount)) : product.minPrice;

    // Minimum increment rule (e.g., 5% or fixed $1)
    const minIncrement = 1;
    if (amount < highestBid + minIncrement) {
      return res.status(400).json({ message: `Bid must be at least ${highestBid + minIncrement}` });
    }

    const newBid = {
      id: Date.now().toString(),
      productId,
      buyerId: req.user.id,
      amount,
      timestamp: new Date().toISOString()
    };

    db.data.bids.push(newBid);
    await db.write();
    res.status(201).json(newBid);
  });

  // --- Transaction & Reward Routes ---
  app.post("/api/transactions/complete", authenticateToken, async (req: any, res: any) => {
    const { productId, buyerId, amount, paymentMethod } = req.body;
    
    const transaction = {
      id: Date.now().toString(),
      productId,
      sellerId: req.user.id,
      buyerId,
      amount,
      paymentMethod,
      status: 'completed',
      timestamp: new Date().toISOString()
    };

    db.data.transactions.push(transaction);
    
    // Update user transaction counts
    const seller = db.data.users.find(u => u.id === req.user.id);
    const buyer = db.data.users.find(u => u.id === buyerId);
    if (seller) seller.transactionsCount++;
    if (buyer) buyer.transactionsCount++;

    // Close product
    const product = db.data.products.find(p => p.id === productId);
    if (product) product.status = 'sold';

    await db.write();
    res.status(201).json(transaction);
  });

  // --- Vite Middleware ---
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
