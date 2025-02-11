// const express = require('express')
// const dotenv = require('dotenv')
// const { MongoClient } = require('mongodb');
// const bodyparser = require('body-parser')

// dotenv.config()

// // Connection URL
// const url = 'mongodb://localhost:27017';
// const client = new MongoClient(url);

// // Database Name
// const dbName = 'passop';
// const app = express()
// const port = 3000
// app.use(bodyparser.json)

// client.connect();

// // Get all the passwords
// app.get('/', async (req, res) => {
//   const db = client.db(dbName);
//   const collection = db.collection('passwords');
//   const findResult = await collection.find({}).toArray();
//   res.json(findResult)
// })

// // Save all the passwords
// app.post('/', async (req, res) => {
//   const password = req.body
//   const db = client.db(dbName);
//   const collection = db.collection('passwords');
//   const findResult = await collection.insertOne(password);
//   res.send({success: true, result: findResult})
// })

// // Delete a password
// app.delete('/', async (req, res) => {
//   const password = req.body
//   const db = client.db(dbName);
//   const collection = db.collection('passwords');
//   const findResult = await collection.deleteOne(password);
//   res.send({success: true, result: findResult})
// })

// app.listen(port, () => {
//   console.log(`Example app listening on port http://localhost:${port}`)
// })










const express = require('express');
const dotenv = require('dotenv');
const { MongoClient } = require('mongodb');
const bodyParser = require('body-parser');

dotenv.config();

// Connection URL from environment variable
const url = process.env.MONGODB_URI || 'mongodb://localhost:27017';
const client = new MongoClient(url);

// Database Name
const dbName = 'passop';
const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());

// Connect to MongoDB
client.connect().then(() => {
  console.log('Connected to MongoDB');
}).catch(err => {
  console.error('Failed to connect to MongoDB:', err);
});

// Get all the passwords
app.get('/', async (req, res) => {
  try {
    const db = client.db(dbName);
    const collection = db.collection('passwords');
    const findResult = await collection.find({}).toArray();
    res.json(findResult);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch passwords' });
  }
});

// Save a password
app.post('/passwords', async (req, res) => {
  try {
    const password = req.body;
    const db = client.db(dbName);
    const collection = db.collection('documents');
    const insertResult = await collection.insertOne(password);
    res.send({ success: true, result: insertResult });
  } catch (error) {
    res.status(500).json({ error: 'Failed to save password' });
  }
});

// Delete a password
app.delete('/', async (req, res) => {
  try {
    const password = req.body;
    const db = client.db(dbName);
    const collection = db.collection('passwords');
    const deleteResult = await collection.deleteOne(password);
    res.send({ success: true, result: deleteResult });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete password' });
  }
});

// Graceful shutdown
process.on('SIGINT', () => {
  client.close().then(() => {
    console.log('MongoDB connection closed');
    process.exit(0);
  });
});

// Start server
app.listen(port, () => {
  console.log(`App listening at http://localhost:${port}`);
});
