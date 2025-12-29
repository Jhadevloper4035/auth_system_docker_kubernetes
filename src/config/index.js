
const path = require('path');

const env = process.env.NODE_ENV || 'development';
require('dotenv').config({
    path: path.resolve(__dirname, `../../.env.${env}`)
});


const config = {

    development : {
        mode : process.env.NODE_ENV,
        port : process.env.APP_PORT ,
        db : {
            dbuser : process.env.DB_USER,
            dbpassword : process.env.DB_PASSWORD,
            dbhost : process.env.DB_HOST, 
            dbname : process.env.DB_NAME,
            uri : process.env.DB_URI || `mongodb://${process.env.DB_USER}:${process.env.DB_PASSWORD}@${process.env.DB_HOST}:27017/${process.env.DB_NAME}`
        
    },
    production : {
        mode : process.env.NODE_ENV,
        port : process.env.PORT 
    },
    test : {
        mode : process.env.NODE_ENV,
        port : process.env.PORT ,
    }
}

};

module.exports = config[env];




