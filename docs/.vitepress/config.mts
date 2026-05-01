import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: 'LINEハーネス 運用マニュアル',
  description: '全部署横断で使う LINE 公式アカウント一元管理システムの運用マニュアル',
  lang: 'ja-JP',
  lastUpdated: true,
  cleanUrls: true,

  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config

    nav: [
      { text: 'ホーム', link: '/' },
      {
        text: 'クイックスタート',
        items: [
          { text: 'CS担当向け', link: '/quickstart/cs' },
          { text: '営業担当向け', link: '/quickstart/sales' },
          { text: 'マーケ担当向け', link: '/quickstart/marketing' },
        ],
      },
      { text: '機能リファレンス', link: '/features/account' },
      { text: 'レシピ', link: '/recipes/' },
      { text: 'トラブルシュート', link: '/troubleshooting/' },
      { text: '用語集', link: '/glossary/' },
    ],

    sidebar: {
      '/intro/': [
        {
          text: 'はじめに',
          items: [{ text: 'システム概要', link: '/intro/overview' }],
        },
      ],

      '/quickstart/': [
        {
          text: 'クイックスタート',
          items: [
            { text: 'CS担当向け', link: '/quickstart/cs' },
            { text: '営業担当向け', link: '/quickstart/sales' },
            { text: 'マーケ担当向け', link: '/quickstart/marketing' },
          ],
        },
      ],

      '/features/': [
        {
          text: '基本',
          items: [
            { text: 'アカウント管理 ★', link: '/features/account' },
            { text: 'チャット ★', link: '/features/chat' },
          ],
        },
        {
          text: '配信',
          items: [
            { text: 'ステップ配信 ★', link: '/features/delivery/step' },
            { text: '予約配信', link: '/features/delivery/scheduled' },
            { text: 'リマインダ配信', link: '/features/delivery/reminder' },
            { text: 'メルマガ', link: '/features/delivery/newsletter' },
            { text: '掘り起こし配信', link: '/features/delivery/digup' },
            { text: 'SMS配信', link: '/features/delivery/sms' },
          ],
        },
        {
          text: '読者管理',
          items: [
            { text: 'ラベル', link: '/features/readers/labels' },
            { text: '独自置き換え文字', link: '/features/readers/custom-fields' },
            { text: '流入経路 ★', link: '/features/readers/inflow' },
            { text: 'アクションルール', link: '/features/readers/action-rules' },
          ],
        },
        {
          text: 'その他の機能',
          items: [
            { text: 'リッチメニュー', link: '/features/richmenu' },
            { text: '登録フォーム', link: '/features/forms' },
            { text: 'アンケート', link: '/features/surveys' },
            { text: '月次レポート ★', link: '/features/reports' },
          ],
        },
      ],

      '/recipes/': [
        {
          text: 'レシピ',
          items: [{ text: '作業レシピ集', link: '/recipes/' }],
        },
      ],

      '/troubleshooting/': [
        {
          text: 'トラブルシュート',
          items: [{ text: 'よくある問題', link: '/troubleshooting/' }],
        },
      ],

      '/glossary/': [
        {
          text: '用語集',
          items: [{ text: '用語一覧', link: '/glossary/' }],
        },
      ],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/marketLab-tech/marketlab-manual' },
    ],

    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: 'マニュアルを検索', buttonAriaLabel: 'マニュアルを検索' },
              modal: {
                noResultsText: '該当する結果がありません',
                resetButtonTitle: '検索をリセット',
                footer: {
                  selectText: '選択',
                  navigateText: '移動',
                  closeText: '閉じる',
                },
              },
            },
          },
        },
      },
    },

    docFooter: {
      prev: '前のページ',
      next: '次のページ',
    },

    outline: {
      level: [2, 3],
      label: '目次',
    },

    lastUpdatedText: '最終更新',

    footer: {
      message: '社内利用限定',
      copyright: 'Copyright © marketLab-tech',
    },
  },
})
