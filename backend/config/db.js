const { default: mongoose } = require("mongoose");

exports.dbConfig = mongoose.connect("mongodb://localhost:27017/blog-System")

    .then(() => {
        console.log("connect MongoDB")
    })
    .catch((err) => {
        console.log(`err : ${err}`)
    })