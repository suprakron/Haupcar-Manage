const express = require('express');
const cors = require('cors');
const carsRouter = require('./src/routes/car');
const db = require('./src/models/car');

const app = express();
const port = 5001;

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    console.log('Received request on /');
    res.send('Server is running!');
});

app.use('/cars', carsRouter);

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
