import app from "./app.js";

// ✅ fallback port
const PORT = process.env.PORT || 5000;

// ✅ start server
app.listen(PORT, () => {
  console.log(`🚀 SERVER HAS STARTED AT PORT ${PORT}`);
});