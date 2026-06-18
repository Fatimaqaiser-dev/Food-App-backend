import express from "express";
import {
  getReviews,
  createReview,
} from "../Controllers/reviewController.js";

const router = express.Router();


router.get("/get", getReviews);


router.post("/create", createReview);

export default router;
