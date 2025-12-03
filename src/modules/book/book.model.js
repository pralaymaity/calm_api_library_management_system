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
            'hsnCode': {
                'type': String,
                'unique': true,
                'required': true, 

            },
            'authorId': {
                'type': Schema.Types.ObjectId,
                'ref':"author",
                'required': true,
            },
            'genreId': {
                'type': Schema.Types.ObjectId,
                'ref':"genre",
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
