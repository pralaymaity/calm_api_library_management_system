"use strict";
const { CalmService } = require("../../../system/core/CalmService");
const xlsx = require("xlsx");

class BookService extends CalmService {
  // Setting Global Populate to apply in Get All & Get Single
  populateFields = [{ path: "createdBy" }, { path: "updatedBy" }];
  constructor(model) {
    super(model);
  }

  async insertBulk(data) {
    //console.log(data, "book service +++++++++++++++ ");

    const workBook = xlsx.read(data.buffer, { type: "buffer" });
    const sheetName = workBook.SheetNames[0];
    const sheet = workBook.Sheets[sheetName];
    const jsonData = xlsx.utils.sheet_to_json(sheet);

    //console.log(jsonData, "book service json data +++++++++++++");

    try {
      await this.model.create(jsonData);

      return { data: "All data uploaded successfully" };
    } catch (e) {
      next(e);
    }
  }
}

module.exports = { BookService };
