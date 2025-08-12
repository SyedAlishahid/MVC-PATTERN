const express = require('express');
const dotenv = require('dotenv');
const ProductRoute = require('./router/route');
const connectDB = require('./config/db');

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Connect to DB
connectDB();

app.get('/', (req, res) => {
    res.send("This is root page!");
});

app.use('/api', ProductRoute);

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
