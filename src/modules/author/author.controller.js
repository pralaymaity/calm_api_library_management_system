"use strict";
const { CalmController } = require("../../../system/core/CalmController");
const { AuthorService } = require("./author.service");
const { Author } = require("./author.model");
const authorDTO = require("./author.dto");
const autoBind = require("auto-bind"),
  authorService = new AuthorService(new Author().getInstance());

class AuthorController extends CalmController {
  constructor(service) {
    super(service);
    this.dto = { ...this.dto, ...authorDTO };
    autoBind(this);
  }

  async insert(req, res, next) {
    try {
      if (req.user.role !== "admin") {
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
}

module.exports = new AuthorController(authorService);
