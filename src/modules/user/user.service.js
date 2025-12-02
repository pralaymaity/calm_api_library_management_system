"use strict";
const { CalmService } = require("../../../system/core/CalmService");

class UserService extends CalmService {
  // Setting Global Populate to apply in Get All & Get Single
  populateFields = [{ path: "createdBy" }, { path: "updatedBy" }];
  constructor(model) {
    super(model);
    this.model = model;
  }

  async findByEmail(email, includePassword = false) {
   // console.log(email, includePassword);

    let query = this.model.findByEmail(email);

    if (includePassword) {
      query = query.select("+password");
    }

    const data = await query;
    return { data };
  }
      async get( id ) {
        
        try {
            const item = await this.model.findById( id )

            if ( !item ) {
                throw new Error('NOT_FOUND_ERROR');
            }

            return { 'data': item.toJSON() };
        } catch ( errors ) {
            throw errors;
        }
    }
}

module.exports = { UserService };
