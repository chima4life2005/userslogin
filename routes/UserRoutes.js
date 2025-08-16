const express = require("express");
const {
  CreateNewUser,
  Login,
  GetAllUsers,
} = require("../controllers/UserController");

const router = express.Router();
router.post("/", CreateNewUser);
router.post("/login", Login);
router.get("/", GetAllUsers);

// router.get("/", GetAllTask);

// router.get("/:id", GetSingleTask);

// router.put("/:id", UpdateSingleTask);

// router.delete("/:id", DeleteSingleTask);

module.exports = router;
