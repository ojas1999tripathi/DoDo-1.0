exports.loginSuccess = (req, res) => {
  res.json({
    success: true,
    user: req.user,
    message: "Successfully authenticated"
  });
};

exports.logout = (req, res) => {
  req.logout(() => {
    res.json({ message: "Logged out" });
  });
};