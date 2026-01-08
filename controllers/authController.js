module.exports.signup_get = (req, res) => {
  res.render("signup.ejs");
};
module.exports.signup_post = (req, res) => {
  const { name, pass } = req.body;
  res.send(`${name} signed up`);
};
module.exports.login_get = (req, res) => {
  res.render("login.ejs");
};
module.exports.login_post = (req, res) => {
  res.send("logged in");
};
