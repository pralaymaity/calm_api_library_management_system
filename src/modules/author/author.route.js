'use strict';
const AuthorController = require( './author.controller' );
const AuthController = require( '../auth/auth.controller' );
const express = require( 'express' );
const router = express.Router();

router.use(AuthController.checkLogin);

router.get( '/', AuthorController.getAll );
router.get( '/:id', AuthorController.get );
router.post( '/', AuthorController.insert );
router.put( '/:id', AuthorController.update );
router.delete( '/:id', AuthorController.delete );


module.exports = router;
