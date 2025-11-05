const express = require('express');
const router = express.Router();
//import model
const { User } = require("../models");
//routes
//add new user
router.post('/new', async (req, res) => {
  try {
    //add new user
    const user = req.body; 
    await User.create(user);
    res.status(200).send({
      message: "successfully created",
    });
  } catch (error) {
    res.status(500).send({
      message: "an error accured during adding new user",
      error,
    });
  }
});
//get all user
router.get('/', async (req, res) => {
  try {
    const listOfUser = await User.findAll();
    res.status(200).json(listOfUser);
  } catch (error) {
    res.status(500).json({
      message: "An error occurred while retrieving User data",
      error,
    });
  }
});
// update User
router.put("/:id", async (req,res)=> {
  try{
    //ger the id 
    const id = req.params.id;
    const {username,password,role} =req.body;
    const updateUser = await User.update(
      {
        username:username,
        password:password,
        role:role,
      },
      {where:{id: id}}
    );
    res.status(200).send({
      message:"succesfully update",
      data: updateUser,
    });
  }catch (error) {
  res.status(500).send({
    message:"an error accured when updating user record",
    error,
  })
  }
});
//delet Transactuion
router.delete("/:id", async (req,res) => {
  try{
    const id =req.params.id;
    const delUser = await User. destroy({
      wher:{id:id},
    });
    res.status(200).send({
      message:"deleted sucssesfulluy",
      annotation: delUser,
    });
  }catch (error) {
    res.status(500).send({
      message:"an error accured while deleting translation data",
      error,
    });
  }
});
module.exports = router;