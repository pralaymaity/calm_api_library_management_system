'use strict';
const mongoose = require( 'mongoose' );
const { Schema } = require( 'mongoose' );
const uniqueValidator = require( 'mongoose-unique-validator' );

class BorrowBook {

    initSchema() {
        const schema = new Schema( {
            'memberId': {
                'type': Schema.Types.ObjectId,
                'required': true,
                'ref': 'user'
            },
            'bookId': {
                'type': Schema.Types.ObjectId,
                'required': true,
                'ref':'book'
            },
            'borrowedAt': {
                type: Date,
                default: Date.now
            },

            'returnedAt': {
                type: Date,
                default: null 
            },
        } );

        schema.plugin( uniqueValidator );
        try {
            mongoose.model( 'borrowBook', schema );
        } catch ( e ) {

        }

    }

    getInstance() {
        this.initSchema();
        return mongoose.model( 'borrowBook' );
    }
}

module.exports = { BorrowBook };
