const mongoose = require("mongoose");

const templeSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    location: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

    image: {
      type: String,
      required: true,
    },

openingTime: {
    type: String,
    required: true,
},

closingTime: {
    type: String,
    required: true,
},
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Temple", templeSchema);
