module.exports = function (...allowedRoles) {
  return (req, res, next) => {
    const userRole = req.headers.role; // simple way for now

    if (!allowedRoles.includes(userRole)) {
      return res.status(403).json({ message: "Access Denied" });
    }

    next();
  };
};