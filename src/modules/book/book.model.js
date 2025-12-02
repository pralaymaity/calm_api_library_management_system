'use strict';
const mongoose = require( 'mongoose' );
const { Schema } = require( 'mongoose' );
const uniqueValidator = require( 'mongoose-unique-validator' );

class Book {

    initSchema() {
        const schema = new Schema( {
            'title': {
                'type': String,
                'required': true,
            },
            'author': {
                'type': String,
                'required': true,
            },
            'genre': {
                'type': String,
                'required': true,
                
            },
            'totalCopies': {
                'type': Number,
                'required': true,
                
            },
            'availableCopies': {
                'type': Number,
                'required': true,
                
            }
        }, { 'timestamps': true } );

        schema.plugin( uniqueValidator );
        try {
            mongoose.model( 'book', schema );
        } catch ( e ) {

        }

    }

    getInstance() {
        this.initSchema();
        return mongoose.model( 'book' );
    }
}

module.exports = { Book };
