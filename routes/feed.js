const express = require('express');
const router = express.Router();
//import model
const { Feed } = require("../models");
//routes
//add new feed
router.post('/new', async (req, res) => {
  try {
    //add new feed
    const feed = req.body; 
    await Feed.create(feed);
    res.status(200).send({
      message: "successfully created",
    });
  } catch (error) {
    res.status(500).send({
      message: "an error accured during adding new feed",
      error,
    });
  }
});
//get all feed
router.get('/', async (req, res) => {
  try {
    const listOfFeed = await Feed.findAll();
    res.status(200).json(listOfFeed);
  } catch (error) {
    res.status(500).json({
      message: "An error occurred while retrieving Feed data",
      error,
    });
  }
});
// update Feed
router.put("/:id", async (req,res)=> {
  try{
    //ger the id 
    const id = req.params.id;
    const {bird_id,feed_type,feed_date} =req.body;
    const updateFeed = await Feed.update (
      {
        bird_id,
       feed_type:feed_type,
       feed_date:feed_date,

      },
      {where:{id: id}}
    );
    res.status(200).send({
      message:"succesfully update",
      data: updateFeed,
    });
  }catch (error) {
  res.status(500).send({
    message:"an error accured when updating Feed record",
    error,
  })
  }
});
//delet Transactuion
router.delete("/:id", async (req,res) => {
  try{
    const id =req.params.id;
    const delFeed = await Feed. destroy({
      wher:{id:id},
    });
    res.status(200).send({
      message:"deleted sucssesfulluy",
      annotation: delFeed,
    });
  }catch (error) {
    res.status(500).send({
      message:"an error accured while deleting translation data",
      error,
    });
  }
});
module.exports = router;