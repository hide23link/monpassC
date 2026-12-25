#!/usr/bin/env node
// public/index.html・public/manifest.webmanifest内のタイトルを、指定したタイトルに
// 置き換える。scripts/setup.shから呼ばれる。今のタイトルが何であっても置き換える
// (一度変えた後でも、もう一度変更できる)。置換先が見つからなければエラーで終わる。
import { readFileSync, writeFileSync } from "node:fs";

const title = process.argv[2];
if (!title) {
  console.error("Usage: node scripts/set-app-title.mjs <title>");
  process.exit(1);
}

// 見つからないまま「設定しました」と表示しないように確認してから置き換える。
// 置換後の文字列は関数で渡す(タイトル中の`$&`などが解釈されないように)。
function replaceTitle(text, pattern, value, file) {
  if (!pattern.test(text)) {
    console.error(`${file} のタイトルの位置が見つかりません。`);
    process.exit(1);
  }
  return text.replace(pattern, (_, before, after) => `${before}${value}${after}`);
}

const htmlTitle = title.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

let html = readFileSync("public/index.html", "utf8");
html = replaceTitle(html, /(<title>)[^<]*(<\/title>)/, htmlTitle, "public/index.html");
html = replaceTitle(html, /(🎪 )[^<]*(<\/a>)/, htmlTitle, "public/index.html");

let manifest = readFileSync("public/manifest.webmanifest", "utf8");
manifest = replaceTitle(
  manifest,
  /("name": )"(?:[^"\\]|\\.)*"()/,
  JSON.stringify(title),
  "public/manifest.webmanifest",
);

writeFileSync("public/index.html", html, "utf8");
writeFileSync("public/manifest.webmanifest", manifest, "utf8");

console.log(`アプリのタイトルを「${title}」に設定しました。`);
