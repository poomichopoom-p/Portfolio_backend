import { Router } from "express";
import {
  homeData,
  aboutData,
  worksData,
  experienceData,
  contactData,
} from "../data/mock.js";

const router = Router();

router.get("/home", (req, res) => res.json(homeData));
router.get("/about", (req, res) => res.json(aboutData));
router.get("/works", (req, res) => res.json(worksData));
router.get("/experience", (req, res) => res.json(experienceData));
router.get("/contact", (req, res) => res.json(contactData));

export default router;
