// require('dotenv').config()
// const express = require('express')
// const cors = require('cors')
// const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
// const app = express()
// const port = process.env.PORT || 3000

// app.use(cors())
// app.use(express.json())



// // garden-m
// // 3BHsV1MZLHNYU3c5



// const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.w6vpek4.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;




// const client = new MongoClient(uri, {
//   serverApi: {
//     version: ServerApiVersion.v1,
//     strict: true,
//     deprecationErrors: true,
//   }
// });

// async function run() {
//   try {

//     await client.connect();


    


//     const collectionactive = client.db('activeUserDB').collection('user')
//     const tipscollection = client.db('tipsDB').collection('tips')



//     app.get('/user', async (req, res) => {
//   const result = await collectionactive
//     .find({ status: "Active" }) 
//     .limit(6)
//     .toArray();
//   res.send(result);
// });



//   //  app.get('/tips', async(req,res) => {
//   //     const result = await tipscollection
//   //     .find({availability: "Public"})
//   //     .limit(6)
//   //     .toArray()
//   //     res.send(result)
//   //  })
//    app.get('/tips', async(req,res) => {
//       const result = await tipscollection
//       .find()
//       .toArray()
//       res.send(result)
//    })


//      // Get all tips for specific user (new route)
//     app.get('/mytips', async(req,res) => {
//       const email = req.query.email
//       const query = {
//         $or: [
//           {availability: "Public"},
//           {ownerEmail: email}
//         ]
//       }
//       const result = await tipscollection
//         .find(query)
//         .toArray()
//       res.send(result)
//     })
   

//     app.get('/tips/:id', async(req, res) => {
//     const id = req.params.id;
//     const quary = {_id: new ObjectId(id)};
//     const result = await tipscollection.findOne(quary);
//     res.send(result);
//   })

  
   
 

//    app.post('/tips', async (req, res) => {
//     const tipsdata = req.body;
//     const result = await tipscollection.insertOne(tipsdata);
//     res.send(result)
//    })


//    app.delete('/tips/:id', async(req,res)=>{
//       const id = req.params.id;
//       const quary = {_id: new ObjectId(id)}
//       const result = await tipscollection.deleteOne(quary)
//       res.send(result)
//    })


//    app.put('/tips/:id', async(req, res)=>{
//     const id = req.params.id
//     const quary = {_id: new ObjectId(id)}
//     const updatedtips = req.body
//     const updatedoc = {
//       $set : updatedtips
//     }
//     const result = await tipscollection.updateOne(quary, updatedoc)
//     res.send(result)

//    })

 



//     // Send a ping to confirm a successful connection
//     await client.db("admin").command({ ping: 1 });
//     console.log("Pinged your deployment. You successfully connected to MongoDB!");
//   } finally {
//     // Ensures that the client will close when you finish/error
//     ////   }
// }
// run().catch(console.dir);








// app.get('/', (req, res) => {
//   res.send('Hello World!')
// })

// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`)
// })



// require('dotenv').config()
// const express = require('express')
// const cors = require('cors')
// const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
// const app = express()
// const port = process.env.PORT || 3000

// app.use(cors())
// app.use(express.json())

// // MongoDB Connection URI
// const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.w6vpek4.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// const client = new MongoClient(uri, {
//   serverApi: {
//     version: ServerApiVersion.v1,
//     strict: true,
//     deprecationErrors: true,
//   }
// });

// async function run() {
//   try {
//     await client.connect();

//     const collectionactive = client.db('activeUserDB').collection('user');
//     const tipscollection = client.db('tipsDB').collection('tips');

//     // ✅ Active Gardeners (optional)
//     app.get('/user', async (req, res) => {
//       const result = await collectionactive
//         .find({ status: "Active" })
//         .limit(6)
//         .toArray();
//       res.send(result);
//     });

//     // ✅ Browse Tips Page → Only Public Tips
//     app.get('/tips', async (req, res) => {
//       const result = await tipscollection
//         .find({ availability: "Public" })
//         .toArray();
//       res.send(result);
//     });

//     // ✅ My Tips Page → Only Logged-in User's All Tips (Public + Hidden)
//     app.get('/mytips', async (req, res) => {
//       const email = req.query.email;
//       if (!email) {
//         return res.status(400).send({ message: "Email is required" });
//       }
//       const result = await tipscollection
//         .find({ authorEmail: email })
//         .toArray();
//       res.send(result);
//     });

//     // ✅ Tip Details Page → Get single tip by ID
//     app.get('/tips/:id', async (req, res) => {
//       const id = req.params.id;
//       const query = { _id: new ObjectId(id) };
//       const result = await tipscollection.findOne(query);
//       res.send(result);
//     });

//     // ✅ Share a Garden Tip (Add Tip)
//     app.post('/tips', async (req, res) => {
//       const tipsdata = req.body;
//       const result = await tipscollection.insertOne(tipsdata);
//       res.send(result);
//     });

//     // ✅ Delete Tip
//     app.delete('/tips/:id', async (req, res) => {
//       const id = req.params.id;
//       const query = { _id: new ObjectId(id) };
//       const result = await tipscollection.deleteOne(query);
//       res.send(result);
//     });

//     // ✅ Update Tip
//     app.put('/tips/:id', async (req, res) => {
//       const id = req.params.id;
//       const query = { _id: new ObjectId(id) };
//       const updatedtips = req.body;
//       const updatedoc = { $set: updatedtips };
//       const result = await tipscollection.updateOne(query, updatedoc);
//       res.send(result);
//     });

//     // ✅ Test Endpoint
//     app.get('/', (req, res) => {
//       res.send('Hello Garden World! 🌱');
//     });

//     // ✅ MongoDB Connection Test
//     await client.db("admin").command({ ping: 1 });
//     console.log("✅ MongoDB Connected Successfully!");
//   } finally {
//     // Optionally close DB connection
//     ////   }
// }
// run().catch(console.dir);

// // Start server
// app.listen(port, () => {
//   console.log(`🚀 Server running at http://localhost:${port}`);
// });


// require('dotenv').config()
// const express = require('express')
// const cors = require('cors')
// const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb')

// const app = express()
// const port = process.env.PORT || 3000

// app.use(cors())
// app.use(express.json())

// const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASSWORD}@cluster0.w6vpek4.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`

// const client = new MongoClient(uri, {
//   serverApi: {
//     version: ServerApiVersion.v1,
//     strict: true,
//     deprecationErrors: true,
//   }
// })

// async function run() {
//   try {
//     await client.connect()

//     const collectionactive = client.db('activeUserDB').collection('user')
//     const tipscollection = client.db('tipsDB').collection('tips')

//     // Active Gardeners (limit 6)
//     app.get('/user', async (req, res) => {
//       try {
//         const result = await collectionactive.find({ status: "Active" }).limit(6).toArray()
//         res.send(result)
//       } catch (err) {
//         console.error(err)
//         res.status(500).send({ message: 'Failed to get active users' })
//       }
//     })

//     // Browse Tips - Filter by difficultyLevel (optional)
//     app.get('/tips', async (req, res) => {
//       try {
//         const difficulty = req.query.difficultyLevel
//         const query = { availability: "Public" }
//         if (difficulty) {
//           query.difficulty = difficulty
//         }
//         const result = await tipscollection.find(query).toArray()
//         res.send(result)
//       } catch (err) {
//         console.error(err)
//         res.status(500).send({ message: 'Failed to get tips' })
//       }
//     })

//     // My Tips - Get tips by author email (Public + Hidden)
//     app.get('/mytips', async (req, res) => {
//       try {
//         const email = req.query.email
//         if (!email) {
//           return res.status(400).send({ message: 'Email is required' })
//         }
//         const result = await tipscollection.find({ authorEmail: email }).toArray()
//         res.send(result)
//       } catch (err) {
//         console.error(err)
//         res.status(500).send({ message: 'Failed to get my tips' })
//       }
//     })

//     // Tip details by ID
//     app.get('/tips/:id', async (req, res) => {
//       try {
//         const id = req.params.id
//         if (!ObjectId.isValid(id)) {
//           return res.status(400).send({ message: 'Invalid tip ID' })
//         }
//         const tip = await tipscollection.findOne({ _id: new ObjectId(id) })
//         if (!tip) {
//           return res.status(404).send({ message: 'Tip not found' })
//         }
//         res.send(tip)
//       } catch (err) {
//         console.error(err)
//         res.status(500).send({ message: 'Failed to get tip details' })
//       }
//     })

//     // Add new tip
//     app.post('/tips', async (req, res) => {
//       try {
//         const tipData = req.body
//         if (!tipData.title || !tipData.authorEmail) {
//           return res.status(400).send({ message: 'Title and authorEmail are required' })
//         }
//         const result = await tipscollection.insertOne(tipData)
//         res.send(result)
//       } catch (err) {
//         console.error(err)
//         res.status(500).send({ message: 'Failed to add tip' })
//       }
//     })

//     // Delete tip by ID
//     app.delete('/tips/:id', async (req, res) => {
//       try {
//         const id = req.params.id
//         if (!ObjectId.isValid(id)) {
//           return res.status(400).send({ message: 'Invalid tip ID' })
//         }
//         const result = await tipscollection.deleteOne({ _id: new ObjectId(id) })
//         if (result.deletedCount === 0) {
//           return res.status(404).send({ message: 'Tip not found' })
//         }
//         res.send({ message: 'Tip deleted' })
//       } catch (err) {
//         console.error(err)
//         res.status(500).send({ message: 'Failed to delete tip' })
//       }
//     })

//     // Update tip by ID
//     app.put('/tips/:id', async (req, res) => {
//       try {
//         const id = req.params.id
//         if (!ObjectId.isValid(id)) {
//           return res.status(400).send({ message: 'Invalid tip ID' })
//         }
//         const updatedTip = req.body
//         const result = await tipscollection.updateOne(
//           { _id: new ObjectId(id) },
//           { $set: updatedTip }
//         )
//         if (result.matchedCount === 0) {
//           return res.status(404).send({ message: 'Tip not found' })
//         }
//         res.send({ message: 'Tip updated' })
//       } catch (err) {
//         console.error(err)
//         res.status(500).send({ message: 'Failed to update tip' })
//       }
//     })



//     // Test route
//     app.get('/', (req, res) => {
//       res.send('Hello Garden World! 🌱')
//     })

//     await client.db('admin').command({ ping: 1 })
//     console.log('MongoDB connected')
//   } catch (err) {
//     console.error('MongoDB connection error:', err)
//   }
// }

// run().catch(console.dir)

// app.listen(port, () => {
//   console.log(`Server running at http://localhost:${port}`)
// })





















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
    // await client.connect();

    const collectionactive = client.db('activeUserDB').collection('user');
    const tipscollection = client.db('tipsDB').collection('tips');

    // Active Gardeners (limit 6)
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


    // Browse Tips - Filter by difficultyLevel (optional)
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

    // My Tips - Get tips by author email (Public + Hidden)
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

    // Tip details by ID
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

    // Add new tip
    app.post('/tips', async (req, res) => {
      try {
        const tipData = req.body;
        if (!tipData.title || !tipData.authorEmail) {
          return res.status(400).send({ message: 'Title and authorEmail are required' });
        }
        // Initialize like count
        tipData.totalLiked = 0;
        const result = await tipscollection.insertOne(tipData);
        res.send(result);
      } catch (err) {
        console.error(err);
        res.status(500).send({ message: 'Failed to add tip' });
      }
    });

    // Delete tip by ID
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

    // Update tip by ID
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

    // Update like count by tip ID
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

    // Test route
    app.get('/', (req, res) => {
      res.send('Hello Garden World! 🌱');
    });

    // await client.db('admin').command({ ping: 1 });
    console.log('MongoDB connected');
  } catch (err) {
    console.error('MongoDB connection error:', err);
  }
}

run().catch(console.dir);

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});