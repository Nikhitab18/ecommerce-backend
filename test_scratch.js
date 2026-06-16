require("dotenv").config();
const app = require("./src/app");
const { connectDB, getDB } = require("./src/config/db");
const { ObjectId } = require("mongodb");

const PORT = 3333;
const BASE_URL = `http://localhost:${PORT}`;

const runTests = async () => {
  console.log("Connecting to Database...");
  try {
    await connectDB();
  } catch (error) {
    console.error("Database connection failed. Please ensure MongoDB is running locally at localhost:27017.", error);
    process.exit(1);
  }
  
  const db = getDB();

  // Clear test data collections to prevent pollution
  await db.collection("users").deleteMany({});
  await db.collection("products").deleteMany({});
  await db.collection("orders").deleteMany({});

  const server = app.listen(PORT, async () => {
    console.log(`Test server running on port ${PORT}`);
    try {
      // 1. Create a User
      console.log("\n--- Testing User CRUD ---");
      const userRes = await fetch(`${BASE_URL}/users`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "John Doe",
          email: "john@example.com",
          phone: "1234567890",
          address: "123 Main St"
        })
      });
      const userJson = await userRes.json();
      console.log("Create User response:", userJson);
      const userId = userJson.insertedId;
      if (!userId) throw new Error("Failed to create user");

      // Get all Users
      const usersRes = await fetch(`${BASE_URL}/users`);
      console.log("Get all Users status:", usersRes.status, await usersRes.json());

      // Get User by ID
      const getUserRes = await fetch(`${BASE_URL}/users/${userId}`);
      const userObj = await getUserRes.json();
      console.log("Get User by ID response:", userObj);

      // Update User
      const updateUserRes = await fetch(`${BASE_URL}/users/${userId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "John Doe Updated",
          email: "john.updated@example.com",
          phone: "0987654321",
          address: "456 Side St"
        })
      });
      console.log("Update User response:", await updateUserRes.json());

      // 2. Create a Product
      console.log("\n--- Testing Product CRUD ---");
      const productRes = await fetch(`${BASE_URL}/products`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Laptop",
          price: 999.99,
          category: "Electronics",
          stock: 50,
          description: "High performance laptop"
        })
      });
      const productJson = await productRes.json();
      console.log("Create Product response:", productJson);
      const productId = productJson.insertedId;
      if (!productId) throw new Error("Failed to create product");

      // Get all Products
      const productsRes = await fetch(`${BASE_URL}/products`);
      console.log("Get all Products status:", productsRes.status, await productsRes.json());

      // Get Product by ID
      const getProductRes = await fetch(`${BASE_URL}/products/${productId}`);
      console.log("Get Product by ID response:", await getProductRes.json());

      // Update Product
      const updateProductRes = await fetch(`${BASE_URL}/products/${productId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Laptop Pro",
          price: 1099.99,
          category: "Electronics",
          stock: 45,
          description: "Even higher performance laptop"
        })
      });
      console.log("Update Product response:", await updateProductRes.json());

      // 3. Create an Order
      console.log("\n--- Testing Order CRUD & Validation ---");
      
      // Validation Case 1: Non-existent User
      const fakeUserId = new ObjectId().toString();
      const badOrderRes1 = await fetch(`${BASE_URL}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: fakeUserId,
          productId: productId,
          quantity: 2
        })
      });
      console.log("Order with fake user status (expected 400):", badOrderRes1.status, await badOrderRes1.json());

      // Validation Case 2: Non-existent Product
      const fakeProductId = new ObjectId().toString();
      const badOrderRes2 = await fetch(`${BASE_URL}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: userId,
          productId: fakeProductId,
          quantity: 2
        })
      });
      console.log("Order with fake product status (expected 400):", badOrderRes2.status, await badOrderRes2.json());

      // Success Case: Valid Order
      const orderRes = await fetch(`${BASE_URL}/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: userId,
          productId: productId,
          quantity: 3
        })
      });
      const orderJson = await orderRes.json();
      console.log("Create Order response:", orderJson);
      const orderId = orderJson.insertedId;
      if (!orderId) throw new Error("Failed to create order");

      // Get all Orders
      const ordersRes = await fetch(`${BASE_URL}/orders`);
      console.log("Get all Orders status:", ordersRes.status, await ordersRes.json());

      // Get Order by ID
      const getOrderRes = await fetch(`${BASE_URL}/orders/${orderId}`);
      console.log("Get Order by ID response:", await getOrderRes.json());

      // Delete Order
      const deleteOrderRes = await fetch(`${BASE_URL}/orders/${orderId}`, {
        method: "DELETE"
      });
      console.log("Delete Order response:", await deleteOrderRes.json());

      // Cleanup remaining test entries
      console.log("\n--- Cleanup ---");
      const deleteUserRes = await fetch(`${BASE_URL}/users/${userId}`, { method: "DELETE" });
      console.log("Delete User response:", await deleteUserRes.json());

      const deleteProductRes = await fetch(`${BASE_URL}/products/${productId}`, { method: "DELETE" });
      console.log("Delete Product response:", await deleteProductRes.json());

      console.log("\nAll tests completed successfully!");
    } catch (err) {
      console.error("Test failed:", err);
    } finally {
      server.close(() => {
        console.log("Server closed");
        process.exit(0);
      });
    }
  });
};

runTests();
