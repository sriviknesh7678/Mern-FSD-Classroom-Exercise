const authServices = require("../service/authServices");

const ONE_DAY_MS = 24 * 60 * 60 * 1000;

const baseCookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  path: "/",
});

const register = async (req, res, next) => {
  try {
    const user = await authServices.registerUser(req.body || {});
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { token, user } = await authServices.loginUser(req.body || {});
    res.cookie("token", token, {
      ...baseCookieOptions(),
      maxAge: ONE_DAY_MS,
    });
    res.status(200).json({
      success: true,
      message: "Login successful",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

const logout = (_req, res) => {
  res.clearCookie("token", baseCookieOptions());
  res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
};

const me = (req, res) => {
  const { _id, name, email, age, role } = req.user;
  res.status(200).json({
    success: true,
    data: { _id, name, email, age, role },
  });
};

module.exports = {
  register,
  login,
  logout,
  me,
};
