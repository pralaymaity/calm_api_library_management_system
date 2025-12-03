'use strict';
const ReportController = require( './report.controller' );
const AuthController = require( '../auth/auth.controller' );
const express = require( 'express' );
const router = express.Router();

router.use(AuthController.checkLogin);


router.get( '/total-books-borrowed', ReportController.totalBorrowBooks );
router.get( '/book-borrow-count', ReportController.bookBorrowCount );
router.get("/top-members", ReportController.totalBookBorrowMember);
router.get("/monthly-stats", ReportController.monthlyBorrowBooks);
router.get("/currently-borrowed", ReportController.booksCurrentlyBorrowed);
router.get("/popular-genres", ReportController.booksBorrowedByGenre);
router.get("/avg-borrow-duration", ReportController.averageBorrowDuration);


router.get( '/', ReportController.getAll );
router.get( '/:id', ReportController.get );
router.post( '/', ReportController.insert );
router.put( '/:id', ReportController.update );
router.delete( '/:id', ReportController.delete );





module.exports = router;
