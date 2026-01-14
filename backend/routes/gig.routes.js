const express = require("express");
const {
  createGig,
  getGigs,
  getGigById
} = require("../controllers/gig.controller");

const { protect } = require("../middlewares/auth.middleware");

const router = express.Router();

// public
router.get("/",  getGigs);

router.get("/:id", getGigById);

// protected
router.post("/", protect, createGig);

module.exports = router;
