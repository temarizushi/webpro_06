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

// イオンモール太田の店舗データ
// 2026年12月25日に公式案内を確認。
// このシステム用の5ジャンルから各6店舗、合計30店舗を掲載。
let shops = [
  // ファッション：6店舗
  {
    id: 1,
    name: "GU",
    floor: 1,
    genre: "ファッション",
    description: "メンズ・レディース・キッズの衣料品を扱う店舗。"
  },
  {
    id: 2,
    name: "グローバルワーク",
    floor: 1,
    genre: "ファッション",
    description: "家族向けのカジュアルな衣料品を扱う店舗。"
  },
  {
    id: 3,
    name: "WEGO",
    floor: 2,
    genre: "ファッション",
    description: "メンズ・レディースの衣料品や雑貨を扱う店舗。"
  },
  {
    id: 4,
    name: "アメリカンホリック",
    floor: 1,
    genre: "ファッション",
    description: "カジュアルな衣料品を扱う店舗。"
  },
  {
    id: 5,
    name: "アクシーズファム",
    floor: 1,
    genre: "ファッション",
    description: "レディースの衣料品を中心に扱う店舗。"
  },
  {
    id: 6,
    name: "coen",
    floor: 1,
    genre: "ファッション",
    description: "メンズ・レディースのカジュアル衣料を扱う店舗。"
  },

  // 雑貨・生活用品：6店舗
  {
    id: 7,
    name: "無印良品",
    floor: 1,
    genre: "雑貨・生活用品",
    description: "生活雑貨・衣料品・食品を扱う店舗。"
  },
  {
    id: 8,
    name: "DAISO",
    floor: 2,
    genre: "雑貨・生活用品",
    description: "日用品や生活雑貨を扱う100円ショップ。"
  },
  {
    id: 9,
    name: "3COINS＋plus",
    floor: 2,
    genre: "雑貨・生活用品",
    description: "生活に使う雑貨や小物を扱う店舗。"
  },
  {
    id: 10,
    name: "Standard Products",
    floor: 2,
    genre: "雑貨・生活用品",
    description: "日常生活で使う生活雑貨を扱う店舗。"
  },
  {
    id: 11,
    name: "HANDS",
    floor: 1,
    genre: "雑貨・生活用品",
    description: "暮らしに役立つ雑貨を扱う店舗。"
  },
  {
    id: 12,
    name: "Flying Tiger Copenhagen",
    floor: 1,
    genre: "雑貨・生活用品",
    description: "生活雑貨や小物を扱う店舗。"
  },

  // 飲食：6店舗
  {
    id: 13,
    name: "マクドナルド",
    floor: 2,
    genre: "飲食",
    description: "ハンバーガーを中心とするファストフード店。"
  },
  {
    id: 14,
    name: "はなまるうどん",
    floor: 2,
    genre: "飲食",
    description: "讃岐うどんを提供する店舗。"
  },
  {
    id: 15,
    name: "カプリチョーザ",
    floor: 1,
    genre: "飲食",
    description: "パスタやピザを提供するレストラン。"
  },
  {
    id: 16,
    name: "とんかつ和幸",
    floor: 1,
    genre: "飲食",
    description: "とんかつを中心とする和食店。"
  },
  {
    id: 17,
    name: "牛角焼肉食堂",
    floor: 2,
    genre: "飲食",
    description: "焼肉定食や丼を提供する店舗。"
  },
  {
    id: 18,
    name: "しゃぶ菜",
    floor: 1,
    genre: "飲食",
    description: "しゃぶしゃぶを提供するレストラン。"
  },

  // カフェ・スイーツ：6店舗
  {
    id: 19,
    name: "スターバックス コーヒー レストラン街店",
    floor: 1,
    genre: "カフェ・スイーツ",
    description: "コーヒーなどの飲み物を提供する店舗。"
  },
  {
    id: 20,
    name: "コメダ珈琲店",
    floor: 1,
    genre: "カフェ・スイーツ",
    description: "コーヒーなどを提供する喫茶店。"
  },
  {
    id: 21,
    name: "ゴンチャ",
    floor: 1,
    genre: "カフェ・スイーツ",
    description: "お茶を使ったドリンクを提供する店舗。"
  },
  {
    id: 22,
    name: "サーティワンアイスクリーム",
    floor: 2,
    genre: "カフェ・スイーツ",
    description: "アイスクリームを販売する店舗。"
  },
  {
    id: 23,
    name: "ビアードパパ",
    floor: 1,
    genre: "カフェ・スイーツ",
    description: "シュークリームを販売する店舗。"
  },
  {
    id: 24,
    name: "ミスタードーナツ",
    floor: 2,
    genre: "カフェ・スイーツ",
    description: "ドーナツを中心に販売する店舗。"
  },

  // サービス：6店舗
  {
    id: 25,
    name: "HIS",
    floor: 2,
    genre: "サービス",
    description: "旅行の相談や予約を受け付ける旅行代理店。"
  },
  {
    id: 26,
    name: "JTB",
    floor: 1,
    genre: "サービス",
    description: "旅行の相談や申し込みを受け付ける店舗。"
  },
  {
    id: 27,
    name: "スタジオアリス",
    floor: 2,
    genre: "サービス",
    description: "子どもや家族の記念写真を撮影する写真館。"
  },
  {
    id: 28,
    name: "スマートクール",
    floor: 2,
    genre: "サービス",
    description: "スマートフォンの修理を行う店舗。"
  },
  {
    id: 29,
    name: "マジックミシン",
    floor: 2,
    genre: "サービス",
    description: "洋服のサイズ直しなどを行う店舗。"
  },
  {
    id: 30,
    name: "ほしのドライ",
    floor: 1,
    genre: "サービス",
    description: "衣類のクリーニングを受け付ける店舗。"
  }
];

let nextShopId = shops.length + 1;

// APEXのキャラクターデータ
// 2026年12月25日時点の全28人。
// 本名はカタカナで表記。
// birthplaceは主に公式プロフィールの母星を参照。
// abilityには戦術アビリティの名前と簡単な説明を掲載。
let legends = [
  {
    id: 1,
    name: "レイス",
    realName: "レネイ・ホープ・ブラジー",
    birthplace: "タイフォン",
    ability: "虚空へ：攻撃を避けながら移動する。"
  },
  {
    id: 2,
    name: "ブラッドハウンド",
    realName: "ブラッドハウンド",
    birthplace: "タロス",
    ability: "全能の目：前方の敵や罠を探知する。"
  },
  {
    id: 3,
    name: "ジブラルタル",
    realName: "マコア・ジブラルタル",
    birthplace: "ソラス",
    ability: "プロテクトドーム：ドーム状の盾を展開する。"
  },
  {
    id: 4,
    name: "ライフライン",
    realName: "アジェイ・チェ",
    birthplace: "プサマテ",
    ability: "D.O.C.ヒールドローン：ドローンで味方を回復する。"
  },
  {
    id: 5,
    name: "パスファインダー",
    realName: "パスファインダー",
    birthplace: "プサマテ",
    ability: "グラップリングフック：フックで素早く移動する。"
  },
  {
    id: 6,
    name: "バンガロール",
    realName: "アニータ・ウィリアムズ",
    birthplace: "グリダイアン",
    ability: "スモークランチャー：煙で視界を遮る。"
  },
  {
    id: 7,
    name: "コースティック",
    realName: "アレクサンダー・ノックス",
    birthplace: "ガイア",
    ability: "Noxガストラップ：毒ガスの罠を置く。"
  },
  {
    id: 8,
    name: "ミラージュ",
    realName: "エリオット・ウィット",
    birthplace: "ソラス",
    ability: "サイクアウト：分身で敵を惑わす。"
  },
  {
    id: 9,
    name: "オクタン",
    realName: "オクタビオ・シルバ",
    birthplace: "プサマテ",
    ability: "興奮剤：体力を消費して加速する。"
  },
  {
    id: 10,
    name: "ワットソン",
    realName: "ナタリー・パケット",
    birthplace: "ソラス",
    ability: "周辺セキュリティ：電気フェンスを設置する。"
  },
  {
    id: 11,
    name: "クリプト",
    realName: "パク・テジュン",
    birthplace: "ガイア",
    ability: "スパイドローン：ドローンで偵察する。"
  },
  {
    id: 12,
    name: "レヴナント",
    realName: "カレブ・クロス",
    birthplace: "ソラス",
    ability: "シャドウパウンス：前方へ大きく跳躍する。"
  },
  {
    id: 13,
    name: "ローバ",
    realName: "ローバ・アンドラーデ",
    birthplace: "不明（公式プロフィールの母星欄は「なし」）",
    ability: "盗賊の相棒：投げたブレスレットの位置へ移動する。"
  },
  {
    id: 14,
    name: "ランパート",
    realName: "ラムヤ・パリーク",
    birthplace: "ガイア",
    ability: "増幅バリケード：射撃を強化する壁を設置する。"
  },
  {
    id: 15,
    name: "ホライゾン",
    realName: "マリー・ソマーズ",
    birthplace: "プサマテ",
    ability: "グラビティリフト：重力装置で上昇する。"
  },
  {
    id: 16,
    name: "ヒューズ",
    realName: "ウォルター・フィッツロイ",
    birthplace: "サルボ",
    ability: "ナックルクラスター：連続爆発する爆弾を放つ。"
  },
  {
    id: 17,
    name: "ヴァルキリー",
    realName: "カイリ・イマハラ",
    birthplace: "アンジェリア",
    ability: "ミサイルスワーム：小型ミサイルを発射する。"
  },
  {
    id: 18,
    name: "シア",
    realName: "オビ・エドラシム",
    birthplace: "ボレアス",
    ability: "フォーカス・オブ・アテンション：壁越しの敵を探知する。"
  },
  {
    id: 19,
    name: "アッシュ",
    realName: "アシュレイ・リード",
    birthplace: "不明",
    ability: "アークスネア：投げた装置で敵を拘束する。"
  },
  {
    id: 20,
    name: "マッドマギー",
    realName: "マーガレット・コヒーレ",
    birthplace: "サルボ",
    ability: "ライオットドリル：障害物越しに炎で攻撃する。"
  },
  {
    id: 21,
    name: "ニューキャッスル",
    realName: "ジャクソン・ウィリアムズ",
    birthplace: "グリダイアン",
    ability: "モバイルプロテクター：移動する盾を展開する。"
  },
  {
    id: 22,
    name: "ヴァンテージ",
    realName: "シオマラ・コントレラス",
    birthplace: "パゴス",
    ability: "エコーロケーション：相棒エコーの位置へ跳ぶ。"
  },
  {
    id: 23,
    name: "カタリスト",
    realName: "トレッサ・クリスタル・スミス",
    birthplace: "ボレアス",
    ability: "スパイクストリップ：磁性流体の罠を設置する。"
  },
  {
    id: 24,
    name: "バリスティック",
    realName: "オーガスト・モンゴメリー・ブリンクマン",
    birthplace: "ガイア",
    ability: "ウィスラー：敵の武器を加熱する弾を撃つ。"
  },
  {
    id: 25,
    name: "コンジット",
    realName: "ロウェナ・ヴァレンティーナ・コーフィー・ディビーナ",
    birthplace: "ネクサス",
    ability: "レイディアントトランスファー：一時的なシールドを補充する。"
  },
  {
    id: 26,
    name: "オルター",
    realName: "インリン・ルイ",
    birthplace: "不明",
    ability: "ヴォイドパッセージ：壁を通り抜ける通路を作る。"
  },
  {
    id: 27,
    name: "スパロー",
    realName: "エネア・ダビデ・グアリーノ",
    birthplace: "プサマテ",
    ability: "トラッカーダーツ：敵を探知する矢を放つ。"
  },
  {
    id: 28,
    name: "アクセル",
    realName: "イサ・ウェグナー",
    birthplace: "サルボ",
    ability: "ニトロゲート：高速スライド用のゲートを置く。"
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