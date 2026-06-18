import Review from "../Models/reviewModel.js";



export const getReviews = async (req, res) => {
  try {
    const reviews = await Review.find()
      .sort({ createdAt: -1 })
      .limit(4); 

    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const createReview = async (req, res) => {
  try {
    const { name, comment, rating } = req.body;

    const newReview = new Review({
      name,
      comment,
      rating,
    });

    await newReview.save();

    res.status(201).json(newReview);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
