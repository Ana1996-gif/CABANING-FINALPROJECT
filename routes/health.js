const express = require('express');
const router = express.Router();
//import model
const { Health } = require("../models");
//routes
//add new health
router.post('/new', async (req, res) => {
  try {
    //add new health
    const health = req.body; 
    await Health.create(health);
    res.status(200).send({
      message: "successfully created",
    });
  } catch (error) {
    res.status(500).send({
      message: "an error accured during adding new health",
      error,
    });
  }
});
//get all health
router.get('/', async (req, res) => {
  try {
    const listOfHealth = await Health.findAll();
    res.status(200).json(listOfHealth);
  } catch (error) {
    res.status(500).json({
      message: "An error occurred while retrieving Health data",
      error,
    });
  }
});
// update Health
router.put("/:id", async (req,res)=> {
  try{
    //ger the id 
    const id = req.params.id;
    const {bird_id,type_immunize} =req.body;
    const updateHealth = await Health.update (
      {
        bird_id,
        type_immunize:type_immunize,

      },
      {where:{id: id}}
    );
    res.status(200).send({
      message:"succesfully update",
      data: updateHealth,
    });
  }catch (error) {
  res.status(500).send({
    message:"an error accured when updating heatlh record",
    error,
  })
  }
});
//delet Transactuion
router.delete("/:id", async (req,res) => {
  try{
    const id =req.params.id;
    const delHealth = await Health. destroy({
      wher:{id:id},
    });
    res.status(200).send({
      message:"deleted sucssesfulluy",
      annotation: delHealth,
    });
  }catch (error) {
    res.status(500).send({
      message:"an error accured while deleting translation data",
      error,
    });
  }
});
module.exports = router;