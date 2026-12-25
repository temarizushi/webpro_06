"use strict";

const express = require("express");
const path = require("path");
const app = express();

app.set("view engine", "ejs");

app.use("/public", express.static(path.join(__dirname + "/public")));
app.use(express.urlencoded({ extended: true }));

// 平成仮面ライダーのデータ
// テーマは作品の内容を紹介するための要約。
// finalFormにはテレビシリーズの代表的な最終強化フォームを掲載。
let riders = [
  {
    id: 1,
    name: "仮面ライダークウガ",
    motif: "クワガタ",
    theme: "人々の笑顔を守るための戦い",
    finalForm: "アルティメットフォーム"
  },
  {
    id: 2,
    name: "仮面ライダーアギト",
    motif: "ドラゴン",
    theme: "人間の進化と自分の居場所",
    finalForm: "シャイニングフォーム"
  },
  {
    id: 3,
    name: "仮面ライダー龍騎",
    motif: "龍・カード",
    theme: "願いと正義をめぐるライダー同士の戦い",
    finalForm: "龍騎サバイブ"
  },
  {
    id: 4,
    name: "仮面ライダーファイズ",
    motif: "ギリシャ文字のΦ・携帯電話",
    theme: "人間とオルフェノクの共存",
    finalForm: "ブラスターフォーム"
  },
  {
    id: 5,
    name: "仮面ライダーブレイド",
    motif: "カブトムシ・トランプ",
    theme: "運命に立ち向かう意志と仲間との絆",
    finalForm: "キングフォーム"
  },
  {
    id: 6,
    name: "仮面ライダー響鬼",
    motif: "鬼・楽器",
    theme: "鍛錬と師弟の成長",
    finalForm: "装甲響鬼（アームドヒビキ）"
  },
  {
    id: 7,
    name: "仮面ライダーカブト",
    motif: "カブトムシ",
    theme: "人間と人間に擬態するワームとの戦い",
    finalForm: "ハイパーフォーム"
  },
  {
    id: 8,
    name: "仮面ライダー電王",
    motif: "電車・昔話",
    theme: "時間と記憶、仲間との絆",
    finalForm: "ライナーフォーム"
  },
  {
    id: 9,
    name: "仮面ライダーキバ",
    motif: "吸血鬼・コウモリ",
    theme: "親子二代の運命と種族を超えた愛",
    finalForm: "エンペラーフォーム"
  },
  {
    id: 10,
    name: "仮面ライダーディケイド",
    motif: "カード・バーコード",
    theme: "さまざまな世界を巡る旅と自分の居場所",
    finalForm: "コンプリートフォーム"
  },
  {
    id: 11,
    name: "仮面ライダーダブル",
    motif: "左右で異なる姿・ガイアメモリ",
    theme: "風都を守る探偵と相棒の絆",
    finalForm: "サイクロンジョーカーエクストリーム"
  },
  {
    id: 12,
    name: "仮面ライダーオーズ",
    motif: "動物・メダル",
    theme: "欲望と人を助けるための力",
    finalForm: "プトティラ コンボ"
  },
  {
    id: 13,
    name: "仮面ライダーフォーゼ",
    motif: "宇宙・ロケット",
    theme: "学園生活と友情",
    finalForm: "コズミックステイツ"
  },
  {
    id: 14,
    name: "仮面ライダーウィザード",
    motif: "魔法・指輪",
    theme: "絶望を乗り越える希望",
    finalForm: "インフィニティースタイル"
  },
  {
    id: 15,
    name: "仮面ライダー鎧武",
    motif: "果物・鎧武者",
    theme: "変化する世界に向き合う若者たちの選択",
    finalForm: "極アームズ"
  },
  {
    id: 16,
    name: "仮面ライダードライブ",
    motif: "自動車",
    theme: "刑事としての正義と仲間への信頼",
    finalForm: "タイプトライドロン"
  },
  {
    id: 17,
    name: "仮面ライダーゴースト",
    motif: "幽霊・偉人",
    theme: "命の大切さと人とのつながり",
    finalForm: "ムゲン魂"
  },
  {
    id: 18,
    name: "仮面ライダーエグゼイド",
    motif: "ゲーム・医療",
    theme: "医療とゲームを通じて命を救う",
    finalForm: "ムテキゲーマー"
  },
  {
    id: 19,
    name: "仮面ライダービルド",
    motif: "科学実験・動物と機械",
    theme: "科学の責任と平和への願い",
    finalForm: "ジーニアスフォーム"
  },
  {
    id: 20,
    name: "仮面ライダージオウ",
    motif: "時計",
    theme: "未来の選択とライダーの歴史",
    finalForm: "グランドジオウ"
  }
];

let nextRiderId = riders.length + 1;

// 店舗のデータ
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

// APEXのキャラクターデータ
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
  res.render("report_index");
});

// 平成仮面ライダーの一覧
app.get("/rider", (req, res) => {
  res.render("rider", { data: riders });
});

// 平成仮面ライダーの追加画面
app.get("/rider/create", (req, res) => {
  res.redirect("/public/rider_new.html");
});

// 平成仮面ライダーの編集画面
app.get("/rider/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = riders[number];

  res.render("rider_edit", { id: number, data: detail });
});

// 平成仮面ライダーの詳細
app.get("/rider/:number", (req, res) => {
  const number = req.params.number;
  const detail = riders[number];

  res.render("rider_detail", { id: number, data: detail });
});

// 平成仮面ライダーの追加処理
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

// 平成仮面ライダーの更新処理
app.post("/rider/update/:number", (req, res) => {
  const number = req.params.number;

  riders[number].name = req.body.name;
  riders[number].motif = req.body.motif;
  riders[number].theme = req.body.theme;
  riders[number].finalForm = req.body.finalForm;

  res.redirect("/rider");
});

// 平成仮面ライダーの削除処理
app.post("/rider/delete/:number", (req, res) => {
  riders.splice(req.params.number, 1);

  res.redirect("/rider");
});

// 店舗の一覧
app.get("/aeon", (req, res) => {
  res.render("aeon", { data: shops });
});

// 店舗の追加画面
app.get("/aeon/create", (req, res) => {
  res.redirect("/public/aeon_new.html");
});

// 店舗の編集画面
app.get("/aeon/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = shops[number];

  res.render("aeon_edit", { id: number, data: detail });
});

// 店舗の詳細
app.get("/aeon/:number", (req, res) => {
  const number = req.params.number;
  const detail = shops[number];

  res.render("aeon_detail", { id: number, data: detail });
});

// 店舗の追加処理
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

// APEXのキャラクター一覧
app.get("/apex", (req, res) => {
  res.render("apex", { data: legends });
});

// APEXのキャラクター追加画面
app.get("/apex/create", (req, res) => {
  res.redirect("/public/apex_new.html");
});

// APEXのキャラクター編集画面
app.get("/apex/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = legends[number];

  res.render("apex_edit", { id: number, data: detail });
});

// APEXのキャラクター詳細
app.get("/apex/:number", (req, res) => {
  const number = req.params.number;
  const detail = legends[number];

  res.render("apex_detail", { id: number, data: detail });
});

// APEXのキャラクター追加処理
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

// APEXのキャラクター更新処理
app.post("/apex/update/:number", (req, res) => {
  const number = req.params.number;

  legends[number].name = req.body.name;
  legends[number].realName = req.body.realName;
  legends[number].birthplace = req.body.birthplace;
  legends[number].ability = req.body.ability;

  res.redirect("/apex");
});

// APEXのキャラクター削除処理
app.post("/apex/delete/:number", (req, res) => {
  legends.splice(req.params.number, 1);

  res.redirect("/apex");
});

// サーバーの起動
app.listen(8080, () => {
  console.log("http://localhost:8080 で起動しました");
});