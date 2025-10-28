const mongoose = require("../../common/init.mongo")();
const templeteSchema = new mongoose.Schema(
  {
    templeteName: {
      type: String,
      required: true,
    },
    treeName: {
      type: String,
      required: true,
    },
    production: {
      type: String
    },
  },
  { timestamps: true }
);

const TempleteModel = mongoose.model("Templetes", templeteSchema, "templetes");
module.exports = TempleteModel;
