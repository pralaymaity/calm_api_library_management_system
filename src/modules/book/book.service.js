"use strict";
const { CalmService } = require("../../../system/core/CalmService");
const xlsx = require("xlsx");
const { Author } = require("../author/author.model");
const { Genre } = require("../genre/genre.model");

class BookService extends CalmService {
  // Setting Global Populate to apply in Get All & Get Single
  //populateFields = [{ path: "authorId" }, { path: "genreId" }];
  constructor(model) {
    super(model);
    this.authorModel = new Author().getInstance();
    this.genreModel = new Genre().getInstance();
  }

  async insert(data) {
    try {
      const authorName = data.authorName;

      const genreName = data.genreName;

      let foundGenre = await this.genreModel.findOne({ genreName });
      console.log(foundGenre);

      let foundAuthor = await this.authorModel.findOne({ authorName });
      console.log(foundAuthor);

      if (!foundAuthor) {
        foundAuthor = await this.authorModel.create({ authorName });
      }

      if (!foundGenre) {
        foundGenre = await this.genreModel.create({ genreName });
      }

      const bookData = {
        title: data.title,
        hsnCode: data.hsnCode,
        authorId: foundAuthor._id,
        genreId: foundGenre._id,
        totalCopies: data.totalCopies,
        availableCopies: data.availableCopies,
      };

      console.log(bookData);

      const item = await this.model.create(bookData);

      return { data: item };
    } catch (error) {
      throw error;
    }
  }

  async insertBulk(data) {
    //console.log(data, "book service +++++++++++++++ ");

    const workBook = xlsx.read(data.buffer, { type: "buffer" });
    const sheetName = workBook.SheetNames[0];
    const sheet = workBook.Sheets[sheetName];
    const jsonData = xlsx.utils.sheet_to_json(sheet);

    //console.log(jsonData, "book service json data +++++++++++++");

    try {
      const newBooks = [];

      for (let document of jsonData) {
        const authorName = document.authorName;

        const genreName = document.genreName;

        let foundGenre = await this.genreModel.findOne({ genreName });
        //console.log(foundGenre);

        if (!foundGenre) {
          foundGenre = await this.genreModel.create({ genreName });
        }
        //console.log(foundGenre);

        let foundAuthor = await this.authorModel.findOne({ authorName });
        //console.log(foundAuthor);

        if (!foundAuthor) {
          foundAuthor = await this.authorModel.create({ authorName });
        }

        const bookData = {
          title: document.title,
          hsnCode: document.hsnCode,
          authorId: foundAuthor._id,
          genreId: foundGenre._id,
          totalCopies: document.totalCopies,
          availableCopies: document.availableCopies,
        };

        //console.log(bookData);

        const item = await this.model.create(bookData);
        newBooks.push(item);
      }
      return { data: newBooks };
    } catch (e) {
      throw e;
    }
  }

  async getAll(query, ops = {}) {
    //console.log("call from bookService ");

    let populateFields = this.populateFields;

    //console.log(populateFields);

    if (Array.isArray(ops.populateFields)) {
      populateFields = ops.populateFields;
    }
    // eslint-disable-next-line prefer-const
    let { skip, limit, sortBy, ...restQuery } = query;

    skip = skip ? Number(skip) : 0;
    limit = limit ? Number(limit) : 10;
    sortBy = sortBy ? sortBy : { createdAt: -1 };

    try {
      const items = await this.model
        .find(restQuery)
        .sort(sortBy)
        .skip(skip)
        .limit(limit)
        .populate("authorId genreId");

      const total = await this.model.countDocuments(restQuery);

      return { data: this.parseObj(items), total };
    } catch (errors) {
      throw errors;
    }
  }

  async get(id, ops = {}) {
    let populateFields = this.populateFields;

    //console.log(populateFields , "book service get method +++++++++++++++++++");

    if (Array.isArray(ops.populateFields)) {
      populateFields = ops.populateFields;
    }
    try {
      const item = await this.model.findById(id).populate("authorId genreId");

      if (!item) {
        throw new Error("NOT_FOUND_ERROR");
      }

      return { data: item.toJSON() };
    } catch (errors) {
      throw errors;
    }
  }
}

module.exports = { BookService };
