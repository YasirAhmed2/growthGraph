const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const growthController = require('./growth.controller');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Routes
app.post('/api/analyze', growthController.analyzeProfile);

app.get('/', (req, res) => {
  res.send('GrowthGraph AI API is running');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
