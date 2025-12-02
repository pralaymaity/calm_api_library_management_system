'use strict';
const BookController = require( './book.controller' );
const AuthController = require( '../auth/auth.controller' );
const express = require( 'express' );
const router = express.Router();

router.use(AuthController.checkLogin);

router.get( '/', BookController.getAll );
router.get( '/:id', BookController.get );
router.post( '/create', BookController.insert );
router.put( '/:id', BookController.update );
router.delete( '/:id', BookController.delete );


module.exports = router;
