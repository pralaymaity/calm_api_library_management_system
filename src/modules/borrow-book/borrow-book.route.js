"use strict";
const BorrowBookController = require("./borrow-book.controller");
const AuthController = require("../auth/auth.controller");
const express = require("express");
const router = express.Router();

router.use(AuthController.checkLogin);


router.get("/", BorrowBookController.getAll);
router.get("/:id", BorrowBookController.get);
router.post("/borrow", BorrowBookController.insert);
router.post("/return-book", BorrowBookController.returnBook);
router.put("/:id", BorrowBookController.update);
router.delete("/:id", BorrowBookController.delete);

module.exports = router;
