const express = require('express');
const router = express.Router();
//import model
const { Bird } = require("../models");
//routes
//add new bird
router.post('/new', async (req, res) => {
  try {
    //add new bird
    const bird= req.body; 
    await Bird.create(bird);
    res.status(200).send({
      message: "successfully created",
    });
  } catch (error) {
    res.status(500).send({
      message: "an error accured during adding new bird",
      error,
    });
  }
});
//get all bird
router.get('/', async (req, res) => {
  try {
    const listOfBird = await Bird.findAll();
    res.status(200).json(listOfBird);
  } catch (error) {
    res.status(500).json({
      message: "An error occurred while retrieving Bird data",
      error,
    });
  }
});
// update Bird
router.put("/:id", async (req,res)=> {
  try{
    //ger the id 
    const id = req.params.id;
    const {tagbatch,birthdate,type_broiler,status} =req.body;
    const updateBird = await Bird.update(
      {
        tagbatch:tagbatch,
        birthdate:birthdate,
        type_broiler:type_broiler,
        status:status,
      },
      {where:{id: id}}
    );
    res.status(200).send({
      message:"succesfully update",
      data: updateBird,
    });
  }catch (error) {
  res.status(500).send({
    message:"an error accured when updating bird record",
    error,
  })
  }
});
//delet Transactuion
router.delete("/:id", async (req,res) => {
  try{
    const id =req.params.id;
    const delBird = await Bird. destroy({
      wher:{id:id},
    });
    res.status(200).send({
      message:"deleted sucssesfulluy",
      annotation: delBird,
    });
  }catch (error) {
    res.status(500).send({
      message:"an error accured while deleting translation data",
      error,
    });
  }
});
module.exports = router;