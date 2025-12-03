"use strict";
const { CalmController } = require("../../../system/core/CalmController");
const { ReportService } = require("./report.service");
const { Report } = require("./report.model");
const reportDTO = require("./report.dto");
const autoBind = require("auto-bind"),
  reportService = new ReportService(new Report().getInstance());

class ReportController extends CalmController {
  constructor(service) {
    super(service);
    this.dto = { ...this.dto, ...reportDTO };
    autoBind(this);
  }

  async totalBorrowBooks(req, res, next) {
    const { startDate, endDate } = req.query;

    try {
      if (req.user.role !== "admin") {
        throw new CalmError("UNAUTHORIZED_ERROR");
      }
      // if Authorized, Set Created By
      if (req.user) {
        req.body.createdBy = req.user._id;
      }
      const response = await this.service.totalBorrowBooks(startDate, endDate);

      res.sendCalmResponse(response.data);
    } catch (e) {
      next(e);
    }
  }

  async bookBorrowCount(req, res, next) {
    try {
      if (req.user.role !== "admin") {
        throw new CalmError("UNAUTHORIZED_ERROR");
      }
      // if Authorized, Set Created By
      if (req.user) {
        req.body.createdBy = req.user._id;
      }
      const response = await this.service.bookBorrowCount();

      res.sendCalmResponse(response.data);
    } catch (e) {
      next(e);
    }
  }

  async totalBookBorrowMember(req, res, next) {
    try {
      if (req.user.role !== "admin") {
        throw new CalmError("UNAUTHORIZED_ERROR");
      }
      // if Authorized, Set Created By
      if (req.user) {
        req.body.createdBy = req.user._id;
      }
      const response = await this.service.totalBookBorrowMember();

      res.sendCalmResponse(response.data);
    } catch (e) {
      next(e);
    }
  }

  async monthlyBorrowBooks(req, res, next) {
    const { year } = req.query;
    try {
      if (req.user.role !== "admin") {
        throw new CalmError("UNAUTHORIZED_ERROR");
      }
      // if Authorized, Set Created By
      if (req.user) {
        req.body.createdBy = req.user._id;
      }
      const response = await this.service.monthlyBorrowBooks(year);

      res.sendCalmResponse(response.data);
    } catch (e) {
      next(e);
    }
  }

  async booksCurrentlyBorrowed(req, res, next) {
    const { year } = req.query;
    try {
      if (req.user.role !== "admin") {
        throw new CalmError("UNAUTHORIZED_ERROR");
      }
      // if Authorized, Set Created By
      if (req.user) {
        req.body.createdBy = req.user._id;
      }
      const response = await this.service.booksCurrentlyBorrowed();

      res.sendCalmResponse(response.data);
    } catch (e) {
      next(e);
    }
  }

  async booksBorrowedByGenre(req, res, next) {
    try {
      if (req.user.role !== "admin") {
        throw new CalmError("UNAUTHORIZED_ERROR");
      }
      // if Authorized, Set Created By
      if (req.user) {
        req.body.createdBy = req.user._id;
      }
      const response = await this.service.booksBorrowedByGenre();

      //console.log(response);
      

      res.sendCalmResponse(response.data);
    } catch (e) {
      next(e);
    }
  }

  async averageBorrowDuration(req, res, next) {
    try {
      if (req.user.role !== "admin") {
        throw new CalmError("UNAUTHORIZED_ERROR");
      }
      // if Authorized, Set Created By
      if (req.user) {
        req.body.createdBy = req.user._id;
      }
      const response = await this.service.averageBorrowDuration();

      //console.log(response);
      

      res.sendCalmResponse(response.data);
    } catch (e) {
      next(e);
    }
  }

  
}

module.exports = new ReportController(reportService);
