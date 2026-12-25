"use strict";

const express = require("express");
const path = require("path");
const app = express();

app.set("view engine", "ejs");

app.use("/public", express.static(path.join(__dirname + "/public")));
app.use(express.urlencoded({ extended: true }));

// 仮面ライダーのデータ
let riders = [
  { id: 1, name: "仮面ライダークウガ", motif: "", theme: "", finalForm: "" },
  { id: 2, name: "仮面ライダーアギト", motif: "", theme: "", finalForm: "" },
  { id: 3, name: "仮面ライダー龍騎", motif: "", theme: "", finalForm: "" },
  { id: 4, name: "仮面ライダーファイズ", motif: "", theme: "", finalForm: "" },
  { id: 5, name: "仮面ライダーブレイド", motif: "", theme: "", finalForm: "" },
  { id: 6, name: "仮面ライダー響鬼", motif: "", theme: "", finalForm: "" },
  { id: 7, name: "仮面ライダーカブト", motif: "", theme: "", finalForm: "" },
  { id: 8, name: "仮面ライダー電王", motif: "", theme: "", finalForm: "" },
  { id: 9, name: "仮面ライダーキバ", motif: "", theme: "", finalForm: "" },
  { id: 10, name: "仮面ライダーディケイド", motif: "", theme: "", finalForm: "" },
  { id: 11, name: "仮面ライダーダブル", motif: "", theme: "", finalForm: "" },
  { id: 12, name: "仮面ライダーオーズ", motif: "", theme: "", finalForm: "" },
  { id: 13, name: "仮面ライダーフォーゼ", motif: "", theme: "", finalForm: "" },
  { id: 14, name: "仮面ライダーウィザード", motif: "", theme: "", finalForm: "" },
  { id: 15, name: "仮面ライダー鎧武", motif: "", theme: "", finalForm: "" },
  { id: 16, name: "仮面ライダードライブ", motif: "", theme: "", finalForm: "" },
  { id: 17, name: "仮面ライダーゴースト", motif: "", theme: "", finalForm: "" },
  { id: 18, name: "仮面ライダーエグゼイド", motif: "", theme: "", finalForm: "" },
  { id: 19, name: "仮面ライダービルド", motif: "", theme: "", finalForm: "" },
  { id: 20, name: "仮面ライダージオウ", motif: "", theme: "", finalForm: "" }
];

let nextRiderId = riders.length + 1;

// 店舗のデータ（動作確認用の仮データ）
let shops = [
  {
    id: 1,
    name: "確認用店舗",
    floor: 1,
    genre: "確認用",
    description: "動作確認用の仮データ"
  }
];

let nextShopId = shops.length + 1;

// APEXキャラクターのデータ
let legends = [
  {
    id: 1,
    name: "レイス",
    realName: "",
    birthplace: "",
    ability: ""
  },
  {
    id: 2,
    name: "ブラッドハウンド",
    realName: "",
    birthplace: "",
    ability: ""
  }
];

let nextLegendId = legends.length + 1;

// トップページ
app.get("/", (req, res) => {
  res.send("平成仮面ライダー説明システム");
});

// 仮面ライダーの一覧表示
app.get("/rider", (req, res) => {
  res.render("rider", { data: riders });
});

// 仮面ライダーの新規登録画面
app.get("/rider/create", (req, res) => {
  res.redirect("/public/rider_new.html");
});

// 仮面ライダーの編集画面
app.get("/rider/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = riders[number];

  res.render("rider_edit", { id: number, data: detail });
});

// 仮面ライダーの詳細表示
app.get("/rider/:number", (req, res) => {
  const number = req.params.number;
  const detail = riders[number];

  res.render("rider_detail", { id: number, data: detail });
});

// 仮面ライダーの新規登録処理
app.post("/rider", (req, res) => {
  const id = nextRiderId;
  const name = req.body.name;
  const motif = req.body.motif;
  const theme = req.body.theme;
  const finalForm = req.body.finalForm;

  riders.push({
    id: id,
    name: name,
    motif: motif,
    theme: theme,
    finalForm: finalForm
  });

  nextRiderId += 1;

  res.redirect("/rider");
});

// 仮面ライダーの更新処理
app.post("/rider/update/:number", (req, res) => {
  const number = req.params.number;

  riders[number].name = req.body.name;
  riders[number].motif = req.body.motif;
  riders[number].theme = req.body.theme;
  riders[number].finalForm = req.body.finalForm;

  res.redirect("/rider");
});

// 仮面ライダーの削除処理
app.post("/rider/delete/:number", (req, res) => {
  riders.splice(req.params.number, 1);

  res.redirect("/rider");
});

// 店舗の一覧表示
app.get("/aeon", (req, res) => {
  res.render("aeon", { data: shops });
});

// 店舗の新規登録画面
app.get("/aeon/create", (req, res) => {
  res.redirect("/public/aeon_new.html");
});

// 店舗の編集画面
app.get("/aeon/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = shops[number];

  res.render("aeon_edit", { id: number, data: detail });
});

// 店舗の詳細表示
app.get("/aeon/:number", (req, res) => {
  const number = req.params.number;
  const detail = shops[number];

  res.render("aeon_detail", { id: number, data: detail });
});

// 店舗の新規登録処理
app.post("/aeon", (req, res) => {
  const id = nextShopId;
  const name = req.body.name;
  const floor = Number(req.body.floor);
  const genre = req.body.genre;
  const description = req.body.description;

  shops.push({
    id: id,
    name: name,
    floor: floor,
    genre: genre,
    description: description
  });

  nextShopId += 1;

  res.redirect("/aeon");
});

// 店舗の更新処理
app.post("/aeon/update/:number", (req, res) => {
  const number = req.params.number;

  shops[number].name = req.body.name;
  shops[number].floor = Number(req.body.floor);
  shops[number].genre = req.body.genre;
  shops[number].description = req.body.description;

  res.redirect("/aeon");
});

// 店舗の削除処理
app.post("/aeon/delete/:number", (req, res) => {
  shops.splice(req.params.number, 1);

  res.redirect("/aeon");
});

// APEXキャラクターの一覧表示
app.get("/apex", (req, res) => {
  res.render("apex", { data: legends });
});

// APEXキャラクターの新規登録画面
app.get("/apex/create", (req, res) => {
  res.redirect("/public/apex_new.html");
});

// APEXキャラクターの編集画面
app.get("/apex/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = legends[number];

  res.render("apex_edit", { id: number, data: detail });
});

// APEXキャラクターの詳細表示
app.get("/apex/:number", (req, res) => {
  const number = req.params.number;
  const detail = legends[number];

  res.render("apex_detail", { id: number, data: detail });
});

// APEXキャラクターの新規登録処理
app.post("/apex", (req, res) => {
  const id = nextLegendId;
  const name = req.body.name;
  const realName = req.body.realName;
  const birthplace = req.body.birthplace;
  const ability = req.body.ability;

  legends.push({
    id: id,
    name: name,
    realName: realName,
    birthplace: birthplace,
    ability: ability
  });

  nextLegendId += 1;

  res.redirect("/apex");
});

// APEXキャラクターの更新処理
app.post("/apex/update/:number", (req, res) => {
  const number = req.params.number;

  legends[number].name = req.body.name;
  legends[number].realName = req.body.realName;
  legends[number].birthplace = req.body.birthplace;
  legends[number].ability = req.body.ability;

  res.redirect("/apex");
});

// APEXキャラクターの削除処理
app.post("/apex/delete/:number", (req, res) => {
  legends.splice(req.params.number, 1);

  res.redirect("/apex");
});

// サーバの起動
app.listen(8080, () => {
  console.log("http://localhost:8080 で起動しました");
});