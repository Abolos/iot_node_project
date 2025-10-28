const UserModel = require("../../models/user");
exports.index = async (req, res) => {
  try {
    const users = await UserModel.find({}).sort({ _id: -1 });
    if (users) {
      return res.status(200).json({
        status: "success",
        data: users,
      });
    }
  } catch (error) {
    return res.status(500).json(error);
  }
};

exports.show = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await UserModel.findById({_id: id});
    return res.status(200).json({
      status: "success",
      messages: "Get user follow id successfully!",
      data: user
    })
  } catch (error) {
    return res.status(500).json(error)    
  }
}

exports.store = async (req, res) => {
  try {
    const { body } = req;
    const user = {
      fullName: body.fullName,
      password: body.password,
      role: body.role,
      email: body.email,
    };
    await UserModel(user).save();
    return res.status(200).json({
        status: "success",
        message: "User created sucessfully!"
    });
  } catch (error) {
    return res.status(500).json(error);
  }
};

exports.delete = async (req, res) => {
    try {
        const {id} = req.params;
        await UserModel.deleteOne({_id: id});
        return res.status(200).json({
            status: "success",
            message: "User deleted successfully!",
        })        
    } catch (error) {
        return res.status(500).json(error);        
    }
}

exports.update = async (req, res) => {
    try {
        const {id} = req.params;
        const {body} = req;
        const user = {
            fullName: body.fullName,
            password: body.password,
            role: body.role,
            email: body.email,
        }    
        await UserModel.updateOne({_id: id}, {$set: user});
        return res.status(200).json({
            status: "success",
            message: "User updated successfully!"
        })    
    } catch (error) {
        return res.status(500).json(error);        
    }
}
