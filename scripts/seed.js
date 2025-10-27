// seed.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import Lodge from "../models/Lodge.js";
import User from "../models/User.js";
import Booking from "../models/Booking.js";
import bcrypt from "bcryptjs";

dotenv.config();

const lodges = [
  {
    name: "NAF Officers Mess & Suites, Abuja",
    description:
      "Luxurious lodge located at the heart of Abuja. Offers deluxe rooms, suites, and event halls with 24/7 security and fine dining.",
    base: "Abuja",
    pricePerNight: 25000,
    images: [
      "https://res.cloudinary.com/demo/image/upload/v1712370012/abuja-suite.jpg",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?q=80&w=1080",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1080",
    ],
  },
  {
    name: "NAF Base Guest House, Lagos",
    description:
      "Beautiful beachfront lodge for officers and guests in Lagos. Includes gym, restaurant, and pool access.",
    base: "Lagos",
    pricePerNight: 20000,
    images: [
      "https://images.unsplash.com/photo-1551776235-dde6d4829808?q=80&w=1080",
      "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?q=80&w=1080",
      "https://images.unsplash.com/photo-1590490350338-09c8d6c4dc2f?q=80&w=1080",
    ],
  },
  {
    name: "NAF Base Guest Lodge, Kaduna",
    description:
      "Serene accommodation located within the Air Force base in Kaduna. Ideal for conferences and family stays.",
    base: "Kaduna",
    pricePerNight: 18000,
    images: [
      "https://images.unsplash.com/photo-1613977257361-780b1d8d50f1?q=80&w=1080",
      "https://images.unsplash.com/photo-1600585154515-5c04a1d71e57?q=80&w=1080",
      "https://images.unsplash.com/photo-1613977257539-2a159b07f27b?q=80&w=1080",
    ],
  },
  {
    name: "NAF Transit Quarters, Port Harcourt",
    description:
      "Comfortable and secure rooms for short stays and official visits to the Port Harcourt base. Close to the Air Force Base main gate.",
    base: "Port Harcourt",
    pricePerNight: 15000,
    images: [
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1080",
      "https://images.unsplash.com/photo-1613977257545-7a98e1f6e8a1?q=80&w=1080",
      "https://images.unsplash.com/photo-1582719478175-d4951ccef36d?q=80&w=1080",
    ],
  },
];

const users = [
  {
    name: "Admin User",
    email: "admin@naflodge.ng",
    password: await bcrypt.hash("Admin123!", 10),
    role: "admin",
  },
  {
    name: "Flight Lt. Ibrahim Musa",
    email: "ibrahim.musa@naflodge.ng",
    password: await bcrypt.hash("Test1234", 10),
    role: "guest",
  },
  {
    name: "WO. Blessing James",
    email: "blessing.james@naflodge.ng",
    password: await bcrypt.hash("Test1234", 10),
    role: "guest",
  },
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    await Booking.deleteMany();
    await Lodge.deleteMany();
    await User.deleteMany();

    const createdUsers = await User.insertMany(users);
    const lodgesCreated = await Lodge.insertMany(lodges);

    await Booking.insertMany([
      {
        lodge: lodgesCreated[0]._id,
        user: createdUsers[1]._id,
        checkIn: new Date("2025-10-20"),
        checkOut: new Date("2025-10-23"),
        totalPrice: 75000,
        status: "confirmed",
      },
      {
        lodge: lodgesCreated[1]._id,
        user: createdUsers[2]._id,
        checkIn: new Date("2025-11-02"),
        checkOut: new Date("2025-11-04"),
        totalPrice: 40000,
        status: "pending",
      },
    ]);

    console.log("🌱 Database seeded successfully!");
    process.exit();
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

seedDatabase();
