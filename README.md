# marketlab-manual

LINEハーネス運用マニュアル(社内向け)。VitePress + Vercel で公開しています。

## 目的

全部署横断で使う LINE 公式アカウント一元管理システム「LINEハーネス」の使い方を、運用担当者向けにまとめる。

- システム本体: [marketLab-tech/marketlab](https://github.com/marketLab-tech/marketlab)(設計書・開発ログ)
- 本マニュアル: 運用担当者(CS / 営業 / マーケ)が日常業務で参照する操作ガイド

## 対象読者

- **CS 担当**: 友だち対応、掘り起こし配信、ラベル運用
- **営業担当**: 商談ステータス管理、担当クローザー割り振り
- **マーケ担当**: ステップ配信、流入経路、月次レポート

## 構成

ハイブリッド型:

- **役割別クイックスタート**(`docs/quickstart/`):自分の業務でよく使う機能をまとめて読む
- **機能リファレンス**(`docs/features/`):1 機能ごとの詳細
- **作業レシピ**(`docs/recipes/`):やりたいことから手順を逆引き
- **トラブルシュート**(`docs/troubleshooting/`):よくある問題と対処
- **用語集**(`docs/glossary/`):

## ローカル開発

```bash
# 初回のみ
npm install

# 開発サーバ起動 → http://localhost:5173
npm run docs:dev
```

## ビルド

```bash
npm run docs:build
# 出力: docs/.vitepress/dist
```

## 公開

Vercel で marketLab-tech/marketlab-manual を Import すると自動デプロイされます。`vercel.json` でビルドコマンドと出力ディレクトリを指定済み。

公開 URL: 準備中(Vercel デプロイ後にここに追記)

## ステータス

**MVP 段階リリース中**。最頻用の 5 機能(★印)から中身を整え、その他は「準備中」プレースホルダーで枠だけ用意してあります。
