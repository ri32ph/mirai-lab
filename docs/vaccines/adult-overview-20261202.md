# 大人の定期接種：対象年齢の一覧

成人の年齢ボタンを廃止し、対象となる年齢・時期を3行で表示。小児0～19歳と月齢選択は維持。

- 肺炎球菌の満65歳と、帯状疱疹の年度年齢を区別。
- 60～64歳の条件、毎年の接種、風しん特例、妊娠中の案内は別枠。
- 2027年4月1日以降の年度案内停止を維持。
- 直接表示：index.html?audience=adult#v-age-picker

## 確認

51境界ケース、1,224年齢・月齢組合せ、成人切替、小児へ戻る操作、直接リンク、年度切替の自動確認に合格。
ブラウザでPC、390px、320px、文字拡大を確認。横方向のはみ出しなし。

## 対象年齢の照合（2026年12月2日）

- https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/kenkou/kekkaku-kansenshou/yobou-sesshu/vaccine/pneumococcus-senior/index.html
- https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/kenkou/kekkaku-kansenshou/yobou-sesshu/vaccine/shingles/index.html

既存の接種候補データ・条件判定は変更していない。ビルダーは今回キャッシュ識別子のみ同期し、最新の公開用HTMLの他セクションは保持した。
