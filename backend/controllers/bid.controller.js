const mongoose = require("mongoose");
const Bid = require("../models/Bid");
const Gig = require("../models/Gig");
const { getIO, onlineUsers } = require("../utils/socket");


// SUBMIT BID (Freelancer)
exports.submitBid = async (req, res) => {
  try {
    const { gigId, message, price } = req.body;

    const gig = await Gig.findById(gigId);
    if (!gig) {
      return res.status(404).json({ message: "Gig not found" });
    }

    if (gig.status !== "open") {
      return res.status(400).json({ message: "Bidding closed for this gig" });
    }

    // prevent owner from bidding on own gig
    if (gig.ownerId.toString() === req.userId) {
      return res
        .status(403)
        .json({ message: "You cannot bid on your own gig" });
    }

    // prevent multiple bids by same freelancer
    const alreadyBid = await Bid.findOne({
      gigId,
      freelancerId: req.userId,
    });

    if (alreadyBid) {
      return res.status(400).json({ message: "You already bid on this gig" });
    }

    const bid = await Bid.create({
      gigId,
      freelancerId: req.userId,
      message,
      price,
    });

    res.status(201).json(bid);
  } catch (err) {
    res.status(500).json({ message: "Failed to submit bid" });
  }
};

// GET BIDS FOR A GIG (Client only)
exports.getBidsForGig = async (req, res) => {
  try {
    const { gigId } = req.params;

    const gig = await Gig.findById(gigId);
    if (!gig) {
      return res.status(404).json({ message: "Gig not found" });
    }

    // only owner can see bids
    if (gig.ownerId.toString() !== req.userId) {
      return res.status(403).json({ message: "Access denied" });
    }

    const bids = await Bid.find({ gigId })
      .populate("freelancerId", "name email")
      .sort({ createdAt: -1 });

    res.json(bids);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch bids" });
  }
};

// HIRE FREELANCER
exports.hireBid = async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const { bidId } = req.params;

    // 1. Get selected bid
    const bid = await Bid.findById(bidId).session(session);
    if (!bid) {
      await session.abortTransaction();
      return res.status(404).json({ message: "Bid not found" });
    }

    // 2. Get gig
    const gig = await Gig.findById(bid.gigId).session(session);
    if (!gig) {
      await session.abortTransaction();
      return res.status(404).json({ message: "Gig not found" });
    }

    // 3. Only owner can hire
    if (gig.ownerId.toString() !== req.userId) {
      await session.abortTransaction();
      return res.status(403).json({ message: "Access denied" });
    }

    // 4. Prevent double hiring
    if (gig.status === "assigned") {
      await session.abortTransaction();
      return res.status(400).json({ message: "Gig already assigned" });
    }

    // 5. Update gig status
    gig.status = "assigned";
    await gig.save({ session });

    // 6. Mark selected bid as hired
    bid.status = "hired";
    await bid.save({ session });

    // 7. Reject all other bids
    await Bid.updateMany(
      {
        gigId: gig._id,
        _id: { $ne: bid._id },
      },
      { status: "rejected" },
      { session }
    );

    await session.commitTransaction();
    session.endSession();

    res.json({
      message: "Freelancer hired successfully",
    });
  } catch (err) {
    await session.abortTransaction();
    session.endSession();
    res.status(500).json({ message: "Hiring failed" });
  }
  const io = getIO();
  const freelancerSocketId = onlineUsers.get(bid.freelancerId.toString());

  if (freelancerSocketId) {
    io.to(freelancerSocketId).emit("hired", {
      message: "🎉 You have been hired!",
      gigId: gig._id,
    });
  }
};
