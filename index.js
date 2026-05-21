const express = require("express");
const app = express();
const path = require("path");
const mongoose = require("mongoose");
const MONGO_URL = "mongodb://127.0.0.1:27017/edusphereinstitutebaddi"

app.use(express.urlencoded({extended: true}))
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static("public"));
app.use(express.static(path.join(__dirname, "public")));




main().then(() => {
    console.log("Connected to DB")
}).catch(err => console.log(err))

async function main(){
    await mongoose.connect(MONGO_URL)
};

app.get("/", (req,res)=>{
    res.render("home.ejs")
})

app.get("/courses", (req,res)=>{
    res.render("courses.ejs")
})

app.get("/enroll", (req, res) => {
    res.render("enroll", { success: false });
});
app.post("/enroll", (req, res) => {
    const { name, course } = req.body;

    const message = `Hi Edusphere, I am ${name}. I want to enroll in ${course}.`;

    const encodedMessage = encodeURIComponent(message);

    res.render("enroll", { 
        success: true,
        whatsappLink: `https://wa.me/918278760812?text=${encodedMessage}`
    });
});

app.get("/contact", (req, res) => {
    res.render("contact", { success: false });
});

app.post("/contact", (req, res) => {
    console.log(req.body); // later store in DB
    res.render("contact", { success: true });
});

app.get("/privacy", (req, res) => {
    res.render("privacy");
});

app.get("/refund", (req, res) => {
    res.render("refund");
});

app.get("/terms", (req, res) => {
    res.render("terms");
});

app.get("/about", (req, res) => {
    res.render("about");
});









app.listen(8080, ()=>{
    console.log("Listening to the port.")
})