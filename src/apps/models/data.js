const mongoose = require("../../common/init.mongo")();
const dataSchema = new mongoose.Schema(
  {
    templeteName_id: {
      type: mongoose.Types.ObjectId,
      ref: "Templetes",
      required: true,
    },
    tempreature: {
      type: String,
      required: true,
    },
    humidity: {
      type: String,
      required: true,
    },
    soilMoisture: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

const DataModel = mongoose.model("Datas", dataSchema, "datas");
module.exports = DataModel;
