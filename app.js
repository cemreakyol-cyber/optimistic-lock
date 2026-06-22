const express = require("express");
const sequelize = require("./config/database");
const Product = require("./models/Product");
const { withSqliteForeignKeysOff } = require("sequelize/lib/dialects/sqlite/sqlite-utils");

const app = express();

app.use(express.json());

sequelize
  .authenticate()
  .then(() => {
    console.log("Database connected");
  })
  .catch((err) => {
    console.error("Connection error:", err);
  });

sequelize.sync();

app.get("/", (req, res) => {
  res.send("Optimistic Lock Project Running");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
app.post("/products", async (req, res) => {
  try {
    const product = await Product.create({
      name: req.body.name,
      stock: req.body.stock,
    });

    res.json(product);
  } catch (error) {
    res.status(500).json(error);
  }
});
app.get("/products", async (req, res) => {
  try {
    const products = await Product.findAll();
    res.json(products);
  } catch (error) {
    res.status(500).json(error);
  }
});
const redis = require("redis");

const client = redis.createClient({
  url: "redis://localhost:6379",
});

async function testRedis() {
  try {
    await client.connect();
    console.log("Valkey bağlantısı başarılı!");

    await client.set("message", "Merhaba Valkey!");

    const value = await client.get("message");
    console.log("Kaydedilen veri:", value);

    await client.quit();
  } catch (err) {
    console.error(err);
  }
}

testRedis();
