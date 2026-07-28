const express = require("express");

const router = express.Router();

const {
  generateImage,
  getHistory,
  deleteImage
} = require("../controllers/imageController");

router.post(
  "/generate",
  generateImage
);

router.get(
  "/history",
  getHistory
);

router.delete(
  "/history/:id",
  deleteImage
);

module.exports = router;