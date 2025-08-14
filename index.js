const { GoogleGenerativeAI } = require("@google/generative-ai")
require("dotenv").config()
const genAi = new GoogleGenerativeAI(process.env.API_KEY)
const model = genAi.getGenerativeModel({ model: "gemini-1.5-flash" })
const dbConnection = require('./dbConnection')
const conversations = require('./conversations.model');
const { Op } = require('sequelize');
var data = "";


const express = require('express')
const app = express()
app.use(express.json())
dbConnection.checkConnection()


var chat

/* app.post('/', async (req, res) => {
    try{
        const result = await model.generateContent(req.body.name);
        res.send(result.response.text())
    } catch(err) {
        res.send(err)
    }
}) */


app.post('/', async (req, res) => {
  try {
    const userMessage = req.body.name;
    const result = await chat.sendMessage(userMessage);
    const response = result.response.text();
    res.send(response);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error generating response");
  }
});

async function fetchData() {
  return await conversations.findAll({
    where: {
      user_id: { [Op.eq]: 1 }
    }
  })
}



fetchData().then(q => {
  data = JSON.parse(q[0]._previousDataValues.msgs)
  chat = model.startChat({
    history: [...data],
    generationConfig: {
      temperature: 0.7,
    },

  })
  console.log(q)
}).catch(
  err => console.log(err))


app.listen(2000, () => {
  console.log('listeig')
})