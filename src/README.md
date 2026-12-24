# 劇用画面キットのソース
- kit/part1.html〜part5.js を順に連結すると screens.html になる（`cat part1.html part2.js part3.js part4.js part5.js > screens.html`）
- 公開用は ../k7x2q9m4/index.html（= screens.html）。画像は ../k7x2q9m4/assets/
- tools/render.py：PNG書き出し（Playwright、`--both` で写真入り＋グリーンバック）
- tools/ime.py：ローマ字入力データ（G03・G09）の生成
- 公開時は viewport に viewport-fit=cover を足す（iPhoneのホーム画面表示用）。manifest.json と icon.png も一緒に置く
