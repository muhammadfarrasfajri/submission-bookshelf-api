import express from "express";
import {
  deleteBook,
  getAll,
  getById,
  updateBook,
  uploadBook,
} from "../controller/booksController.js";

const router = express.Router();

router.post("/", uploadBook);
router.get("/", getAll);
router.get("/:id", getById);
router.put("/:id", updateBook);
router.delete("/:id", deleteBook);

export default router;
