const mongoose = require("mongoose");

const RFPschema = new mongoose.Schema(
  {
   
    title: {
      type: String,
      required: true
    },

    submissionDate: {
      type: String
    },

   
    source: {
      type: String,
      default: "website"
    },

  
    products: {
      type: [String],
      default: []
    },

  
    tests: {
      type: [String],
      default: []
    },

   
    status: {
      type: String,
      enum: ["NEW", "TECH_MATCHED", "PRICED", "COMPLETED"],
      default: "NEW"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("RFP", RFPschema);
