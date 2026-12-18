const jwt = require("jsonwebtoken");
const User = require("../model/userSchema");

const createHttpError = (statusCode, message) => {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
};

const protect = async (req, _res, next) => {
  try {
    const token = req.cookies && req.cookies.token;
    if (!token) {
      return next(createHttpError(401, "Not authorized, please login"));
    }

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (jwtError) {
      if (jwtError.name === "TokenExpiredError") {
        return next(createHttpError(401, "Token expired, please login again"));
      }
      return next(createHttpError(401, "Invalid token"));
    }

    const user = await User.findById(decoded.id);
    if (!user) {
      return next(createHttpError(401, "User no longer exists"));
    }

    req.user = user;
    return next();
  } catch (error) {
    return next(error);
  }
};

const authorizeRoles = (...roles) => {
  return (req, _res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(
        createHttpError(403, `Access denied: ${roles.join(" or ")} role required`)
      );
    }
    return next();
  };
};

const ownProfileOrAdmin = (req, _res, next) => {
  if (
    req.user.role === "ADMIN" ||
    req.user._id.toString() === req.params.id
  ) {
    return next();
  }
  return next(
    createHttpError(403, "Access denied: you can only access your own profile")
  );
};

module.exports = {
  protect,
  authorizeRoles,
  ownProfileOrAdmin,
};
