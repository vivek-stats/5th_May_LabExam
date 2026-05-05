require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const shortid = require("shortid");
const Url = require("./models/Url");

const app = express();
app.use(express.json());


mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("DB Connected ✅"))
  .catch(err => console.log(err));


app.get("/", (req, res) => {
  res.send("URL Shortener Running");
});


app.post("/shorten", async (req, res) => {
  const { originalUrl } = req.body;

  const shortId = require("shortid").generate();

  const newUrl = new Url({
    originalUrl,
    shortId
  });

  await newUrl.save();

  res.json({
    shortUrl: `${process.env.BASE_URL}/${shortId}`
  });
});


app.get("/:id", async (req, res) => {
  const url = await Url.findOne({ shortId: req.params.id });

  if (url) {
    return res.redirect(url.originalUrl);
  } else {
    res.send("Not found");
  }
});


app.listen(process.env.PORT, () => {
  console.log(`Server running on ${process.env.BASE_URL}`);
});