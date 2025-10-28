const UserModel = require("../../models/user");

exports.signIn = async (req, res) => {
  try {
    const { email, password } = req.body;
    const isEmail = await UserModel.findOne({ email });
    if (!isEmail) {
      return res.status(400).json({
        message: "email incorrect!",
      });
    }
    const isPassword = password;
    if (isPassword !== isEmail.password) {
      return res.status(400).json({
        message: "password incorrect!",
      });
    }

    return res.status(200).json({
        status: "Success",
        message: "Login successfully!"
    })
  } catch (error) {
    return res.status(500).json(error);
  }
};
