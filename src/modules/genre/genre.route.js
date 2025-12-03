'use strict';
const GenreController = require( './genre.controller' );
const AuthController = require( '../auth/auth.controller' );
const express = require( 'express' );
const router = express.Router();

router.use(AuthController.checkLogin);

router.get( '/', GenreController.getAll );
router.get( '/:id', GenreController.get );
router.post( '/', GenreController.insert );
router.put( '/:id', GenreController.update );
router.delete( '/:id', GenreController.delete );


module.exports = router;
