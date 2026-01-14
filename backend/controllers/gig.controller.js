const Gig = require("../models/Gig");

// CREATE GIG (Client post job)
exports.createGig = async (req, res) => {
  try {
    const { title, description, budget } = req.body;

    const gig = await Gig.create({
      title,
      description,
      budget,
      ownerId: req.userId,
    });

    res.status(201).json(gig);
  } catch (err) {
    res.status(500).json({ message: "Failed to create gig" });
  }
};

// GET ALL OPEN GIGS + SEARCH
exports.getGigs = async (req, res) => {
  try {
    const { search } = req.query;

    let query = { status: "open" };

    if (search) {
      query.title = { $regex: search, $options: "i" };
    }

    const gigs = await Gig.find(query)
      .populate("ownerId", "_id") 
      .sort({ createdAt: -1 });

    res.json(gigs);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch gigs" });
  }
};


// GET SINGLE GIG BY ID (NEW)
exports.getGigById = async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id);

    if (!gig) {
      return res.status(404).json({ message: "Gig not found" });
    }

    res.json(gig);
  } catch (err) {
    res.status(400).json({ message: "Invalid gig ID" });
  }
};
