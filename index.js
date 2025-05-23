const express = require('express')
const cors = require('cors')
require('dotenv').config()
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express()
const port = process.env.PORT || 3000

app.use(cors())
app.use(express.json())



// garden-m
// 3BHsV1MZLHNYU3c5



const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.w6vpek4.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// const uri = "mongodb+srv://DBgarden:If6kmlg6mSu9Kjcs@cluster0.w6vpek4.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();


    
    // const collectionusers = client.db('usersDB').collection('users')

    const collectionactive = client.db('activeUserDB').collection('user')
    const tipscollection = client.db('tipsDB').collection('tips')



    // app.get('/users', async(req, res) => {
    //     const result = await collectionusers.find({}).toArray()
    //     res.send(result)
    // })

//     app.post('/user', async (req, res) => {
//   const dummyUser = { name: 'John Doe', email: 'john@example.com' };
//   const result = await collectionactive.insertOne(dummyUser);
//   res.send(result);
// });

    // app.get('/user', async(req,res)=> {
    //   const result = await collectionactive.find().toArray()
    //   res.send(result)
    // })

    app.get('/user', async (req, res) => {
  const result = await collectionactive
    .find({ status: "Active" }) 
    .limit(6)
    .toArray();
  res.send(result);
});

     app.get('/user', async (req, res) => {
  const result = await collectionactive
    .find()
    .toArray();
  res.send(result);
});

app.get('/tips', async (req, res) => {
  const { difficultyLevel } = req.query;
  const filter = { availability: "Public" };

  if (difficultyLevel) {
    filter.difficulty = difficultyLevel;
  }

  const result = await tipscollection
    .find(filter)
    .limit(6)
    .toArray();
    
  res.send(result);
});

   app.post('/tips', async (req, res) => {
    const tipsdata = req.body;
    const result = await tipscollection.insertOne(tipsdata);
    res.send(result)
   })


   app.get('/tips', async(req,res) => {
      const result = await tipscollection
      .find({availability: "Public"})
      .limit(6)
      .toArray()
      res.send(result)
   })

   

   app.get('/tips/:id', async(req,res)=>{
    const id = req.params.id;
    const quary = {_id : new ObjectId(id)}
    const result = await tipscollection.findOne(quary)
    res.send(result)
   })

   


    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);








app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
