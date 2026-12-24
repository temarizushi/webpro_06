"use strict";

const express = require("express");
const app = express();

app.set("view engine", "ejs");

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

// トップページ
app.get("/", (req, res) => {
  res.send("平成仮面ライダー説明システム");
});

// 一覧表示
app.get("/rider", (req, res) => {
  res.render("rider", { data: riders });
});

// 詳細表示
app.get("/rider/:number", (req, res) => {
  const number = req.params.number;
  const detail = riders[number];

  res.render("rider_detail", { data: detail });
});

// サーバの起動
app.listen(8080, () => {
  console.log("http://localhost:8080 で起動しました");
});