const db = require("../db");
const bcrypt = require("bcrypt");

async function seed() {
  try {
    // hash password once
    const hashedPassword = await bcrypt.hash("password123", 10);

    // insert demo user (ignore if already exists)
    await db("users")
      .insert({
        email: "demo@local",
        password: hashedPassword,
      })
      .onConflict("email")
      .ignore();

    // insert sample items
    await db("items")
      .insert([
        {
          title: "Laptop",
          category: "Electronics",
          price: 1000,
          description: "High performance laptop",
        },
        {
          title: "Headphones",
          category: "Accessories",
          price: 200,
          description: "Noise-cancelling headphones",
        },
        {
          title: "Shoes",
          category: "Fashion",
          price: 120,
          description: "Comfortable running shoes",
        },
      ])
      .onConflict("id")
      .ignore();

    console.log("✅ Seeding complete");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seeding failed:", err);
    process.exit(1);
  }
}

seed();

