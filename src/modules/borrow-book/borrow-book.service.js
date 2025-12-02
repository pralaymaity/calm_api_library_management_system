"use strict";
const { CalmService } = require("../../../system/core/CalmService");
const { Book } = require("../book/book.model");

class BorrowBookService extends CalmService {
  // Setting Global Populate to apply in Get All & Get Single
  populateFields = [{ path: "createdBy" }, { path: "updatedBy" }];
  constructor(model) {
    super(model);
    this.book = new Book().getInstance();
  }

  async insert(data) {
    try {
      //console.log(data, "+++++++++++++++");

      const editBooks = await this.book.findOne({ _id: data.bookId });
      //console.log(editBooks);

      const item = await this.model.create(data);

      editBooks.availableCopies = editBooks.availableCopies - 1;

      //console.log(editBooks);

      await editBooks.save();

      if (item) {
        return { data: item.toJSON() };
      }
      throw new Error("UNKNOWN_ERROR");
    } catch (error) {
      throw error;
    }
  }

  async returnBook(data) {
    // console.log(data, "service data++++++++++++++++++++");

    try {
      const returnBooks = await this.model.findOne({
        bookId: data.bookId,
        memberId: data.memberId,
      });
      //console.log(returnBooks, "borrow-record service ++++++++++++++++++");

      const updateBook = await this.book.findOne({ _id: data.bookId });

      await this.model.updateOne(
        { _id: returnBooks._id },
        { $set: { returnedAt: new Date() } }
      );

      updateBook.availableCopies += 1;
      await updateBook.save();

      return { data: "Book return successfully" };
    } catch (error) {
      throw error;
    }
  }
}

module.exports = { BorrowBookService };
