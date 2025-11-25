const express = require('express');
const { MongoClient } = require('mongodb');

const app = express();
app.use(express.json());

const url = process.env.MONGO_URL || 'mongodb://mongo:27017';
const client = new MongoClient(url);

app.post('/save', async (req, res) => {
  await client.connect();
  const db = client.db('testdb');
  await db.collection('users').insertOne(req.body);
  res.send('Saved');
});

app.get('/list', async (req, res) => {
  await client.connect();
  const db = client.db('testdb');
  const docs = await db.collection('users').find().toArray();
  res.json(docs);
});

app.listen(3000, () => console.log('Node app listening on 3000'));
