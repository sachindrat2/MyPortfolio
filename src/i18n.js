import { createContext, useContext, useEffect, useMemo, useState } from 'react';

/*
 * Lightweight i18n: one dictionary per language, a context, and a hook.
 * To change any wording, edit the strings below. Keep the same keys in every language.
 */

export const LANGUAGES = [
  { code: 'en', label: 'English', short: 'EN', locale: 'en' },
  { code: 'ja', label: '日本語', short: '日本語', locale: 'ja' },
  { code: 'ne', label: 'नेपाली', short: 'नेपाली', locale: 'ne-NP' },
];

const en = {
  meta: { title: 'Sachindra Kr. Thakur · Software Engineer' },
  nav: {
    home: 'Home', services: 'Services', experience: 'Experience', skills: 'Skills', projects: 'Projects', contact: 'Contact',
    openMenu: 'Open menu', closeMenu: 'Close menu', language: 'Language', backToTop: 'Back to top',
    toLight: 'Switch to light mode', toDark: 'Switch to dark mode',
  },
  hero: {
    status: 'Available for new projects',
    pre: "Hi, I'm ",
    post: '',
    position: 'Software Engineer',
    roles: ['Android Engineer', 'OutSystems Developer', 'Kotlin Multiplatform Dev', 'Flutter Developer', 'Full-stack Builder'],
    intro: 'I craft seamless digital experiences that blend design, code, and AI. From mobile apps to full-stack web, I turn ideas into beautiful, scalable products using Kotlin, Compose, and cross-platform tech.',
    more: 'I specialize in modern UI/UX, cloud-native solutions, and integrating AI to deliver smart, user-focused apps. My toolkit spans Kotlin Multiplatform, Flutter, and cloud APIs. I thrive on rapid prototyping, clean code, and collaborating with teams to launch products that stand out.',
    showMore: 'More about me', showLess: 'Show less',
    viewWork: 'View my work', cv: 'Download CV', scroll: 'Scroll down',
  },
  services: {
    eyebrow: 'What I do', title: 'Services',
    subtitle: 'From idea to shipped product, across mobile, web, and cloud.',
    items: [
      { title: 'Mobile App Development', description: 'Cross-platform and native mobile apps using Kotlin, Jetpack Compose, and Flutter. Scalable, performant, and beautiful.' },
      { title: 'Enterprise Software', description: 'Business-critical enterprise systems built with OutSystems low-code development: secure, scalable, and integrated with existing company systems.' },
      { title: 'Handheld Terminal Apps', description: 'Android applications for industrial handheld terminals, with barcode scanning, offline-first data, and real-time sync to back-office systems for on-site operations.' },
      { title: 'Web Development', description: 'Modern, responsive web applications with React, MUI, and best-in-class UI/UX.' },
      { title: 'AI Agents & Cloud', description: 'Building apps with AI agents like Claude Code, Codex, and Gemini, backed by REST APIs and shipped on Docker, AWS, and Azure.' },
      { title: 'UI/UX Design', description: 'Clean, user-centric design with a focus on accessibility, performance, and security.' },
    ],
  },
  skills: {
    eyebrow: 'Toolbox', title: 'Skills & Tech',
    subtitle: 'The languages, frameworks, and tools I reach for every day.',
    groups: { All: 'All', Mobile: 'Mobile', Architecture: 'Architecture', Web: 'Web', Enterprise: 'Enterprise', AI: 'AI & Agents', Backend: 'Backend & Cloud', Tools: 'Tools' },
  },
  experience: {
    eyebrow: 'Career', title: 'Experience',
    subtitle: '4+ years building mobile, backend, and enterprise software for clients in Japan and worldwide.',
    present: 'Present', now: 'Current role',
    duration: (y, m) => [y && `${y} yr${y > 1 ? 's' : ''}`, m && `${m} mo${m > 1 ? 's' : ''}`].filter(Boolean).join(' '),
    places: { japan: 'Japan', nepal: 'Nepal' },
    degree: 'BSc in Computer Science & Information Technology (CSIT)',
    jobs: [
      { role: 'Software Engineer', points: [
        'Develop enterprise Android apps with Kotlin and Jetpack Compose, integrating REST APIs via Retrofit.',
        'Build and maintain backend APIs with Python and FastAPI, plus frontend components in React.',
        'Work on OCR-based applications and handheld terminal systems for business operations.',
        'Develop, debug, test, and migrate enterprise applications on OutSystems.',
        'Work with cloud infrastructure and services on Microsoft Azure.',
      ] },
      { role: 'Software Engineer', points: [
        'Developed and maintained mobile applications for international clients.',
        'Implemented app features and integrated backend REST APIs alongside the backend team.',
        'Improved performance, functionality, and user experience; supported debugging and testing.',
      ] },
      { role: 'Flutter Mobile Engineer', points: [
        'Built Flutter and Dart mobile apps for Japanese clients.',
        'Implemented localization, offline caching, and local data storage.',
        'Integrated REST APIs and Firebase services.',
      ] },
      { role: 'Flutter Developer', points: [
        'Worked on the Fonepay digital wallet application.',
        'Assisted with Flutter UI development, API integration, maintenance, and new features.',
      ] },
    ],
  },
  projects: {
    eyebrow: 'Open source', title: 'Projects',
    subtitlePre: 'Pulled live from ', subtitlePost: '. Click any card to read its README.',
    stats: { repos: 'Public repos', stars: 'Stars earned', forks: 'Forks', languages: 'Languages' },
    search: 'Search projects, topics…',
    sort: { featured: 'Featured first', updated: 'Recently updated', stars: 'Most stars', name: 'Name (A–Z)' },
    showForks: 'Show forks', all: 'All', featured: 'Featured', fork: 'fork', archived: 'archived',
    noDesc: 'No description yet. Click to read the README.',
    updated: (t) => `Updated ${t}`,
    code: 'Code', demo: 'Live demo', viewOnGithub: 'View on GitHub', close: 'Close',
    noReadme: 'This repo has no README yet.',
    readmeError: (s) => `Couldn't load README (${s}).`,
    rateLimit: 'GitHub rate limit reached. Try again in a little while.',
    fetchError: (s) => `GitHub returned an error (${s}).`,
    openGithub: 'Open GitHub',
    nothing: (q) => (q ? `Nothing matches “${q}”.` : 'Nothing matches these filters.'),
    clear: 'Clear filters',
    more: (n) => `Show more (${n} left)`,
  },
  contact: {
    eyebrow: 'Get in touch',
    titlePre: "Let's build ", titleHighlight: 'something great', titlePost: '',
    subtitle: 'Have a project, a role, or just an idea? My inbox is always open.',
    email: 'Email', copy: 'Copy email',
    name: 'Your name', yourEmail: 'Your email', message: 'Message', send: 'Send message',
    opening: 'Opening your email app…', copied: 'Email copied to clipboard',
    subject: (n) => `Portfolio enquiry from ${n}`,
  },
  footer: { builtWith: 'Built with React & MUI', hire: 'Hire me' },
};

const ja = {
  meta: { title: 'Sachindra Kr. Thakur · ソフトウェアエンジニア' },
  nav: {
    home: 'ホーム', services: 'サービス', experience: '経歴', skills: 'スキル', projects: 'プロジェクト', contact: 'お問い合わせ',
    openMenu: 'メニューを開く', closeMenu: 'メニューを閉じる', language: '言語', backToTop: 'トップへ戻る',
    toLight: 'ライトモードに切り替え', toDark: 'ダークモードに切り替え',
  },
  hero: {
    status: '新規プロジェクト受付中',
    pre: 'こんにちは、',
    post: 'です。',
    position: 'ソフトウェアエンジニア',
    roles: ['Androidエンジニア', 'OutSystems開発者', 'Kotlin Multiplatform開発者', 'Flutter開発者', 'フルスタック開発者'],
    intro: 'デザイン、コード、AIを融合させたシームレスなデジタル体験をつくっています。モバイルアプリからフルスタックWebまで、Kotlin・Compose・クロスプラットフォーム技術を駆使して、アイデアを美しくスケーラブルなプロダクトへと形にします。',
    more: 'モダンなUI/UX、クラウドネイティブなソリューション、AIの統合を得意とし、スマートでユーザー中心のアプリを提供しています。Kotlin Multiplatform、Flutter、クラウドAPIなど幅広い技術を扱い、高速なプロトタイピング、クリーンなコード、チームとの協働を通じて、際立つプロダクトのリリースに取り組んでいます。',
    showMore: '詳しく見る', showLess: '閉じる',
    viewWork: '制作実績を見る', cv: 'CVをダウンロード', scroll: '下へスクロール',
  },
  services: {
    eyebrow: 'できること', title: 'サービス',
    subtitle: 'アイデアからリリースまで、モバイル・Web・クラウドを横断してサポートします。',
    items: [
      { title: 'モバイルアプリ開発', description: 'Kotlin、Jetpack Compose、Flutterを用いたクロスプラットフォーム／ネイティブアプリ開発。スケーラブルで高性能、そして美しいアプリを届けます。' },
      { title: 'エンタープライズソフトウェア', description: 'OutSystemsによるローコード開発で、ミッションクリティカルな業務システムを構築。セキュアでスケーラブル、既存の社内システムとの連携にも対応します。' },
      { title: 'ハンディターミナルアプリ', description: '業務用ハンディターミナル向けのAndroidアプリ開発。バーコード読み取り、オフライン対応、基幹システムとのリアルタイム同期で現場業務を効率化します。' },
      { title: 'Web開発', description: 'React・MUIを用いた、モダンでレスポンシブなWebアプリケーション。優れたUI/UXを追求します。' },
      { title: 'AIエージェント・クラウド', description: 'Claude Code、Codex、GeminiなどのAIエージェントを活用したアプリ開発。REST APIと連携し、Docker・AWS・Azure上にデプロイします。' },
      { title: 'UI/UXデザイン', description: 'アクセシビリティ、パフォーマンス、セキュリティを重視した、クリーンでユーザー中心のデザイン。' },
    ],
  },
  skills: {
    eyebrow: 'ツールボックス', title: 'スキル・技術',
    subtitle: '日々の開発で使っている言語、フレームワーク、ツールです。',
    groups: { All: 'すべて', Mobile: 'モバイル', Architecture: 'アーキテクチャ', Web: 'Web', Enterprise: 'エンタープライズ', AI: 'AI・エージェント', Backend: 'バックエンド・クラウド', Tools: 'ツール' },
  },
  experience: {
    eyebrow: 'キャリア', title: '経歴',
    subtitle: '日本および海外のクライアント向けに、モバイル・バックエンド・業務システムを4年以上開発してきました。',
    present: '現在', now: '現職',
    duration: (y, m) => [y && `${y}年`, m && `${m}ヶ月`].filter(Boolean).join(''),
    places: { japan: '日本', nepal: 'ネパール' },
    degree: 'コンピュータサイエンス・情報技術学士（BSc CSIT）',
    jobs: [
      { role: 'ソフトウェアエンジニア', points: [
        'KotlinとJetpack Composeを用いた業務用Androidアプリを開発し、RetrofitでREST APIを連携。',
        'PythonとFastAPIによるバックエンドAPI、Reactによるフロントエンドの開発・保守。',
        'OCRを活用したアプリケーションやハンディターミナルシステムの開発。',
        'OutSystemsによる業務アプリの開発・デバッグ・テスト・システム移行。',
        'Microsoft Azureを用いたクラウド基盤・サービスの運用。',
      ] },
      { role: 'ソフトウェアエンジニア', points: [
        '海外クライアント向けモバイルアプリの開発・保守。',
        'バックエンドチームと連携し、アプリ機能の実装とREST APIの統合を担当。',
        'パフォーマンス・機能・UXの改善、デバッグやテストのサポート。',
      ] },
      { role: 'Flutterモバイルエンジニア', points: [
        '日本のクライアント向けにFlutter／Dartでモバイルアプリを開発。',
        '多言語対応、オフラインキャッシュ、ローカルデータ保存を実装。',
        'REST APIおよびFirebaseサービスを統合。',
      ] },
      { role: 'Flutter開発者', points: [
        'デジタルウォレットアプリ「Fonepay」の開発に参加。',
        'FlutterによるUI開発、API連携、保守、新機能の実装をサポート。',
      ] },
    ],
  },
  projects: {
    eyebrow: 'オープンソース', title: 'プロジェクト',
    subtitlePre: '', subtitlePost: ' からリアルタイムで取得しています。カードをクリックするとREADMEを表示します。',
    stats: { repos: '公開リポジトリ', stars: '獲得スター', forks: 'フォーク', languages: '言語' },
    search: 'プロジェクトやトピックを検索…',
    sort: { featured: 'おすすめ順', updated: '更新が新しい順', stars: 'スターが多い順', name: '名前順（A–Z）' },
    showForks: 'フォークを表示', all: 'すべて', featured: 'おすすめ', fork: 'フォーク', archived: 'アーカイブ',
    noDesc: 'まだ説明がありません。クリックしてREADMEをご覧ください。',
    updated: (t) => `${t}に更新`,
    code: 'コード', demo: 'デモを見る', viewOnGithub: 'GitHubで見る', close: '閉じる',
    noReadme: 'このリポジトリにはまだREADMEがありません。',
    readmeError: (s) => `READMEを読み込めませんでした（${s}）。`,
    rateLimit: 'GitHubのリクエスト上限に達しました。しばらくしてからもう一度お試しください。',
    fetchError: (s) => `GitHubからエラーが返されました（${s}）。`,
    openGithub: 'GitHubを開く',
    nothing: (q) => (q ? `「${q}」に一致するプロジェクトはありません。` : '条件に一致するプロジェクトはありません。'),
    clear: 'フィルターをクリア',
    more: (n) => `さらに表示（残り${n}件）`,
  },
  contact: {
    eyebrow: 'お問い合わせ',
    titlePre: '一緒に', titleHighlight: '素晴らしいもの', titlePost: 'をつくりましょう',
    subtitle: 'プロジェクトのご相談、採用のお話、アイデアの共有など、お気軽にご連絡ください。',
    email: 'メール', copy: 'メールアドレスをコピー',
    name: 'お名前', yourEmail: 'メールアドレス', message: 'メッセージ', send: '送信する',
    opening: 'メールアプリを開いています…', copied: 'メールアドレスをコピーしました',
    subject: (n) => `ポートフォリオからのお問い合わせ（${n}様）`,
  },
  footer: { builtWith: 'React & MUIで制作', hire: 'お仕事依頼' },
};

const ne = {
  meta: { title: 'Sachindra Kr. Thakur · सफ्टवेयर इन्जिनियर' },
  nav: {
    home: 'गृहपृष्ठ', services: 'सेवाहरू', experience: 'अनुभव', skills: 'सीपहरू', projects: 'परियोजनाहरू', contact: 'सम्पर्क',
    openMenu: 'मेनु खोल्नुहोस्', closeMenu: 'मेनु बन्द गर्नुहोस्', language: 'भाषा', backToTop: 'माथि फर्कनुहोस्',
    toLight: 'लाइट मोडमा बदल्नुहोस्', toDark: 'डार्क मोडमा बदल्नुहोस्',
  },
  hero: {
    status: 'नयाँ परियोजनाका लागि उपलब्ध',
    pre: 'नमस्ते, म ',
    post: ' हुँ',
    position: 'सफ्टवेयर इन्जिनियर',
    roles: ['एन्ड्रोइड इन्जिनियर', 'OutSystems डेभलपर', 'Kotlin Multiplatform डेभलपर', 'Flutter डेभलपर', 'फुल-स्ट्याक डेभलपर'],
    intro: 'म डिजाइन, कोड र AI लाई जोडेर सहज डिजिटल अनुभवहरू निर्माण गर्छु। मोबाइल एपदेखि फुल-स्ट्याक वेबसम्म, Kotlin, Compose र क्रस-प्लेटफर्म प्रविधि प्रयोग गरेर विचारहरूलाई सुन्दर र स्केलेबल उत्पादनमा बदल्छु।',
    more: 'आधुनिक UI/UX, क्लाउड-नेटिभ समाधान, र AI एकीकरणमार्फत स्मार्ट तथा प्रयोगकर्ता-केन्द्रित एपहरू बनाउनु मेरो विशेषता हो। Kotlin Multiplatform, Flutter र क्लाउड API मेरा मुख्य औजार हुन्। छिटो प्रोटोटाइपिङ, सफा कोड, र टिमसँगको सहकार्यमार्फत फरक देखिने उत्पादनहरू सार्वजनिक गर्न मलाई रमाइलो लाग्छ।',
    showMore: 'मेरो बारेमा थप', showLess: 'कम देखाउनुहोस्',
    viewWork: 'मेरा कामहरू हेर्नुहोस्', cv: 'CV डाउनलोड गर्नुहोस्', scroll: 'तल स्क्रोल गर्नुहोस्',
  },
  services: {
    eyebrow: 'म के गर्छु', title: 'सेवाहरू',
    subtitle: 'विचारदेखि तयार उत्पादनसम्म, मोबाइल, वेब र क्लाउडमा।',
    items: [
      { title: 'मोबाइल एप विकास', description: 'Kotlin, Jetpack Compose र Flutter प्रयोग गरी क्रस-प्लेटफर्म तथा नेटिभ मोबाइल एपहरू। स्केलेबल, छिटो र सुन्दर।' },
      { title: 'इन्टरप्राइज सफ्टवेयर', description: 'OutSystems लो-कोड विकासमार्फत व्यवसायका लागि महत्त्वपूर्ण इन्टरप्राइज प्रणालीहरू: सुरक्षित, स्केलेबल र कम्पनीका विद्यमान प्रणालीसँग जोडिएका।' },
      { title: 'ह्यान्डहेल्ड टर्मिनल एप', description: 'औद्योगिक ह्यान्डहेल्ड टर्मिनलका लागि एन्ड्रोइड एपहरू: बारकोड स्क्यानिङ, अफलाइन डाटा, र मुख्य प्रणालीसँग तुरुन्तै सिंक, फिल्डको कामलाई छिटो बनाउन।' },
      { title: 'वेब विकास', description: 'React र MUI प्रयोग गरी उत्कृष्ट UI/UX सहितका आधुनिक, रेस्पोन्सिभ वेब एप्लिकेसनहरू।' },
      { title: 'AI एजेन्ट र क्लाउड', description: 'Claude Code, Codex र Gemini जस्ता AI एजेन्टहरूसँग एप निर्माण, REST API सँग जोडिएको र Docker, AWS तथा Azure मा सञ्चालित।' },
      { title: 'UI/UX डिजाइन', description: 'पहुँचयोग्यता, कार्यसम्पादन र सुरक्षामा केन्द्रित, सफा र प्रयोगकर्ता-केन्द्रित डिजाइन।' },
    ],
  },
  skills: {
    eyebrow: 'औजारहरू', title: 'सीप र प्रविधि',
    subtitle: 'म दैनिक रूपमा प्रयोग गर्ने भाषा, फ्रेमवर्क र औजारहरू।',
    groups: { All: 'सबै', Mobile: 'मोबाइल', Architecture: 'आर्किटेक्चर', Web: 'वेब', Enterprise: 'इन्टरप्राइज', AI: 'AI र एजेन्ट', Backend: 'ब्याकएन्ड र क्लाउड', Tools: 'औजार' },
  },
  experience: {
    eyebrow: 'करियर', title: 'अनुभव',
    subtitle: 'जापान र विश्वभरका ग्राहकहरूका लागि मोबाइल, ब्याकएन्ड र इन्टरप्राइज सफ्टवेयर निर्माणमा ४+ वर्षको अनुभव।',
    present: 'हालसम्म', now: 'हालको भूमिका',
    duration: (y, m) => [y && `${y} वर्ष`, m && `${m} महिना`].filter(Boolean).join(' '),
    places: { japan: 'जापान', nepal: 'नेपाल' },
    degree: 'कम्प्युटर साइन्स तथा सूचना प्रविधिमा स्नातक (BSc CSIT)',
    jobs: [
      { role: 'सफ्टवेयर इन्जिनियर', points: [
        'Kotlin र Jetpack Compose प्रयोग गरी इन्टरप्राइज एन्ड्रोइड एप विकास, Retrofit मार्फत REST API एकीकरण।',
        'Python र FastAPI मा ब्याकएन्ड API तथा React मा फ्रन्टएन्ड कम्पोनेन्ट निर्माण र मर्मत।',
        'व्यावसायिक सञ्चालनका लागि OCR-आधारित एप र ह्यान्डहेल्ड टर्मिनल प्रणालीमा काम।',
        'OutSystems मा इन्टरप्राइज एपको विकास, डिबगिङ, परीक्षण र प्रणाली माइग्रेसन।',
        'Microsoft Azure मा क्लाउड पूर्वाधार र सेवाहरूसँग काम।',
      ] },
      { role: 'सफ्टवेयर इन्जिनियर', points: [
        'अन्तर्राष्ट्रिय ग्राहकहरूका लागि मोबाइल एप विकास र मर्मत।',
        'ब्याकएन्ड टिमसँग मिलेर एप फिचर र REST API एकीकरण।',
        'कार्यसम्पादन, कार्यक्षमता र प्रयोगकर्ता अनुभवमा सुधार; डिबगिङ र परीक्षणमा सहयोग।',
      ] },
      { role: 'Flutter मोबाइल इन्जिनियर', points: [
        'जापानी ग्राहकहरूका लागि Flutter र Dart मा मोबाइल एप विकास।',
        'बहुभाषिक सुविधा, अफलाइन क्यासिङ र स्थानीय डाटा भण्डारण।',
        'REST API र Firebase सेवाहरूको एकीकरण।',
      ] },
      { role: 'Flutter डेभलपर', points: [
        'Fonepay डिजिटल वालेट एपमा काम।',
        'Flutter UI विकास, API एकीकरण, मर्मत र नयाँ फिचरमा सहयोग।',
      ] },
    ],
  },
  projects: {
    eyebrow: 'ओपन सोर्स', title: 'परियोजनाहरू',
    subtitlePre: '', subtitlePost: ' बाट सिधै ल्याइएको। README पढ्न कुनै पनि कार्डमा क्लिक गर्नुहोस्।',
    stats: { repos: 'सार्वजनिक रिपोजिटरी', stars: 'प्राप्त स्टार', forks: 'फोर्क', languages: 'भाषाहरू' },
    search: 'परियोजना वा विषय खोज्नुहोस्…',
    sort: { featured: 'विशेष पहिले', updated: 'हालै अपडेट गरिएको', stars: 'धेरै स्टार', name: 'नाम (A–Z)' },
    showForks: 'फोर्कहरू देखाउनुहोस्', all: 'सबै', featured: 'विशेष', fork: 'फोर्क', archived: 'संग्रहित',
    noDesc: 'अहिलेसम्म विवरण छैन। README पढ्न क्लिक गर्नुहोस्।',
    updated: (t) => `${t} अपडेट गरिएको`,
    code: 'कोड', demo: 'लाइभ डेमो', viewOnGithub: 'GitHub मा हेर्नुहोस्', close: 'बन्द गर्नुहोस्',
    noReadme: 'यो रिपोजिटरीमा अहिलेसम्म README छैन।',
    readmeError: (s) => `README लोड गर्न सकिएन (${s})।`,
    rateLimit: 'GitHub को अनुरोध सीमा पुग्यो। केही बेरपछि फेरि प्रयास गर्नुहोस्।',
    fetchError: (s) => `GitHub ले त्रुटि फर्कायो (${s})।`,
    openGithub: 'GitHub खोल्नुहोस्',
    nothing: (q) => (q ? `“${q}” सँग मेल खाने केही भेटिएन।` : 'यी फिल्टरसँग मेल खाने केही भेटिएन।'),
    clear: 'फिल्टर हटाउनुहोस्',
    more: (n) => `थप देखाउनुहोस् (${n} बाँकी)`,
  },
  contact: {
    eyebrow: 'सम्पर्कमा रहनुहोस्',
    titlePre: 'सँगै ', titleHighlight: 'केही उत्कृष्ट', titlePost: ' बनाऔं',
    subtitle: 'कुनै परियोजना, जागिर वा नयाँ विचार छ? मेरो इनबक्स सधैं खुला छ।',
    email: 'इमेल', copy: 'इमेल कपी गर्नुहोस्',
    name: 'तपाईंको नाम', yourEmail: 'तपाईंको इमेल', message: 'सन्देश', send: 'सन्देश पठाउनुहोस्',
    opening: 'तपाईंको इमेल एप खुल्दैछ…', copied: 'इमेल क्लिपबोर्डमा कपी भयो',
    subject: (n) => `${n} बाट पोर्टफोलियो सम्बन्धी सोधपुछ`,
  },
  footer: { builtWith: 'React र MUI बाट निर्मित', hire: 'काममा लिनुहोस्' },
};

const DICTS = { en, ja, ne };
const STORAGE_KEY = 'portfolio-lang';

function detectLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && DICTS[saved]) return saved;
  } catch (_) { /* storage blocked */ }
  const nav = (navigator.languages || [navigator.language || 'en']).map((l) => l.toLowerCase());
  for (const l of nav) {
    if (l.startsWith('ja')) return 'ja';
    if (l.startsWith('ne')) return 'ne';
    if (l.startsWith('en')) return 'en';
  }
  return 'en';
}

const I18nContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(detectLanguage);

  const setLang = (code) => {
    if (!DICTS[code]) return;
    setLangState(code);
    try { localStorage.setItem(STORAGE_KEY, code); } catch (_) { /* ignore */ }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = DICTS[lang].meta.title;
  }, [lang]);

  const value = useMemo(() => {
    const meta = LANGUAGES.find((l) => l.code === lang);
    const rtf = new Intl.RelativeTimeFormat(meta.locale, { numeric: 'auto' });
    const timeAgo = (iso) => {
      const s = (new Date(iso).getTime() - Date.now()) / 1000;
      const units = [['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]];
      for (const [u, sec] of units) {
        if (Math.abs(s) >= sec) return rtf.format(Math.round(s / sec), u);
      }
      return rtf.format(0, 'second');
    };
    return { lang, setLang, t: DICTS[lang], locale: meta.locale, timeAgo };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside <LanguageProvider>');
  return ctx;
}
