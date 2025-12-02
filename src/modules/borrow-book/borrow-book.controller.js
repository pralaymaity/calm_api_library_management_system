"use strict";
const { CalmController } = require("../../../system/core/CalmController");
const { BorrowBookService } = require("./borrow-book.service");
const { BorrowBook } = require("./borrow-book.model");
const borrowBookDTO = require("./borrow-book.dto");
const autoBind = require("auto-bind"),
  borrowBookService = new BorrowBookService(new BorrowBook().getInstance());

class BorrowBookController extends CalmController {
  constructor(service) {
    super(service);
    this.dto = { ...this.dto, ...borrowBookDTO };
    autoBind(this);
  }

  async insert(req, res, next) {
    //console.log(req.body, "borrow-book controller ++++++++++++++++++++");

    try {
      if (req.user.role !== "user") {
        throw new CalmError("UNAUTHORIZED_ERROR");
      }
      // if Authorized, Set Created By
      if (req.user) {
        req.body.createdBy = req.user._id;
      }
      const response = await this.service.insert(
        new this.dto.InsertDTO(req.body)
      );

      res.sendCalmResponse(new this.dto.GetDTO(response.data));
    } catch (e) {
      next(e);
    }
  }

  async returnBook(req, res, next) {
    //console.log(req.body, "return book++++++++++++++");

    try {
      if (req.user.role !== "user") {
        throw new CalmError("UNAUTHORIZED_ERROR");
      }
      // if Authorized, Set Created By
      if (req.user) {
        req.body.createdBy = req.user._id;
      }
      const response = await this.service.returnBook(req.body);

      res.sendCalmResponse(response.data);
    } catch (e) {
      next(e);
    }
  }
}

module.exports = new BorrowBookController(borrowBookService);
