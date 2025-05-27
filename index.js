



require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.w6vpek4.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
  

    const collectionactive = client.db('activeUserDB').collection('user');
    const tipscollection = client.db('tipsDB').collection('tips');

   
    app.get('/user', async (req, res) => {
      try {
        const result = await collectionactive.find({ status: "Active" }).limit(6).toArray();
        res.send(result);
      } catch (err) {
        console.error(err);
        res.status(500).send({ message: 'Failed to get active users' });
      }
    });

    app.get('/topuser', async(req,res)=> {
     const result = await collectionactive
      .find({})
      .sort({ totalSharedTips: -1 }) 
      .limit(3) 
      .toArray();

    res.send(result[0]);
    })


    app.get('/alluser', async (req, res) => {
      try {
        const result = await collectionactive.find().toArray();
        res.send(result);
      } catch (err) {
        console.error(err);
        res.status(500).send({ message: 'Failed to get active users' });
      }
    });


    
    app.get('/tips', async (req, res) => {
      try {
        const difficulty = req.query.difficultyLevel;
        const query = { availability: "Public" };
        if (difficulty) {
          query.difficulty = difficulty;
        }
        const result = await tipscollection.find(query).toArray();
        res.send(result);
      } catch (err) {
        console.error(err);
        res.status(500).send({ message: 'Failed to get tips' });
      }
    });

   
    app.get('/mytips', async (req, res) => {
      try {
        const email = req.query.email;
        if (!email) {
          return res.status(400).send({ message: 'Email is required' });
        }
        const result = await tipscollection.find({ authorEmail: email }).toArray();
        res.send(result);
      } catch (err) {
        console.error(err);
        res.status(500).send({ message: 'Failed to get my tips' });
      }
    });


    
    app.get('/trandtips', async (req, res) => {
      try {
        const result = await tipscollection.find().limit(6).toArray();
        res.send(result);
      } catch (err) {
        console.error(err);
        res.status(500).send({ message: 'Failed to get active users' });
      }
    });

   
    app.get('/tips/:id', async (req, res) => {
      try {
        const id = req.params.id;
        if (!ObjectId.isValid(id)) {
          return res.status(400).send({ message: 'Invalid tip ID' });
        }
        const tip = await tipscollection.findOne({ _id: new ObjectId(id) });
        if (!tip) {
          return res.status(404).send({ message: 'Tip not found' });
        }
        res.send(tip);
      } catch (err) {
        console.error(err);
        res.status(500).send({ message: 'Failed to get tip details' });
      }
    });

 
    app.post('/tips', async (req, res) => {
      try {
        const tipData = req.body;
        if (!tipData.title || !tipData.authorEmail) {
          return res.status(400).send({ message: 'Title and authorEmail are required' });
        }
     
        tipData.totalLiked = 0;
        const result = await tipscollection.insertOne(tipData);
        res.send(result);
      } catch (err) {
        console.error(err);
        res.status(500).send({ message: 'Failed to add tip' });
      }
    });

   
    app.delete('/tips/:id', async (req, res) => {
      try {
        const id = req.params.id;
        if (!ObjectId.isValid(id)) {
          return res.status(400).send({ message: 'Invalid tip ID' });
        }
        const result = await tipscollection.deleteOne({ _id: new ObjectId(id) });
        if (result.deletedCount === 0) {
          return res.status(404).send({ message: 'Tip not found' });
        }
        res.send({ message: 'Tip deleted' });
      } catch (err) {
        console.error(err);
        res.status(500).send({ message: 'Failed to delete tip' });
      }
    });

 
    app.put('/tips/:id', async (req, res) => {
      try {
        const id = req.params.id;
        if (!ObjectId.isValid(id)) {
          return res.status(400).send({ message: 'Invalid tip ID' });
        }
        const updatedTip = req.body;
        const result = await tipscollection.updateOne(
          { _id: new ObjectId(id) },
          { $set: updatedTip }
        );
        if (result.matchedCount === 0) {
          return res.status(404).send({ message: 'Tip not found' });
        }
        res.send({ message: 'Tip updated' });
      } catch (err) {
        console.error(err);
        res.status(500).send({ message: 'Failed to update tip' });
      }
    });

   
    app.patch('/tips/:id', async (req, res) => {
      try {
        const id = req.params.id;
        if (!ObjectId.isValid(id)) {
          return res.status(400).send({ message: 'Invalid tip ID' });
        }
        
        const { totalLiked } = req.body;
        if (typeof totalLiked !== 'number') {
          return res.status(400).send({ message: 'totalLiked must be a number' });
        }

        const result = await tipscollection.updateOne(
          { _id: new ObjectId(id) },
          { $set: { totalLiked } }
        );

        if (result.matchedCount === 0) {
          return res.status(404).send({ message: 'Tip not found' });
        }

        res.send({ message: 'Like count updated', totalLiked });
      } catch (err) {
        console.error(err);
        res.status(500).send({ message: 'Failed to update like count' });
      }
    });

   
    app.get('/', (req, res) => {
      res.send('Hello Garden World! 🌱');
    });

   
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error:', err);
  }
}

run().catch(console.dir);

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});