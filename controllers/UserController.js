const UserModels = require("../models/UserModels");
const bcrypt = require("bcryptjs");

const CreateNewUser = async (req, res) => {
  const {
    firstName,
    lastName,
    otherNames,
    password,
    address,
    emailAddress,
    phoneNumber,
  } = req.body;
  try {
    //// to check if task exist in our db under task collection
    if (!emailAddress || !firstName || !lastName) {
      return res.status(511).json({
        message: "Astericks columns are required",
      });
    }

    const userExist = await UserModels.findOne({
      emailAddress,
      lastName,
    });
    if (userExist) {
      return res.status(405).json({
        message: "email is not available",
      });
    }

    ///// to create a new task
    const CreateNewUser = new UserModels({
      firstName,
      lastName,
      otherNames,
      password,
      address,
      emailAddress,
      phoneNumber,
    });

    /// we are saving the everything thing is the req.body to the db
    const taskResult = await CreateNewUser.save();

    /////where am returning the data if successful
    // res.status(200).json(taskResult);
    //  or this
    //where am returning the data if successful
    res.status(200).json({
      _id: taskResult._id,
      firstName: taskResult.firstName,
      lastName: taskResult.lastName,
      otherNames: taskResult.otherNames,
      password: taskResult.password,
      emailAddress: taskResult.emailAddress,
      phoneNumber: taskResult.phoneNumber,
    });
  } catch (error) {
    ///where am hangling my server error message
    res.status(404).json({
      message: "internal server error",
    });
  }
};
// const Login = async (req, res) => {
//   const { email, password, } = req.body;
//   try {
//     // to check if task exist in our db under task collection

//     const checkUser = await UserModels.findOne ({
//       email,
//     });
//     if (!checkUser) {
// return req.status(405).json({
//   message: "Invalid User",
// });
//     }
//     const validPassword = await bcrypt.compare(password, checkUser.password);
//     If (!validPassword) {
//       return req.json({
//         message: "Invalid password",

//       });
//     }
//   }
// }
const Login = async (req, res) => {
  const { emailAddress, password } = req.body;
  try {
    //// to check if task exist in our db under task collection

    const checkUser = await UserModels.findOne({
      emailAddress,
    });
    if (!checkUser) {
      return res.status(405).json({
        message: "Invalid User",
      });
    }
    const validPassword = await bcrypt.compare(password, checkUser.password);
    if (!validPassword) {
      return res.json({
        message: "Invalid password",
      });
    }

    /// we are saving the everything thing is the req.body to the db
    const taskResult = checkUser;

    /////where am returning the data if successful
    // res.status(200).json(taskResult);
    //  or this
    //where am returning the data if successful
    res.status(200).json({
      _id: taskResult._id,
      firstName: taskResult.firstName,
      lastName: taskResult.lastName,
      otherNames: taskResult.otherNames,
      password: taskResult.password,
      emailAddress: taskResult.emailAddress,
      phoneNumber: taskResult.phoneNumber,
    });
  } catch (error) {
    ///where am hangling my server error message
    res.status(404).json({
      message: "Failed to send data",
    });
  }
};
const GetAllUsers = async (req, res) => {
  try {
    const result = await UserModels.find().sort({ createdAt: -1 });
    res.status(200).json(result);
  } catch (error) {
    res.status(404).json({
      message: "Failed to fetch data",
    });
  }
};

module.exports = {
  CreateNewUser,
  Login,
  GetAllUsers,
};
