const express = require("express");
const multer = require("multer");
const router = express.Router();
const controller = require("../controllers/reconciliationController");

const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

router.post("/upload", upload.single("file"), controller.uploadFile);
router.get("/analytics", controller.getAnalytics);

module.exports = router;
