const express = require('express');
const app = express();
const port = 3005;
const db = require('./models');
const cors = require('cors');

// Routers
const userRouter = require("./routes/user");
const salesRouter = require("./routes/sales");
const healthRouter = require("./routes/health");
const feedRouter = require("./routes/feed");
const birdRouter = require("./routes/bird");

// Middleware
app.use(cors()); // Fix here
app.use(express.json());

// Routes
app.use('/api/user', userRouter);
app.use('/api/sales', salesRouter);
app.use('/api/health', healthRouter);
app.use('/api/feed', feedRouter);
app.use('/api/bird', birdRouter);

// Default route
app.get('/', (req, res) => {
  res.send('Poultry Farm Tracker API is running...');
});

// Sync DB and start server
db.sequelize.sync().then(() => {
  app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
  });
}).catch((err) => {
  console.error("Error syncing database:", err);
});   
