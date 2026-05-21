const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const { required } = require("joi");

const adminSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, "Username is required"],
    },
    email: {
        type: String,
        required: [true, "Email is required"],
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        minlength: 6,
    }
}, { timestamps: true })

adminSchema.pre("save", async function (next) { // if u used arrow func dont pass next
    if (!this.isModified("password")) return next();
    this.password = await bcrypt.hash(this.password, 10);
})

adminSchema.methods.comparePassword = async function(matchedPassword) {
    return await bcrypt.compare(matchedPassword, this.password);
}

const admin = mongoose.model("Admin", adminSchema);

module.exports = admin;

// search for encapsullation   // concept seed