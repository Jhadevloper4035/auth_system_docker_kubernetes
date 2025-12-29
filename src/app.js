const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const { mode } = require("./config/index.js")




const app = express();



app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));





app.get("/", (req, res) => {

    const uptimeSeconds = process.uptime();
    const hours = Math.floor(uptimeSeconds / 3600);
    const minutes = Math.floor((uptimeSeconds % 3600) / 60);
    const seconds = Math.floor(uptimeSeconds % 60);

    res.status(200).send({
        message: "Server is healthy and runnings fine!",
        Server: mode,
        runningFor: `${hours} hours ${minutes} minutes ${seconds} seconds`,
        ok: true
    });
})



module.exports = app;



