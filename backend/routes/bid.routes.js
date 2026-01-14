const express = require("express");
const {
  submitBid,
  getBidsForGig,
  hireBid,
} = require("../controllers/bid.controller");
const { protect } = require("../middlewares/auth.middleware");

const router = express.Router();

// freelancer bids
router.post("/", protect, submitBid);

// client views bids
router.get("/:gigId", protect, getBidsForGig);

// HIRE (CRUCIAL)
router.patch("/:bidId/hire", protect, hireBid);

module.exports = router;
