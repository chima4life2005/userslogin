const mongoose = require("mongoose");
const SampleSchema = mongoose.Schema(
  {
    // projectTitleis an example of a data field and how to structure a data field
    projectTitle: {
      type: String,
      required: true,
    },

    // orders:{
    //     type:[
    //         {
    //             productId:{
    //                 type:String
    //             }
    //         }
    //     ]
    // }
    // profilePix:{
    // type:String,
    // required:false,
    // default:"https://avatar/img/djdj"
    // }
  },

  {
    timestamps: true,
  }
);
module.exports = mongoose.model("Sample", TaskSchema);
