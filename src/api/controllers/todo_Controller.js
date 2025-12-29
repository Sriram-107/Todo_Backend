const { db } = require("../../database/client");
const sql = require("mssql");

const getAllToDoList = async (req, res) => {
  try {
    const { todo_date } = req.query;
    console.log(todo_date);
    const request = new req.db.Request();
    request.input("todo_date", sql.Date, todo_date);
    const queryText = `SELECT * FROM dbo.TodoList WHERE CAST(todo_date AS DATE) = @todo_date`;
    const result = await request.query(queryText);
    // console.log(result);
    return res.status(200).json(result.recordset);
  } catch (error) {
    console.log(error);
    return res.status(500).send("Error on Server Side" + `${error}`);
  }
};

const postToDo = async (req, res) => {
  if (!req.body || !req.body?.title) {
    return res.status(400).json({ message: "Request body is incorrect" });
  }
  console.log(req.body);

  try {
    const { title, description } = req.body;
    const request = new req.db.Request(); // From your middleware
    request.input("title", sql.VarChar(255), req.body.title);
    request.input("description", sql.VarChar(500), req.body.description || "");

    await request.query(`
      INSERT INTO dbo.TodoList (title, description) 
      VALUES (@title, @description)
    `);
    return res.status(201).json({ message: "Todo successfully added" });
  } catch (error) {
    console.log(error);
    res.status(500).send("Error on Server Side" + `${error}`);
  }
};

const deleteToDo = async (req, res) => {
  if (!req.body || !req.body?.todo_id) {
    return res.status(400).json("Error 400 request body is incorrect");
  }
  try {
    const todo_id = req.body.todo_id;
    const queryText = `DELETE FROM dbo.TodoList where todo_id=${todo_id};`;
    await req.db.query(queryText);
    return res.status(204).json({ message: "Successfully Deleted" });
  } catch (error) {
    console.log(error);
    res.status(500).send("Error on Server Side" + `${error}`);
  }
};

const updateTodo = async (req, res) => {
  console.log(req.body);

  const { todo_id, title = "", description = "", isCompleted } = req.body;

  if (!todo_id || todo_id === null) {
    return res.status(400).json({ message: "todo_id required" });
  }

  try {
    const request = new req.db.Request();
    request.input("todo_id", sql.Int, Number(todo_id));
    console.log(title, description);

    if (title && description) {
      request.input("title", sql.NVarChar(255), title);
      request.input("description", sql.NVarChar(500), description);

      await request.query`UPDATE dbo.TodoList SET title = @title, description = @description WHERE todo_id = @todo_id`;
      console.log("✅ title/description updated");
    } else {
      request.input("completed", sql.Bit, isCompleted);
      await request.query`UPDATE dbo.TodoList SET isCompleted = @completed WHERE todo_id = @todo_id`;
      console.log("✅ isCompleted updated");
    }

    res.status(204).send(); // No body needed for 204
  } catch (error) {
    console.error("Update failed:", error); // Better logging
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getAllToDoList,
  postToDo,
  deleteToDo,
  updateTodo,
};
