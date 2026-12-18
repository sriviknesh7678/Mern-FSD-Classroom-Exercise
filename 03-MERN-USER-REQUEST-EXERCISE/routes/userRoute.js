const express = require("express");
const userController = require("../controller/userController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", protect, authorizeRoles("ADMIN"), userController.getAllUsers);
router.get("/:id", protect, authorizeRoles("ADMIN"), userController.getOneUser);
router.get(
  "/:id/requests",
  protect,
  authorizeRoles("ADMIN"),
  userController.getUserRequests
);
router.delete("/:id", protect, authorizeRoles("ADMIN"), userController.deleteUser);

module.exports = router;
