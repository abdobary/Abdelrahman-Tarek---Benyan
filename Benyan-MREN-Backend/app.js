/*
    Dontenv
    express
    middleware json
    simple logger
    connection DB
    port
    Run server
*/

require("dotenv").config();
const express = require("express");
const app = express();
const { connectedDB } = require("./config/db");

app.use(express.json());

if (process.env.NODE_ENV === "dev") {
    app.use((req, res, next) => {
        console.log(`${req.method} ${req.originalUrl}`)
        next();
    })
}

app.get("/test", (req, res) => {
    res.json({ msg: "test route" })
})

connectedDB();
const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Server is running ${port}`)
})