"use strict";
const { CalmController } = require("../../../system/core/CalmController");
const { GenreService } = require("./genre.service");
const { Genre } = require("./genre.model");
const genreDTO = require("./genre.dto");
const autoBind = require("auto-bind"),
  genreService = new GenreService(new Genre().getInstance());

class GenreController extends CalmController {
  constructor(service) {
    super(service);
    this.dto = { ...this.dto, ...genreDTO };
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

module.exports = new GenreController(genreService);
