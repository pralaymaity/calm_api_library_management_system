'use strict';
const PostController = require( './post.controller' );
const AuthController = require('../auth/auth.controller');
const express = require( 'express' );
const router = express.Router();

router.get( '/', PostController.getAll );
router.use(AuthController.checkLogin);


router.get( '/:id', PostController.get );
router.post( '/', PostController.insert );
router.put( '/:id', PostController.update );
router.delete( '/:id', PostController.delete );


module.exports = router;
