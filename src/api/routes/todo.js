const express = require("express");
const router = express.Router();

const {
  getAllToDoList,
  postToDo,
  deleteToDo,
  updateTodo,
} = require("../controllers/todo_Controller");

router
  .route("/")
  .get(getAllToDoList)
  .post(postToDo)
  .delete(deleteToDo)
  .put(updateTodo);

module.exports = router;
