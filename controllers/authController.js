const User = require("../models/user");
function handleError(err) {
  console.log(err.message, err.code);
}

module.exports.signup_get = (req, res) => {
  res.render("signup.ejs");
};
module.exports.signup_post = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.create({ email: email, password: password });
    res.status(201).send(user);
    console.log("user was added");
  } catch (err) {
    handleError(err);
    res.status(400).send("user not created");
  }
};
module.exports.login_get = (req, res) => {
  res.render("login.ejs");
};
module.exports.login_post = (req, res) => {
  res.send("logged in");
};
