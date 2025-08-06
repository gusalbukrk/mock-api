const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

// Helper function to generate random delay between 5-10 seconds
function getRandomDelay(min = 1000, max = 9000) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Helper function to generate random ID between 0-1000
function getRandomId(delay) {
  return Math.floor(Math.random() * 1001); // 0 to 1000 inclusive
}

function runAfterRandomDelay(cb, delay) {
  return new Promise((res, rej) => {
    setTimeout(() => {
      res(cb());
    }, delay);
  });
}

const getTime = () => new Date().toTimeString().split(" GMT")[0];

// Mock API endpoint with simulated network delay
app.get("/:input", async (req, res) => {
  const { input } = req.params;

  const delay = getRandomDelay();

  console.log(`${getTime()} - Received: ${input}. Delay: ${delay}ms`);

  // Simulate network delay
  json = await runAfterRandomDelay(() => {
    const response = { input, output: input * 2 };
    console.log(`${getTime()} = Responding with:`, response);
    return response;
  }, delay);

  res.json(json);
});

// Start the server
app.listen(PORT, () => {
  console.log(`Mock API server is running on http://localhost:${PORT}`);
});
