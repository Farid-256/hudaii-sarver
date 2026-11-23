require('dotenv').config()
const express = require('express');
const cors = require('cors')
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');



const app = express()
const port = process.env.PORT || 5000
const uri = process.env.MONGODB_URI


app.use(cors())
app.use(express.json())

const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
})





async function run() {
    try {
        await client.connect()
        const database = client.db('hudaii')
        const postCollection = database.collection('posts')

        app.post('/api/posts', async(req, res) =>{
            const data = req.body
            const result = await postCollection.insertOne(data)
            res.send(result)
        })
       









        await client.db('admin').command({ ping: 1 })
        console.log("MongoDB connected successfully!");
    } finally {
        //await client.close();
    }
}
run().catch(console.dir);

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})