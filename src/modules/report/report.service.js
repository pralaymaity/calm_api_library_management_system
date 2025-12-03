"use strict";
const { CalmService } = require("../../../system/core/CalmService");
const { BorrowBook } = require("../borrow-book/borrow-book.model");
const { Book } = require("../book/book.model");

class ReportService extends CalmService {
  // Setting Global Populate to apply in Get All & Get Single
  //populateFields = [{ path: "createdBy" }, { path: "updatedBy" }];
  constructor(model) {
    super(model);
    this.borrowBook = new BorrowBook().getInstance();
    this.book = new Book().getInstance();
  }

  async totalBorrowBooks(startDate, endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    try {
      const response = await this.borrowBook.aggregate([
        {
          $match: {
            borrowedAt: {
              $gte: start,
              $lte: end,
            },
          },
        },
        {
          $count: "totalBorrowedBooks",
        },
      ]);

      return { data: response };
    } catch (e) {
      throw e;
    }
  }

  async bookBorrowCount() {
    try {
      const response = await this.borrowBook.aggregate([
        {
          $lookup: {
            from: "books",
            localField: "bookId",
            foreignField: "_id",
            as: "bookField",
          },
        },
        {
          $unwind: {
            path: "$bookField",
          },
        },
        {
          $group: {
            _id: "$bookId",
            totalBooksBorrowed: {
              $sum: 1,
            },
            title: {
              $first: "$bookField.title",
            },
          },
        },
        {
          $sort: {
            totalBooksBorrowed: -1,
          },
        },
      ]);

      return { data: response };
    } catch (e) {
      throw e;
    }
  }

  async totalBookBorrowMember() {
    try {
      const response = await this.borrowBook.aggregate([
        {
          $lookup: {
            from: "users",
            localField: "memberId",
            foreignField: "_id",
            as: "userField",
          },
        },
        {
          $unwind: {
            path: "$userField",
          },
        },
        {
          $group: {
            _id: "$userField",
            name: {
              $first: "$userField.name",
            },
            totalBorrowed: {
              $sum: 1,
            },
          },
        },
        {
          $sort: {
            totalBorrowed: -1,
          },
        },
        {
          $limit: 3,
        },
      ]);

      return { data: response };
    } catch (e) {
      throw e;
    }
  }

  async monthlyBorrowBooks(year) {
    try {
      const response = await this.borrowBook.aggregate([
        {
          // Filter only records from that YEAR
          $match: {
            borrowedAt: {
              $gte: new Date(`${year}-01-01`),
              $lte: new Date(`${year}-12-31`),
            },
          },
        },
        {
          // Group by month
          $group: {
            _id: {
              month: {
                $dateToString: {
                  format: "%Y-%m",
                  date: "$borrowedAt",
                },
              },
            },
            borrowed: { $sum: 1 },
            returned: {
              $sum: {
                $cond: [{ $ne: ["$returnedAt", null] }, 1, 0],
              },
            },
          },
        },
        {
          $project: {
            _id: 0,
            month: "$_id.month",
            borrowed: 1,
            returned: 1,
          },
        },
      ]);

      return { data: response };
    } catch (e) {
      throw e;
    }
  }

  async booksCurrentlyBorrowed() {
    try {
      const response = await this.borrowBook.aggregate([
        {
          $match: {
            returnedAt: { $eq: null },
          },
        },
        {
          $lookup: {
            from: "books",
            localField: "bookId",
            foreignField: "_id",
            as: "booksField",
          },
        },
        {
          $unwind: {
            path: "$booksField",
          },
        },
        {
          $lookup: {
            from: "users",
            localField: "memberId",
            foreignField: "_id",
            as: "memberField",
          },
        },
        {
          $unwind: {
            path: "$memberField",
          },
        },
        {
          $group: {
            _id: "$bookId",
            borrowBooks: {
              $sum: 1,
            },
            bookName: {
              $first: "$booksField.title",
            },
            memberName: {
              $first: "$memberField.username",
            },
            borrowedAt: {
              $first: {
                $dateToString: {
                  format: "%Y-%m",
                  date: "$borrowedAt",
                },
              },
            },
          },
        },
        {
          $sort: {
            borrowBooks: -1,
          },
        },
      ]);

      return { data: response };
    } catch (e) {
      throw e;
    }
  }

  async booksBorrowedByGenre() {
    try {
      const response = await this.book.aggregate([
        {
          $lookup: {
            from: "genres",
            localField: "genreId",
            foreignField: "_id",
            as: "genreField",
          },
        },
        {
          $unwind: {
            path: "$genreField",
          },
        },
        {
          $group: {
            _id: "$genreField",
            genre: {
              $first: "$genreField.genreName",
            },
            totalBorrowed: {
              $sum: 1,
            },
          },
        },
        {
          $project: {
            _id: 0,
            genre: 1,
            totalBorrowed: 1,
          },
        },
        {
          $sort: {
            totalBorrowed: -1,
          },
        },
      ]);

      return { data: response };
    } catch (e) {
      throw e;
    }
  }

  async averageBorrowDuration() {
    try {
      const response = await this.borrowBook.aggregate([
        {
          $match: {
            returnedAt: {
              $ne: null,
            },
          },
        },
        {
          $lookup: {
            from: "books",
            localField: "bookId",
            foreignField: "_id",
            as: "booksField",
          },
        },
        {
          $unwind: {
            path: "$booksField",
          },
        },
        {
          $group: {
            _id: "$bookId",
            title: {
              $first: "$booksField.title",
            },
            avgDays: {
              $avg: {
                $divide: [
                  { $subtract: ["$returnedAt", "$borrowedAt"] },
                  1000 * 60 * 60 * 24,
                ],
              },
            },
          },
        },
        {
          $sort: {
            avgDays: -1,
          },
        },
      ]);

      return { data: response };
    } catch (e) {
      throw e;
    }
  }
}

module.exports = { ReportService };
