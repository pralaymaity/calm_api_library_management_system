"use strict";
const mongoose = require("mongoose");
const { Schema } = require("mongoose");
const uniqueValidator = require("mongoose-unique-validator");
const bcrypt = require("bcrypt");

class User {
  initSchema() {
    const schema = new Schema(
      {
        username: {
          type: String,
          required: true,
        },
        name: {
          type: String,
          required: true,
        },
        email: {
          type: String,
          required: true,
          unique: true,
        },
        password: {
          type: String,
          required: true,
          select: false,
        },
        role: {
          type: String,
          enum: ["user", "admin"],
          default: "user",
        },
      },
      { timestamps: true }
    );

    schema.plugin(uniqueValidator);

    schema.pre("save", async function (next) {
      if (!this.isModified("password")) return next();
      this.password = await bcrypt.hash(this.password, 10);
      next();
    });

    schema.statics.findByEmail = function (email) {
      //console.log(email);

      try {
        return this.findOne({ email });
      } catch (e) {
        throw e;
      }
    };

    // Instance method to compare passwords
    schema.methods.comparePassword = async function (userPassword) {
      return bcrypt.compare(userPassword, this.password);
    };
    //Anything you put inside schema.methods becomes an instance method of the document created from that schema.

    try {
      mongoose.model("user", schema);
    } catch (e) {}
  }

  getInstance() {
    this.initSchema();
    return mongoose.model("user");
  }
}

module.exports = { User };
