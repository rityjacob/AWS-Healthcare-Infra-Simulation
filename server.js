// server.js
const app = require("./app"); // Import from app.js
const PORT = process.env.PORT || 3000;

// Start server
// const PORT = process.env.PORT || 3000;
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

// Handle 404
app.use((req, res) => {
  res.status(404).send("Route Not Found");
});
