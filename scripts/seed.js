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
    name: "NAF Conference Center, Abuja",
    base: "Abuja",
    description: "Located in the vibrant city of Abuja, Nigeria...",
    pricePerNight: 85000,
    phone: "08111777407",
    images: [
      "https://rnryhnnzzxwrlvpnxhcs.supabase.co/storage/v1/object/public/images/naf-conf-cntr-img1.jpg",
      "https://rnryhnnzzxwrlvpnxhcs.supabase.co/storage/v1/object/public/images/naf-conf-cntr-img3.jpg",
      "https://rnryhnnzzxwrlvpnxhcs.supabase.co/storage/v1/object/public/images/naf-conf-cntr-img2.jpg",
    ],
    googleMapUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3939.7320458972977!2d7.4221531750195915!3d9.088156790975555!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x104e7539a72ca54f%3A0x64723b3648f4aae1!2sNAF%20Conference%20Centre%20and%20Suites!5e0!3m2!1sen!2sng!4v1761734203384!5m2!1sen!2sng",
    address: "AHQ NAF Conference Centre & Suites, Kado, Abuja",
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
        lodge: lodgesCreated[0]._id,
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
