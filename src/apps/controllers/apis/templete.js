const TempleteModel = require("../../models/templete");
exports.getFindAll = async (req, res) => {
  try {
    const templetes = await TempleteModel.find().sort({ _id: -1 });
    return res.status(200).json({
      status: "success",
      message: "Get templete successfully!",
      datas: templetes,
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};

exports.getFindOne = async (req, res) => {
  try {
    const { id } = req.params;
    const templete = await TempleteModel.findById(id);
    return res.status(200).json({
      status: "success",
      message: "Get templete successfully!",
      data: templete,
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};

exports.create = async (req, res) => {
  try {
    const { body } = req;
    const templete = {
      templeteName: body.templeteName,
      treeName: body.treeName,
      production: body.production,
    };
    await TempleteModel(templete).save();
    return res.status(200).json({
      status: "success",
      message: "Create templete successfully!",
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};

exports.remove = async (req, res) => {
  try {
    const { id } = req.params;
    await TempleteModel.deleteOne({ _id: id });
    return res.status(200).json({
      status: "success",
      message: "Removed templete successfully!",
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};

exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { body } = req;
    const templete = {
      templeteName: body.templeteName,
      treeName: body.treeName,
      production: body.production,
    };
    await TempleteModel.updateOne({ _id: id }, { $set: templete });
    return res.status(200).json({
      status: "success",
      message: "Updated templete successfully!",
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      message: "Internal server error",
      error: error.message,
    });
  }
};
