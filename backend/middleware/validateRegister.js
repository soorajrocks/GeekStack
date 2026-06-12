const User = require("../models/users");
const validator = require("validator");

module.exports = async (req, res) => {
  const { email, password, phoneNumber } = req.body;


  if (!email || !password || !phoneNumber) {
    return res.status(400).json({
      success: false,
      message: "Email, password and phone number are required",
    });
  }

  if (!validator.isEmail(email)) {
    return res.status(400).json({
      success: false,
      message: "Invalid email",
    });
  }

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    return res.status(400).json({
      success: false,
      message: "Email already exists",
    });
  }

  if (
    !validator.isStrongPassword(password, {
      minLength: 8,
      minUppercase: 1,
      minLowercase: 1,
      minNumbers: 1,
      minSymbols: 1,
    })
  )
  {
    return res.status(400).json({
      success: false,
      message: "Password must be at least 8 characters long and contain an uppercase letter, lowercase letter, number, and special character",
    });
  }
  
  if (!validator.isMobilePhone(phoneNumber, "en-IN")) {
    return res.status(400).json({
      success: false,
      message: "Invalid phone number",
    });
  }
  return res.status(200).json({
  success: true,
  message: "Validation passed",
});

};
