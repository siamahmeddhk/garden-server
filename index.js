require('dotenv').config()
const express = require('express')
const cors = require('cors')
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express()
const port = process.env.PORT || 3000

app.use(cors())
app.use(express.json())



// garden-m
// 3BHsV1MZLHNYU3c5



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

    await client.connect();


    


    const collectionactive = client.db('activeUserDB').collection('user')
    const tipscollection = client.db('tipsDB').collection('tips')



    app.get('/user', async (req, res) => {
  const result = await collectionactive
    .find({ status: "Active" }) 
    .limit(6)
    .toArray();
  res.send(result);
});



//  app.get('/tips', async(req,res) => {
//     const result = await tipscollection.find().toArray();
//     res.send(result);
//   })



   app.get('/tips', async(req,res) => {
      const result = await tipscollection
      .find({availability: "Public"})
      .limit(6)
      .toArray()
      res.send(result)
   })
   

    app.get('/tips/:id', async(req, res) => {
    const id = req.params.id;
    const quary = {_id: new ObjectId(id)};
    const result = await tipscollection.findOne(quary);
    res.send(result);
  })
   
 

   app.post('/tips', async (req, res) => {
    const tipsdata = req.body;
    const result = await tipscollection.insertOne(tipsdata);
    res.send(result)
   })


   app.delete('/tips/:id', async(req,res)=>{
      const id = req.params.id;
      const quary = {_id: new ObjectId(id)}
      const result = await tipscollection.deleteOne(quary)
      res.send(result)
   })


   app.put('/tips/:id', async(req, res)=>{
    const id = req.params.id
    const quary = {_id: new ObjectId(id)}
    const updatedtips = req.body
    const updatedoc = {
      $set : updatedtips
    }
    const result = await tipscollection.updateOne(quary, updatedoc)
    res.send(result)

   })

 

  


// app.put("/tips/:id", async (req, res) => {
//     const id = req.params.id;
//     const updatedData = req.body;
//     const result = await tipsCollection.updateOne(
//         { _id: new ObjectId(id) },
//         { $set: updatedData }
//     );
//     res.send(result);
// });





  //  app.get('/tips/:id', async(req,res)=>{
  //   const id = req.params.id;
  //   const quary = {_id : new ObjectId(id)}
  //   const result = await tipscollection.findOne(quary)
  //   res.send(result)
  //  })

   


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

