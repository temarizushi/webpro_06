"use strict";

const express = require("express");
const app = express();

app.set("view engine", "ejs");

let riders = [
  {
    id: 1,
    name: "仮面ライダークウガ",
    motif: "",
    theme: "",
    finalForm: ""
  }
];

app.get("/", (req, res) => {
  res.send("平成仮面ライダー説明システム");
});

app.get("/rider", (req, res) => {
  res.render("rider", { data: riders });
});

app.listen(8080, () => {
  console.log("http://localhost:8080 で起動しました");
});