'use strict';
const { verifyToken } = require('../helpers/jwt');
const { User } = require('../models');


const authorization = (...allowedRoles) => {
    return (req, res, next) => {
        try {

            if (!req.loginInfo) {
                throw { name: "Unauthorized" };
            }

            if (!allowedRoles.includes(req.loginInfo.role)) {
                throw { name: "Forbidden" };
            }

            next(); 
        } catch (error) {
            next(error); 
        }
    };
};

module.exports = authorization;