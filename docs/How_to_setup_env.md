
# how to setup devlopment test and production env 

1. add NODE_ENV=devlopment / NODE_ENV=production / NODE_ENV=test in .env.devlopment / .env.production / .env.test

2. then add NODE_ENV=devlopment / NODE_ENV=production / NODE_ENV=test in start / run / test  command in package file with `npm instal cross-env` so it work on all os
eg..
```
scripts": {
    "dev": "cross-env NODE_ENV=development nodemon server.js",
    "start": "cross-env NODE_ENV=production node server.js",
    "test" : " cross-env NODE_ENV=test jest  --coverage  --runInBand     "
  },
  ```

3. then just read in config/index.js file using `const env = process.env.NODE_ENV || 'development' `
after env load correct env file by 

```
require('dotenv').config({
    path: path.resolve(__dirname, `../.env.${env}`)
});

````

make config with three env 

```
const config = {
    devlopment : {} ,
    production : {} , 
    test : {} , 

}
 
modules.exports = config[env] so it will break acc to env 

config.development   // if env === "development"
config.production    // if env === "production"
config.test          // if env === "test"


```
