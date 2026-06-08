const express = require('express')
const cors = require('cors')
const app = express()
require("dotenv").config()
const PORT = process.env.PORT || 3300

app.use(cors())
app.use(express.json())

const siswaRoutes = require('./Router/siswaRoute');

app.use('/api', siswaRoutes);

app.get("/", (req, res) => {
    res.send("yoi")
})

app.use((err, req, res, next) => {
    console.error("LOG ERROR SERVER:", err.stack);
    res.status(500).json({
        message: "Terjadi kesalahan internal pada server!",
        error: err.message
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
})

module.exports = app;