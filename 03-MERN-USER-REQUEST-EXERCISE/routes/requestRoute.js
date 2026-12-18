const express = require("express");
const requestController = require("../controller/requestController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

const router = express.Router();

// /my must be defined before /:id
router.get("/my", protect, authorizeRoles("USER"), requestController.getMyRequests);

router.post("/", protect, authorizeRoles("USER"), requestController.createRequest);
router.get("/", protect, authorizeRoles("ADMIN"), requestController.getAllRequests);

router.get("/:id", protect, requestController.getOneRequest);
router.patch("/:id", protect, requestController.updateRequest);
router.patch("/:id/cancel", protect, requestController.cancelRequest);
router.patch(
  "/:id/status",
  protect,
  authorizeRoles("ADMIN"),
  requestController.decideRequest
);

module.exports = router;
