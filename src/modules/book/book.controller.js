"use strict";
const { CalmController } = require("../../../system/core/CalmController");
const { BookService } = require("./book.service");
const { Book } = require("./book.model");
const bookDTO = require("./book.dto");
const { CalmError } = require("../../../system/core");
const autoBind = require("auto-bind"),
  bookService = new BookService(new Book().getInstance());

class BookController extends CalmController {
  constructor(service) {
    super(service);
    this.dto = { ...this.dto, ...bookDTO };
    autoBind(this);
  }

  async insert(req, res, next) {
    try {
      // if Authorized, Set Created By

      if (req.user.role !== "admin") {
        throw new CalmError("UNAUTHORIZED_ERROR");
      }
      if (req.user) {
        req.body.createdBy = req.user._id;
      }
      const response = await this.service.insert(req.body);

      res.sendCalmResponse(response.data);
    } catch (e) {
      next(e);
    }
  }

  async insertBulk(req, res, next) {
    try {
      // if Authorized, Set Created By

      if (req.user.role !== "admin") {
        throw new CalmError("UNAUTHORIZED_ERROR");
      }
      if (req.user) {
        req.body.createdBy = req.user._id;
      }

      const bulkData = req.file;

      const response = await this.service.insertBulk(bulkData);

      res.sendCalmResponse(response.data);
    } catch (e) {
      next(e);
    }
  }

  async getAll(req, res, next) {
    try {
      if (req.user.role !== "admin") {
        throw new CalmError("UNAUTHORIZED_ERROR");
      }
      const response = await this.service.getAll(req.query);
      res.sendCalmResponse(
        response.data.map((x) => new this.dto.GetDTO(x)),
        { totalCount: response.total }
      );
    } catch (e) {
      next(e);
    }
  }

  async get(req, res, next) {
    
    const { id } = req.params;

    try {
      if (req.user.role !== "admin") {
        throw new CalmError("UNAUTHORIZED_ERROR");
      }
      const response = await this.service.get(id);

      res.sendCalmResponse(new this.dto.GetDTO(response.data));
    } catch (e) {
      next(e);
    }
  }
}

module.exports = new BookController(bookService);
