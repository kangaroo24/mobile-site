/* ============================================================
   楽天モバイル 攻略指令 - JavaScript
   機能: コードコピー / FAQアコーディオン / 多言語対応
   ============================================================ */

/* ===== 1. 多言語テキスト定義 ===== */
const i18n = {
  ja: {
    hero_quote:      '「認めたくないものだな、\u200b自分自身の<em>通信費の過ち</em>というものを」',
    hero_title:      '14,000ポイント獲得！<br>Rakuten Mobileで<br><span class="highlight">通信を制圧せよ！</span>',
    hero_sub:        '楽天社員のプロモーションリンクを使えば、誰よりもお得に契約できる。<br>楽天モバイルは伊達じゃない！',
    promo_label:     '🎁 プロモーションリンク',
    copy_btn:        'コピー',
    copy_msg:        'コピーしました！',
    cta_btn:         '今すぐ申し込む →',
    robot_caption:   '戦士よ、今こそ立ち上がれ！',
    benefits_title:  'Rakuten Mobileのメリット',
    benefits_sub:    '「エゴだよそれは！高い通信料を払い続けるのは！」',
    b1_title: '圧倒的コスパ',
    b1_desc:  '最強プランなら月額3,278円（税込）で無制限データ通信。他社より数千円お得になる場合も。',
    b2_title: '楽天ポイント還元',
    b2_desc:  '毎月の利用でポイントが貯まり、楽天市場などで使える。プロモーションコード利用で最大14,000ポイント！',
    b3_title: '楽天回線エリア拡大中',
    b3_desc:  '全国の人口カバー率向上中。楽天回線エリア外はパートナー回線でカバー。',
    b4_title: 'Rakuten Linkで通話無料',
    b4_desc:  'Rakuten Linkアプリを使えば国内通話が何分でも無料（一部対象外番号あり）。',
    b5_title: '縛りなし',
    b5_desc:  '契約期間の縛りなし。解約金なし。いつでも気軽に解約できる安心感。',
    b6_title: '14,000ポイント特典',
    b6_desc:  '社員プロモーションコードを利用した新規契約で、もれなく14,000ポイントをプレゼント！',
    steps_title: 'プロモーションコードの使い方',
    steps_sub:   '「これが若さか…いや、これが賢さだ。」迷わず進め！',
    tab_online:  '🖥 ウェブで申し込む',
    tab_store:   '🏪 店舗で申し込む',
    online_s1_title: 'プロモーションリンクをタップ or コピー',
    online_s1_desc:  'このページ上部のリンクをそのまま開くか、QRコードをスマホで読み取るのが一番簡単です。',
    online_s2_title: '楽天モバイルの申し込みページへ自動遷移',
    online_s2_desc:  'リンクを開くと、プロモーション特典が適用された状態で<a href="https://r10.to/hFGpN5" target="_blank" rel="noopener">楽天モバイル申し込みページ</a>が開きます。',
    online_s3_title: '楽天IDでログイン（または新規登録）',
    online_s3_desc:  '楽天アカウントをお持ちでない場合は、先に無料登録してください。',
    online_s4_title: 'プランを選択して申し込み',
    online_s4_desc:  'プロモーション特典が適用されていることを確認したうえでプランを選択し、申し込みを進めてください。',
    online_s5_title: '本人確認・支払い情報を入力',
    online_s5_desc:  '運転免許証またはマイナンバーカードで本人確認。クレジットカードまたはデビットカードを登録。',
    online_s6_title: 'SIM・端末受け取り',
    online_s6_desc:  'eSIMなら即日開通。物理SIMは自宅に郵送されます。完了後、ポイントが付与されます！',
    store_s1_title: 'プロモーションリンクをメモ or スクショ',
    store_s1_desc:  'このページのQRコードをスクリーンショットするか、URLをメモしておいて来店時に提示できるようにしてください。',
    store_s2_title: '最寄りの楽天モバイルショップへ',
    store_s2_desc:  '<a href="https://network.mobile.rakuten.co.jp/shop/" target="_blank" rel="noopener">ショップ検索ページ</a>から最寄り店舗を確認。',
    store_s3_title: '本人確認書類を持参',
    store_s3_desc:  '運転免許証、マイナンバーカード、またはパスポート。支払用カードもお忘れなく。',
    store_s4_title: 'スタッフにリンクを見せる',
    store_s4_desc:  '申し込み手続き中に「プロモーションリンクがあります」とスタッフに申告し、リンクまたはQRを提示。',
    store_s5_title: 'その場でSIM受け取り・開通',
    store_s5_desc:  '店舗なら即日開通が可能。スタッフが丁寧にサポートしてくれます。',
    faq_title: 'よくある質問',
    faq_sub:   '「知らなかったとは言わせないぞ！」',
    faq_q1: 'プロモーションコードはいつ使えばいいですか？',
    faq_a1: '新規申し込みの手続き中にコードを入力する欄があります。申し込み完了後にコードを入力することはできないため、必ず手続き中に入力してください。',
    faq_q2: '14,000ポイントはいつ付与されますか？',
    faq_a2: 'キャンペーンの条件や時期によって付与時期が異なります。申し込み完了後、概ね数週間〜翌月末に楽天ポイントとして付与されることが多いです。詳細は公式サイトのキャンペーンページをご確認ください。',
    faq_q3: '楽天IDを持っていなくても申し込めますか？',
    faq_a3: '楽天モバイルの契約には楽天IDが必要です。事前に楽天市場などで無料のアカウント登録をしてから申し込み手続きをお進めください。',
    faq_q4: '今使っている電話番号を引き継げますか？',
    faq_a4: 'はい、MNP（携帯電話番号ポータビリティ）を利用することで現在の番号を引き継げます。現在の契約会社でMNP予約番号を取得してから申し込み手続きをしてください。',
    faq_q5: 'プロモーションコードは複数回使えますか？',
    faq_a5: 'プロモーションコードは1回線の新規申し込みに対して1回のみ使用できます。ご家族・お友達にも同じコードを紹介できますので、ぜひシェアしてください！',
    faq_q6: 'eSIMと物理SIMどちらがおすすめですか？',
    faq_a6: 'eSIM対応端末であればeSIMが即日開通で便利です。eSIM非対応の端末をお使いの場合は物理SIMを選択してください。iPhoneはXS以降、AndroidはメーカーによってeSIM対応状況が異なります。',
    cta_quote: '「楽天モバイルは伊達じゃない！」',
    cta_title: '今すぐプロモーションコードを使って<br>14,000ポイントをゲットしよう！',
    footer_contact:    'お問い合わせ',
    footer_disclaimer: '免責事項',
    footer_official:   '公式サイト',
    footer_about:      '制作者について',
    disclaimer_text:   '本サイトは楽天社員による非公式の情報提供サイトです。掲載情報は作成時点のものであり、最新情報は<a href="https://network.mobile.rakuten.co.jp/" target="_blank" rel="noopener">公式サイト</a>をご確認ください。ポイント付与条件・キャンペーン内容は予告なく変更される場合があります。',
    copyright: '© 2026 RakutenMobile 攻略指令. All rights reserved.',
    quotes_title: 'あるかもしれない名言録',
    quotes_sub:   '「戦場の哲学者たちが語るかもしれない、通信費の真実」',
    qc_char:   '「認めたくないものだな、自分自身の<em>通信費の過ち</em>というものを」',
    qc_zeon:   '「せっかく下がった<em>通信費</em>です。楽天モバイルを選んだ賢者が残るでしょう」',
    qc_garma:  '「はかったな！楽天！……<em>14,000ポイント</em>という罠なら、喜んで落ちてやる！」',
    qc_amuro:  '「僕には<em>節約できる理由</em>があるんだ！アムロ、契約します！」',
    qc_bright: '「<em>損したことのない人間</em>に、節約の喜びは分からない！さっさと乗り換えろ！」',
    qc_ral:    '「これが<em>プロモーションリンクの有無</em>が、節約の決定的差であることを教えてやる！」',
    about_tab_label: '制作者',
    about_badge:  '🤖 ガンダム好きの楽天社員が制作',
    about_tagline: '「このサイトは本物です。そして私のガンダム愛も本物です。」',
    about_work:    '🏢 <strong>所属:</strong> 楽天グループ勤務中',
    about_hobby1:  '☕ <strong>趣味①:</strong> コーヒーを飲むこと',
    about_hobby2:  '🥃 <strong>趣味②:</strong> ウィスキーをオレンジジュースで割ること',
    about_hobby3:  '🤖 <strong>趣味③:</strong> ガンダムを見ること（一年戦争が特に好き）',
    about_message: '「このサイト、怪しいな…本物か？」と思った方、ご安心ください。<br>プロモーションリンクは本物です。14,000ポイントも本物です。<br>そして私のガンダム愛と楽天への愛も、両方本物です。<br><br><em>「本物か！と問われれば、確かめてみればわかる。」 ― ランバ・ラル風</em>',
  },

  en: {
    hero_quote:      '"I cannot bring myself to admit it — the folly of my own <em>phone bills</em>."',
    hero_title:      'Earn 14,000 Points!<br>Conquer Your Connectivity with<br><span class="highlight">Rakuten Mobile!</span>',
    hero_sub:        'Use an employee promo code to get the best deal possible.<br>Rakuten Mobile is no bluff!',
    promo_label:     'Promo Code',
    copy_btn:        'Copy',
    copy_msg:        'Copied!',
    cta_btn:         'Sign Up Now →',
    robot_caption:   'Warrior, now is the time to rise!',
    benefits_title:  'Why Rakuten Mobile?',
    benefits_sub:    '"That\'s just ego! Paying high phone bills every month!"',
    b1_title: 'Unbeatable Value',
    b1_desc:  'Unlimited data for just ¥3,278/month (tax incl.) with the top plan. Potentially thousands of yen cheaper than rivals.',
    b2_title: 'Rakuten Point Rewards',
    b2_desc:  'Earn points every month, redeemable on Rakuten Ichiba and more. Up to 14,000 points with the promo code!',
    b3_title: 'Expanding Network',
    b3_desc:  'Population coverage growing nationwide. Partner network available outside Rakuten coverage areas.',
    b4_title: 'Free Calls via Rakuten Link',
    b4_desc:  'Unlimited domestic calls free with the Rakuten Link app (some numbers excluded).',
    b5_title: 'No Lock-in',
    b5_desc:  'No contract term. No cancellation fee. Cancel anytime with peace of mind.',
    b6_title: '14,000 Point Bonus',
    b6_desc:  'Get 14,000 Rakuten Points when you sign up as a new subscriber using the employee promo code!',
    steps_title: 'How to Use the Promo Code',
    steps_sub:   '"Is this youth? ...No, this is wisdom." Go forward without hesitation!',
    tab_online:  '🖥 Sign Up Online',
    tab_store:   '🏪 Sign Up In-Store',
    online_s1_title: 'Copy the Promo Code',
    online_s1_desc:  'Use the copy button at the top of this page to grab the code.',
    online_s2_title: 'Visit the Official Rakuten Mobile Website',
    online_s2_desc:  'Go to <a href="https://network.mobile.rakuten.co.jp/" target="_blank" rel="noopener">network.mobile.rakuten.co.jp</a> and click "Apply".',
    online_s3_title: 'Log In with Your Rakuten ID (or Register)',
    online_s3_desc:  'If you don\'t have a Rakuten account, sign up for free first.',
    online_s4_title: 'Enter the Code in the Application Form',
    online_s4_desc:  'Paste the copied code into the "Promo Code" field and apply it.',
    online_s5_title: 'Provide ID & Payment Details',
    online_s5_desc:  'Verify your identity with your driver\'s license or My Number Card. Register a credit or debit card.',
    online_s6_title: 'Receive Your SIM / Device',
    online_s6_desc:  'eSIM activates instantly. Physical SIM will be mailed to you. Points will be awarded after completion!',
    store_s1_title: 'Note the Promo Code',
    store_s1_desc:  'Copy the code or take a screenshot so you can show it at the store.',
    store_s2_title: 'Visit a Nearby Rakuten Mobile Shop',
    store_s2_desc:  'Find your nearest store on the <a href="https://network.mobile.rakuten.co.jp/shop/" target="_blank" rel="noopener">shop finder page</a>.',
    store_s3_title: 'Bring Your ID',
    store_s3_desc:  'Driver\'s license, My Number Card, or passport. Don\'t forget your payment card.',
    store_s4_title: 'Give the Code to Staff',
    store_s4_desc:  'During the application process, tell staff you have a promo code and show it to them.',
    store_s5_title: 'Receive SIM & Activate On the Spot',
    store_s5_desc:  'In-store activations can be completed same day. Staff will guide you through the setup.',
    faq_title: 'FAQ',
    faq_sub:   '"I won\'t let you say you didn\'t know!"',
    faq_q1: 'When should I enter the promo code?',
    faq_a1: 'There is a promo code field during the new subscription process. You cannot enter it after completing the application, so be sure to enter it during the process.',
    faq_q2: 'When will the 14,000 points be awarded?',
    faq_a2: 'Timing varies depending on campaign conditions. Points are typically awarded within a few weeks to the end of the following month after sign-up. Check the official campaign page for details.',
    faq_q3: 'Can I sign up without a Rakuten ID?',
    faq_a3: 'A Rakuten ID is required to subscribe. Please register a free Rakuten account first (e.g. on Rakuten Ichiba) before proceeding.',
    faq_q4: 'Can I keep my current phone number?',
    faq_a4: 'Yes, you can port your number via MNP (Mobile Number Portability). Get your MNP reservation number from your current carrier before applying.',
    faq_q5: 'Can the promo code be used multiple times?',
    faq_a5: 'The promo code can be used once per new line. You can share the same code with family and friends — please spread the word!',
    faq_q6: 'Should I choose eSIM or physical SIM?',
    faq_a6: 'If your device supports eSIM, it is the most convenient option as activation is instant. If not, choose a physical SIM. iPhones XS and later support eSIM; Android eSIM support varies by manufacturer.',
    cta_quote: '"Rakuten Mobile is no bluff!"',
    cta_title: 'Use the Promo Code Now and<br>Claim Your 14,000 Points!',
    footer_contact:    'Contact',
    footer_disclaimer: 'Disclaimer',
    footer_official:   'Official Site',
    footer_about:      'About the Creator',
    disclaimer_text:   'This site is an unofficial information resource created by a Rakuten employee. Information is current as of the time of creation. For the latest details, please check the <a href="https://network.mobile.rakuten.co.jp/" target="_blank" rel="noopener">official site</a>. Point award conditions and campaign details are subject to change without notice.',
    copyright: '© 2026 RakutenMobile 攻略指令. All rights reserved.',
    quotes_title: 'Quotes That May or May Not Exist',
    quotes_sub:   '"Battlefield philosophers share what they might have said about phone bills"',
    qc_char:   '"Funny how we never question our phone bills — until we see what we\'ve actually been paying."',
    qc_zeon:   '"Phone bills have finally dropped. Those smart enough to choose Rakuten Mobile will be the last ones laughing."',
    qc_garma:  '"You played me, Rakuten!... But if this <em>14,000-point</em> trap is what\'s waiting, I\'m jumping in headfirst!"',
    qc_amuro:  '"I\'ve got a reason to save money — and this is it! Signing up, now!"',
    qc_bright: '"You can\'t appreciate saving money until you\'ve been overcharged for years! <em>Just switch already!</em>"',
    qc_ral:    '"Let me show you the one thing that separates the smart from the rest — a <em>promo link</em>."',
    about_tab_label: 'Creator',
    about_badge:  '🤖 Made by a Gundam-loving Rakuten Employee',
    about_tagline: '"This site is legit. And so is my love for Gundam."',
    about_work:    '🏢 <strong>Works at:</strong> Rakuten Group',
    about_hobby1:  '☕ <strong>Hobby 1:</strong> Drinking coffee',
    about_hobby2:  '🥃 <strong>Hobby 2:</strong> Mixing whisky with orange juice',
    about_hobby3:  '🤖 <strong>Hobby 3:</strong> Watching Gundam (especially the One Year War arc)',
    about_message: 'Wondering if this site is a scam? It\'s not.<br>The promo link is real. The 14,000 points are real.<br>And my love for both Gundam and Rakuten? Very much real.<br><br><em>"If you want proof — just try it." — in the spirit of Ramba Ral</em>',
  },

  ko: {
    hero_quote:      '"인정하기 싫구나, 내 자신의 <em>통신비 실수</em>라는 것을."',
    hero_title:      '14,000포인트 획득!<br>Rakuten Mobile로<br><span class="highlight">통신을 제패하라!</span>',
    hero_sub:        '직원 프로모션 코드를 사용하면 누구보다 유리하게 계약할 수 있습니다.<br>라쿠텐 모바일은 진짜입니다!',
    promo_label:     '프로모션 코드',
    copy_btn:        '복사',
    copy_msg:        '복사되었습니다!',
    cta_btn:         '지금 신청하기 →',
    robot_caption:   '전사여, 지금이야말로 일어서라!',
    benefits_title:  'Rakuten Mobile의 장점',
    benefits_sub:    '"그건 에고야! 비싼 요금을 계속 내는 건!"',
    b1_title: '압도적 가성비',
    b1_desc:  '최고 요금제 기준 월 3,278엔(세금 포함)으로 무제한 데이터 통신.',
    b2_title: '라쿠텐 포인트 적립',
    b2_desc:  '매월 이용으로 포인트 적립. 프로모션 코드 사용 시 최대 14,000포인트!',
    b3_title: '라쿠텐 회선 확장 중',
    b3_desc:  '전국 인구 커버율 향상 중. 파트너 회선으로 보완.',
    b4_title: 'Rakuten Link로 무료 통화',
    b4_desc:  'Rakuten Link 앱으로 국내 통화 무제한 무료(일부 번호 제외).',
    b5_title: '약정 없음',
    b5_desc:  '계약 기간 없음. 위약금 없음. 언제든지 해지 가능.',
    b6_title: '14,000포인트 특전',
    b6_desc:  '직원 프로모션 코드로 신규 계약 시 14,000포인트 증정!',
    steps_title: '프로모션 코드 사용 방법',
    steps_sub:   '"이것이 젊음인가…아니, 이것이 현명함이다." 망설이지 말고 진행하세요!',
    tab_online:  '🖥 웹에서 신청',
    tab_store:   '🏪 매장에서 신청',
    online_s1_title: '프로모션 코드 복사',
    online_s1_desc:  '이 페이지 상단의 코드를 복사 버튼으로 가져오세요.',
    online_s2_title: '라쿠텐 모바일 공식 사이트 접속',
    online_s2_desc:  '<a href="https://network.mobile.rakuten.co.jp/" target="_blank" rel="noopener">network.mobile.rakuten.co.jp</a> 에서 "신청" 버튼 클릭.',
    online_s3_title: '라쿠텐 ID로 로그인(또는 신규 등록)',
    online_s3_desc:  '라쿠텐 계정이 없으신 경우 먼저 무료 등록을 해주세요.',
    online_s4_title: '신청 양식에 코드 입력',
    online_s4_desc:  '"프로모션 코드 입력란"에 복사한 코드를 붙여넣고 적용.',
    online_s5_title: '본인 확인 및 결제 정보 입력',
    online_s5_desc:  '운전면허증 또는 마이넘버카드로 본인 확인. 신용카드 또는 직불카드 등록.',
    online_s6_title: 'SIM・단말기 수령',
    online_s6_desc:  'eSIM은 당일 개통 가능. 물리 SIM은 자택으로 배송됩니다.',
    store_s1_title: '프로모션 코드 메모',
    store_s1_desc:  '코드를 복사하거나 스크린샷으로 저장해 두세요.',
    store_s2_title: '가까운 라쿠텐 모바일 매장 방문',
    store_s2_desc:  '<a href="https://network.mobile.rakuten.co.jp/shop/" target="_blank" rel="noopener">매장 검색 페이지</a>에서 가까운 매장 확인.',
    store_s3_title: '본인 확인 서류 지참',
    store_s3_desc:  '운전면허증, 마이넘버카드 또는 여권. 결제 카드도 지참.',
    store_s4_title: '직원에게 코드 제시',
    store_s4_desc:  '신청 절차 중 "프로모션 코드가 있습니다"라고 알리고 코드를 제시.',
    store_s5_title: '현장에서 SIM 수령 및 개통',
    store_s5_desc:  '매장에서는 당일 개통 가능. 직원이 친절하게 안내해 드립니다.',
    faq_title: '자주 묻는 질문',
    faq_sub:   '"몰랐다고는 말하게 하지 않겠다!"',
    faq_q1: '프로모션 코드는 언제 사용하나요?',
    faq_a1: '신규 신청 절차 중에 코드 입력란이 있습니다. 신청 완료 후에는 입력할 수 없으므로 반드시 절차 중에 입력해 주세요.',
    faq_q2: '14,000포인트는 언제 지급되나요?',
    faq_a2: '캠페인 조건과 시기에 따라 지급 시기가 다릅니다. 보통 신청 완료 후 수 주에서 다음 달 말까지 지급됩니다.',
    faq_q3: '라쿠텐 ID가 없어도 신청할 수 있나요?',
    faq_a3: '라쿠텐 모바일 계약에는 라쿠텐 ID가 필요합니다. 먼저 라쿠텐 시장 등에서 무료 계정 등록을 해주세요.',
    faq_q4: '현재 사용 중인 전화번호를 유지할 수 있나요?',
    faq_a4: '네, MNP(번호이동)를 이용하면 현재 번호를 유지할 수 있습니다. 현재 통신사에서 MNP 예약 번호를 받은 후 신청해 주세요.',
    faq_q5: '프로모션 코드는 여러 번 사용할 수 있나요?',
    faq_a5: '프로모션 코드는 1회선 신규 신청에 1회만 사용할 수 있습니다. 가족·친구에게도 동일한 코드를 소개할 수 있으니 공유해 주세요!',
    faq_q6: 'eSIM과 물리 SIM 중 어느 것이 좋나요?',
    faq_a6: 'eSIM 지원 단말기라면 eSIM이 당일 개통으로 편리합니다. 지원하지 않는 경우 물리 SIM을 선택하세요.',
    cta_quote: '"라쿠텐 모바일은 진짜입니다!"',
    cta_title: '지금 프로모션 코드를 사용하고<br>14,000포인트를 획득하세요!',
    footer_contact:    '문의',
    footer_disclaimer: '면책사항',
    footer_official:   '공식 사이트',
    footer_about:      '제작자 소개',
    disclaimer_text:   '이 사이트는 라쿠텐 직원이 제공하는 비공식 정보 사이트입니다. 최신 정보는 <a href="https://network.mobile.rakuten.co.jp/" target="_blank" rel="noopener">공식 사이트</a>를 확인해 주세요.',
    copyright: '© 2026 RakutenMobile 攻略指令. All rights reserved.',
    quotes_title: '있을지도 모르는 명언록',
    quotes_sub:   '"전장의 철학자들이 통신비에 대해 말할지도 모를 진실"',
    qc_char:   '"인정하기 싫구나, 내 자신의 <em>통신비 실수</em>라는 것을."',
    qc_zeon:   '"드디어 낮아진 <em>통신비</em>입니다. 라쿠텐 모바일을 선택한 현명한 자들이 남겠지요."',
    qc_garma:  '"속았다! 라쿠텐!……<em>14,000포인트</em>라는 함정이라면, 기꺼이 빠져들겠다!"',
    qc_amuro:  '"나에겐 <em>절약할 이유</em>가 있다! 아무로, 계약합니다!"',
    qc_bright: '"<em>손해를 본 적 없는 사람</em>은 절약의 기쁨을 알 수 없다! 어서 갈아타라!"',
    qc_ral:    '"이것이 <em>프로모션 링크의 유무</em>가 절약의 결정적 차이임을 가르쳐 주마!"',
    about_tab_label: '제작자',
    about_badge:  '🤖 건담을 좋아하는 라쿠텐 직원이 제작',
    about_tagline: '"이 사이트는 진짜입니다. 그리고 저의 건담 사랑도 진짜입니다."',
    about_work:    '🏢 <strong>소속:</strong> 라쿠텐 그룹 근무 중',
    about_hobby1:  '☕ <strong>취미①:</strong> 커피 마시기',
    about_hobby2:  '🥃 <strong>취미②:</strong> 위스키를 오렌지 주스로 희석하기',
    about_hobby3:  '🤖 <strong>취미③:</strong> 건담 보기 (일년 전쟁이 특히 좋음)',
    about_message: '"이 사이트 수상한데…진짜일까?" 걱정하셨나요? 안심하세요.<br>프로모션 링크는 진짜입니다. 14,000포인트도 진짜입니다.<br>그리고 저의 건담 사랑과 라쿠텐 사랑, 둘 다 진짜입니다.<br><br><em>「진짜냐고 물으신다면, 직접 확인해보세요.」― 람바 라르풍</em>',
  },

  zh: {
    hero_quote:      '"真不想承认啊，自己在<em>通信费上犯下的错误</em>。"',
    hero_title:      '获得14,000积分！<br>用Rakuten Mobile<br><span class="highlight">制霸通信！</span>',
    hero_sub:        '使用员工促销码，以最优惠的价格签约。<br>乐天移动实力不凡！',
    promo_label:     '促销码',
    copy_btn:        '复制',
    copy_msg:        '已复制！',
    cta_btn:         '立即申请 →',
    robot_caption:   '战士，现在正是奋起之时！',
    benefits_title:  'Rakuten Mobile的优势',
    benefits_sub:    '"那才是自我！一直支付高额通信费！"',
    b1_title: '超高性价比',
    b1_desc:  '最强套餐每月仅3,278日元（含税），无限流量。',
    b2_title: '乐天积分返还',
    b2_desc:  '每月使用均可积累积分，可在乐天市场等平台使用。使用促销码最高获得14,000积分！',
    b3_title: '乐天网络持续扩大',
    b3_desc:  '全国人口覆盖率持续提升，覆盖外区域由合作网络补充。',
    b4_title: 'Rakuten Link免费通话',
    b4_desc:  '使用Rakuten Link应用可享国内通话无限免费（部分号码除外）。',
    b5_title: '无合约束缚',
    b5_desc:  '无合约期。无违约金。随时可以轻松解约。',
    b6_title: '14,000积分特典',
    b6_desc:  '使用员工促销码新签约，即可获赠14,000乐天积分！',
    steps_title: '如何使用促销码',
    steps_sub:   '"这是年轻吗……不，这是智慧。"毫不犹豫地前进！',
    tab_online:  '🖥 网络申请',
    tab_store:   '🏪 门店申请',
    online_s1_title: '复制促销码',
    online_s1_desc:  '使用本页上方的复制按钮获取代码。',
    online_s2_title: '访问乐天移动官方网站',
    online_s2_desc:  '打开 <a href="https://network.mobile.rakuten.co.jp/" target="_blank" rel="noopener">network.mobile.rakuten.co.jp</a>，点击"申请"按钮。',
    online_s3_title: '使用乐天ID登录（或新注册）',
    online_s3_desc:  '如果没有乐天账号，请先免费注册。',
    online_s4_title: '在申请表格中输入代码',
    online_s4_desc:  '在"促销码输入栏"中粘贴复制的代码并应用。',
    online_s5_title: '输入身份验证和付款信息',
    online_s5_desc:  '使用驾照或个人编号卡进行身份验证，注册信用卡或借记卡。',
    online_s6_title: '接收SIM卡/设备',
    online_s6_desc:  'eSIM可当日开通，实体SIM将邮寄到家。完成后积分将自动到账！',
    store_s1_title: '记录促销码',
    store_s1_desc:  '复制代码或截图保存，以便到店时展示。',
    store_s2_title: '前往最近的乐天移动门店',
    store_s2_desc:  '通过<a href="https://network.mobile.rakuten.co.jp/shop/" target="_blank" rel="noopener">门店查询页面</a>查找最近门店。',
    store_s3_title: '携带身份证件',
    store_s3_desc:  '驾照、个人编号卡或护照。不要忘记携带付款卡。',
    store_s4_title: '向工作人员出示代码',
    store_s4_desc:  '在办理手续时告知工作人员"我有促销码"，并展示代码。',
    store_s5_title: '当场领取SIM并开通',
    store_s5_desc:  '门店可当日开通，工作人员将耐心为您提供帮助。',
    faq_title: '常见问题',
    faq_sub:   '"我不允许你说不知道！"',
    faq_q1: '促销码应该何时使用？',
    faq_a1: '在新申请过程中有代码输入栏。申请完成后无法输入，请务必在办理过程中输入。',
    faq_q2: '14,000积分何时到账？',
    faq_a2: '根据活动条件和时间，到账时间各有不同。通常在申请完成后数周至次月末以乐天积分形式到账。',
    faq_q3: '没有乐天ID也能申请吗？',
    faq_a3: '签约乐天移动需要乐天ID。请先在乐天市场等平台免费注册账号后再办理申请。',
    faq_q4: '可以保留现有手机号码吗？',
    faq_a4: '可以，通过MNP（号码携带）可以保留现有号码。请先从现在的运营商获取MNP预约号后再申请。',
    faq_q5: '促销码可以多次使用吗？',
    faq_a5: '促销码每条新线路只能使用一次。可以向家人和朋友推荐同一代码，欢迎分享！',
    faq_q6: 'eSIM和实体SIM哪个更推荐？',
    faq_a6: '如果设备支持eSIM，eSIM可当日开通，更加方便。不支持eSIM的设备请选择实体SIM。',
    cta_quote: '"乐天移动实力不凡！"',
    cta_title: '立即使用促销码<br>获取14,000积分！',
    footer_contact:    '联系我们',
    footer_disclaimer: '免责声明',
    footer_official:   '官方网站',
    footer_about:      '关于作者',
    disclaimer_text:   '本网站是乐天员工提供的非官方信息网站。请通过<a href="https://network.mobile.rakuten.co.jp/" target="_blank" rel="noopener">官方网站</a>确认最新信息。',
    copyright: '© 2026 RakutenMobile 攻略指令. All rights reserved.',
    quotes_title: '也许存在的名言录',
    quotes_sub:   '"战场上的哲学家们可能会说的，关于通信费的真相"',
    qc_char:   '"真不想承认啊，自己在<em>通信费上犯下的错误</em>。"',
    qc_zeon:   '"通信费终于降低了。选择乐天移动的聪明人，将笑到最后。"',
    qc_garma:  '"你算计我！乐天！……如果<em>14,000积分</em>是这个陷阱，我甘愿跳进去！"',
    qc_amuro:  '"我有<em>节省的理由</em>！阿姆罗，签约！"',
    qc_bright: '"<em>从未吃过亏的人</em>，永远不懂省钱的喜悦！快去换吧！"',
    qc_ral:    '"让我来告诉你，<em>有无促销链接</em>就是省钱的决定性差距！"',
    about_tab_label: '关于作者',
    about_badge:  '🤖 高达爱好者 Rakuten 员工制作',
    about_tagline: '"这个网站是真实的。我对高达的热爱也是真实的。"',
    about_work:    '🏢 <strong>就职于:</strong> 乐天集团',
    about_hobby1:  '☕ <strong>爱好①:</strong> 喝咖啡',
    about_hobby2:  '🥃 <strong>爱好②:</strong> 用橙汁兑威士忌',
    about_hobby3:  '🤖 <strong>爱好③:</strong> 看高达（尤其喜欢一年战争篇）',
    about_message: '"这个网站靠谱吗……是真的吗？"请放心。<br>促销链接是真实的。14,000积分也是真实的。<br>我对高达和乐天的热爱，同样是真实的。<br><br><em>「如果你问是否真实——试试便知。」― 兰巴·拉尔风格</em>',
  },

  vi: {
    hero_quote:      '"Tôi không muốn thừa nhận — <em>lỗi lầm trong hóa đơn điện thoại</em> của chính mình."',
    hero_title:      'Nhận 14,000 điểm!<br>Chinh phục mạng di động với<br><span class="highlight">Rakuten Mobile!</span>',
    hero_sub:        'Dùng mã khuyến mãi nhân viên để đăng ký với giá tốt nhất.<br>Rakuten Mobile không phải vừa!',
    promo_label:     'Mã khuyến mãi',
    copy_btn:        'Sao chép',
    copy_msg:        'Đã sao chép!',
    cta_btn:         'Đăng ký ngay →',
    robot_caption:   'Chiến binh, giờ là lúc vươn dậy!',
    benefits_title:  'Ưu điểm của Rakuten Mobile',
    benefits_sub:    '"Đó là cái tôi! Tiếp tục trả tiền cước cao!"',
    b1_title: 'Giá cực hợp lý',
    b1_desc:  'Gói tốt nhất chỉ 3,278 yên/tháng (đã thuế) với dữ liệu không giới hạn.',
    b2_title: 'Tích điểm Rakuten',
    b2_desc:  'Tích điểm hàng tháng, dùng được trên Rakuten Ichiba. Tối đa 14,000 điểm với mã khuyến mãi!',
    b3_title: 'Vùng phủ sóng mở rộng',
    b3_desc:  'Tỷ lệ phủ sóng dân số toàn quốc ngày càng tăng. Mạng đối tác bổ sung ngoài vùng phủ.',
    b4_title: 'Gọi miễn phí qua Rakuten Link',
    b4_desc:  'Gọi nội địa miễn phí không giới hạn với app Rakuten Link (trừ một số đầu số).',
    b5_title: 'Không ràng buộc',
    b5_desc:  'Không kỳ hạn hợp đồng. Không phí hủy. Hủy bất cứ lúc nào.',
    b6_title: 'Thưởng 14,000 điểm',
    b6_desc:  'Đăng ký mới bằng mã khuyến mãi nhân viên và nhận ngay 14,000 điểm Rakuten!',
    steps_title: 'Cách sử dụng mã khuyến mãi',
    steps_sub:   '"Đây là tuổi trẻ sao?...Không, đây là sự khôn ngoan." Cứ tiến thẳng!',
    tab_online:  '🖥 Đăng ký trực tuyến',
    tab_store:   '🏪 Đăng ký tại cửa hàng',
    online_s1_title: 'Sao chép mã khuyến mãi',
    online_s1_desc:  'Nhấn nút sao chép ở đầu trang này để lấy mã.',
    online_s2_title: 'Truy cập trang chính thức Rakuten Mobile',
    online_s2_desc:  'Mở <a href="https://network.mobile.rakuten.co.jp/" target="_blank" rel="noopener">network.mobile.rakuten.co.jp</a> và nhấn "Đăng ký".',
    online_s3_title: 'Đăng nhập bằng Rakuten ID (hoặc đăng ký mới)',
    online_s3_desc:  'Nếu chưa có tài khoản Rakuten, hãy đăng ký miễn phí trước.',
    online_s4_title: 'Nhập mã trong biểu mẫu đăng ký',
    online_s4_desc:  'Dán mã đã sao chép vào ô "Mã khuyến mãi" và áp dụng.',
    online_s5_title: 'Xác minh danh tính và thông tin thanh toán',
    online_s5_desc:  'Xác minh bằng giấy phép lái xe hoặc thẻ My Number. Đăng ký thẻ tín dụng hoặc thẻ ghi nợ.',
    online_s6_title: 'Nhận SIM / Thiết bị',
    online_s6_desc:  'eSIM kích hoạt ngay trong ngày. SIM vật lý sẽ được gửi về nhà.',
    store_s1_title: 'Ghi lại mã khuyến mãi',
    store_s1_desc:  'Sao chép mã hoặc chụp màn hình để hiển thị tại cửa hàng.',
    store_s2_title: 'Đến cửa hàng Rakuten Mobile gần nhất',
    store_s2_desc:  'Tìm cửa hàng gần nhất trên <a href="https://network.mobile.rakuten.co.jp/shop/" target="_blank" rel="noopener">trang tìm kiếm cửa hàng</a>.',
    store_s3_title: 'Mang theo giấy tờ tùy thân',
    store_s3_desc:  'Giấy phép lái xe, thẻ My Number, hoặc hộ chiếu. Đừng quên thẻ thanh toán.',
    store_s4_title: 'Thông báo mã cho nhân viên',
    store_s4_desc:  'Trong quá trình đăng ký, nói với nhân viên rằng bạn có mã khuyến mãi và đưa cho họ xem.',
    store_s5_title: 'Nhận SIM và kích hoạt tại chỗ',
    store_s5_desc:  'Kích hoạt tại cửa hàng ngay trong ngày. Nhân viên sẽ hỗ trợ tận tình.',
    faq_title: 'Câu hỏi thường gặp',
    faq_sub:   '"Tôi sẽ không để bạn nói rằng bạn không biết!"',
    faq_q1: 'Khi nào nên nhập mã khuyến mãi?',
    faq_a1: 'Có ô nhập mã trong quá trình đăng ký mới. Không thể nhập sau khi hoàn tất đăng ký, hãy nhập trong quá trình đăng ký.',
    faq_q2: '14,000 điểm sẽ được trao khi nào?',
    faq_a2: 'Thời gian trao điểm phụ thuộc vào điều kiện chiến dịch. Thường được trao trong vài tuần đến cuối tháng sau khi đăng ký.',
    faq_q3: 'Không có Rakuten ID có thể đăng ký không?',
    faq_a3: 'Cần có Rakuten ID để đăng ký. Hãy đăng ký tài khoản miễn phí trên Rakuten Ichiba trước.',
    faq_q4: 'Có giữ nguyên số điện thoại hiện tại không?',
    faq_a4: 'Có, bạn có thể chuyển số qua MNP (Chuyển số di động). Lấy số đặt trước MNP từ nhà mạng hiện tại trước khi đăng ký.',
    faq_q5: 'Mã khuyến mãi có thể dùng nhiều lần không?',
    faq_a5: 'Mỗi mã chỉ dùng được một lần cho một đường dây mới. Bạn có thể giới thiệu cùng mã cho gia đình và bạn bè!',
    faq_q6: 'Nên chọn eSIM hay SIM vật lý?',
    faq_a6: 'Nếu thiết bị hỗ trợ eSIM, đây là lựa chọn tiện lợi với kích hoạt ngay trong ngày. Nếu không, chọn SIM vật lý.',
    cta_quote: '"Rakuten Mobile không phải vừa!"',
    cta_title: 'Dùng mã khuyến mãi ngay và<br>nhận 14,000 điểm!',
    footer_contact:    'Liên hệ',
    footer_disclaimer: 'Tuyên bố từ chối trách nhiệm',
    footer_official:   'Trang chính thức',
    footer_about:      'Về tác giả',
    disclaimer_text:   'Đây là trang thông tin không chính thức do nhân viên Rakuten tạo ra. Vui lòng kiểm tra <a href="https://network.mobile.rakuten.co.jp/" target="_blank" rel="noopener">trang chính thức</a> để biết thông tin mới nhất.',
    copyright: '© 2026 RakutenMobile 攻略指令. All rights reserved.',
    quotes_title: 'Những câu nói có thể đã tồn tại',
    quotes_sub:   '"Sự thật về hóa đơn điện thoại, theo những triết gia chiến trường"',
    qc_char:   '"Tôi không muốn thừa nhận — <em>sai lầm trong hóa đơn điện thoại</em> của chính mình."',
    qc_zeon:   '"Hóa đơn điện thoại cuối cùng đã giảm. Những người đủ thông minh để chọn Rakuten Mobile sẽ là người cười sau cùng."',
    qc_garma:  '"Rakuten, anh đã lừa tôi!... Nhưng nếu bẫy là <em>14,000 điểm</em>, tôi sẵn sàng nhảy vào!"',
    qc_amuro:  '"Tôi có lý do để tiết kiệm! Amuro, đăng ký ngay!"',
    qc_bright: '"Người chưa từng bị lừa không thể hiểu niềm vui tiết kiệm! <em>Chuyển mạng đi thôi!</em>"',
    qc_ral:    '"Hãy để tôi chỉ cho bạn điều quyết định — có hay không có <em>link khuyến mãi</em>."',
    about_tab_label: 'Tác giả',
    about_badge:  '🤖 Được tạo bởi nhân viên Rakuten mê Gundam',
    about_tagline: '"Trang web này là thật. Và tình yêu của tôi với Gundam cũng vậy."',
    about_work:    '🏢 <strong>Làm việc tại:</strong> Rakuten Group',
    about_hobby1:  '☕ <strong>Sở thích 1:</strong> Uống cà phê',
    about_hobby2:  '🥃 <strong>Sở thích 2:</strong> Pha rượu whisky với nước cam',
    about_hobby3:  '🤖 <strong>Sở thích 3:</strong> Xem Gundam (đặc biệt yêu thích arc Chiến tranh Một Năm)',
    about_message: '"Trang này có đáng tin không?" Yên tâm nha.<br>Link khuyến mãi là thật. 14,000 điểm cũng thật.<br>Và tình yêu của tôi với Gundam lẫn Rakuten? Cực kỳ thật.<br><br><em>「Muốn bằng chứng ư? Hãy thử và tự thấy.」― theo tinh thần Ramba Ral</em>',
  },

  hi: {
    hero_quote:      '"मैं मानना नहीं चाहता — अपने <em>फ़ोन बिल की ग़लती</em> को।"',
    hero_title:      '14,000 पॉइंट्स पाएं!<br>Rakuten Mobile से<br><span class="highlight">कनेक्टिविटी जीतें!</span>',
    hero_sub:        'एम्प्लॉयी प्रोमो कोड से सबसे सस्ते में कॉन्ट्रैक्ट करें।<br>Rakuten Mobile कमाल है!',
    promo_label:     'प्रोमो कोड',
    copy_btn:        'कॉपी करें',
    copy_msg:        'कॉपी हो गया!',
    cta_btn:         'अभी साइन अप करें →',
    robot_caption:   'योद्धा, अब उठने का समय है!',
    benefits_title:  'Rakuten Mobile के फ़ायदे',
    benefits_sub:    '"यह तो अहंकार है! महंगे बिल देते रहना!"',
    b1_title: 'बेहतरीन वैल्यू',
    b1_desc:  'बेस्ट प्लान पर सिर्फ ¥3,278/माह (टैक्स सहित) में अनलिमिटेड डेटा।',
    b2_title: 'Rakuten Points रिवॉर्ड',
    b2_desc:  'हर महीने पॉइंट्स कमाएं। प्रोमो कोड से अधिकतम 14,000 पॉइंट्स!',
    b3_title: 'नेटवर्क विस्तार',
    b3_desc:  'राष्ट्रीय कवरेज बढ़ रहा है। बाहर के क्षेत्रों में पार्टनर नेटवर्क।',
    b4_title: 'Rakuten Link से फ्री कॉल',
    b4_desc:  'Rakuten Link ऐप से घरेलू कॉल अनलिमिटेड फ्री (कुछ नंबर बाहर)।',
    b5_title: 'कोई बंधन नहीं',
    b5_desc:  'कोई कॉन्ट्रैक्ट नहीं। कोई कैंसलेशन फीस नहीं। कभी भी बंद करें।',
    b6_title: '14,000 पॉइंट्स बोनस',
    b6_desc:  'एम्प्लॉयी प्रोमो कोड से नए सब्सक्रिप्शन पर 14,000 Rakuten Points गारंटी!',
    steps_title: 'प्रोमो कोड कैसे इस्तेमाल करें',
    steps_sub:   '"क्या यही जवानी है?…नहीं, यही समझदारी है।" बिना झिझके आगे बढ़ें!',
    tab_online:  '🖥 ऑनलाइन साइन अप',
    tab_store:   '🏪 स्टोर में साइन अप',
    online_s1_title: 'प्रोमो कोड कॉपी करें',
    online_s1_desc:  'इस पेज के ऊपर कॉपी बटन दबाएं।',
    online_s2_title: 'Rakuten Mobile की आधिकारिक वेबसाइट खोलें',
    online_s2_desc:  '<a href="https://network.mobile.rakuten.co.jp/" target="_blank" rel="noopener">network.mobile.rakuten.co.jp</a> पर जाएं और "आवेदन करें" बटन दबाएं।',
    online_s3_title: 'Rakuten ID से लॉगिन करें (या नया रजिस्ट्रेशन)',
    online_s3_desc:  'अगर Rakuten अकाउंट नहीं है, पहले फ्री रजिस्ट्रेशन करें।',
    online_s4_title: 'फॉर्म में कोड डालें',
    online_s4_desc:  '"प्रोमो कोड" फील्ड में कोड पेस्ट करें और अप्लाई करें।',
    online_s5_title: 'ID वेरिफिकेशन और पेमेंट जानकारी',
    online_s5_desc:  'ड्राइविंग लाइसेंस या माय नंबर कार्ड से वेरिफाई करें। क्रेडिट/डेबिट कार्ड रजिस्टर करें।',
    online_s6_title: 'SIM/डिवाइस प्राप्त करें',
    online_s6_desc:  'eSIM उसी दिन एक्टिवेट हो जाती है। फिजिकल SIM घर पर भेजी जाएगी।',
    store_s1_title: 'प्रोमो कोड नोट करें',
    store_s1_desc:  'कोड कॉपी करें या स्क्रीनशॉट लें।',
    store_s2_title: 'नज़दीकी Rakuten Mobile शॉप जाएं',
    store_s2_desc:  '<a href="https://network.mobile.rakuten.co.jp/shop/" target="_blank" rel="noopener">शॉप फाइंडर</a> से नज़दीकी स्टोर खोजें।',
    store_s3_title: 'ID दस्तावेज़ साथ लाएं',
    store_s3_desc:  'ड्राइविंग लाइसेंस, माय नंबर कार्ड, या पासपोर्ट। पेमेंट कार्ड भी।',
    store_s4_title: 'स्टाफ को कोड दिखाएं',
    store_s4_desc:  'आवेदन के दौरान बताएं कि आपके पास प्रोमो कोड है और दिखाएं।',
    store_s5_title: 'वहीं SIM लें और एक्टिवेट करें',
    store_s5_desc:  'स्टोर में उसी दिन एक्टिवेशन संभव। स्टाफ आपकी मदद करेंगे।',
    faq_title: 'अक्सर पूछे जाने वाले सवाल',
    faq_sub:   '"मैं यह नहीं मानूंगा कि तुम नहीं जानते थे!"',
    faq_q1: 'प्रोमो कोड कब इस्तेमाल करें?',
    faq_a1: 'नए आवेदन की प्रक्रिया के दौरान कोड दर्ज करने का फील्ड होता है। आवेदन पूरा होने के बाद कोड नहीं डाल सकते।',
    faq_q2: '14,000 पॉइंट्स कब मिलेंगे?',
    faq_a2: 'कैंपेन की शर्तों पर निर्भर करता है। आमतौर पर साइन अप के कुछ हफ्तों से अगले महीने के अंत तक।',
    faq_q3: 'Rakuten ID के बिना आवेदन हो सकता है?',
    faq_a3: 'Rakuten ID जरूरी है। पहले Rakuten Ichiba पर फ्री अकाउंट बनाएं।',
    faq_q4: 'क्या मौजूदा नंबर रख सकते हैं?',
    faq_a4: 'हां, MNP (नंबर पोर्टेबिलिटी) से नंबर रख सकते हैं। पहले अपने मौजूदा ऑपरेटर से MNP रिज़र्वेशन नंबर लें।',
    faq_q5: 'प्रोमो कोड एक से ज़्यादा बार उपयोग हो सकता है?',
    faq_a5: 'एक नई लाइन के लिए एक बार ही उपयोग। परिवार और दोस्तों को भी यही कोड शेयर करें!',
    faq_q6: 'eSIM या फिजिकल SIM — कौन सा बेहतर?',
    faq_a6: 'अगर डिवाइस eSIM सपोर्ट करता है तो eSIM बेहतर — उसी दिन एक्टिवेशन। नहीं तो फिजिकल SIM चुनें।',
    cta_quote: '"Rakuten Mobile कमाल है!"',
    cta_title: 'अभी प्रोमो कोड इस्तेमाल करें और<br>14,000 पॉइंट्स पाएं!',
    footer_contact:    'संपर्क करें',
    footer_disclaimer: 'अस्वीकरण',
    footer_official:   'आधिकारिक साइट',
    footer_about:      'निर्माता के बारे में',
    disclaimer_text:   'यह साइट एक Rakuten कर्मचारी द्वारा बनाई गई अनौपचारिक जानकारी साइट है। नवीनतम जानकारी के लिए <a href="https://network.mobile.rakuten.co.jp/" target="_blank" rel="noopener">आधिकारिक साइट</a> देखें।',
    copyright: '© 2026 RakutenMobile 攻略指令. All rights reserved.',
    quotes_title: 'शायद मौजूद उद्धरण',
    quotes_sub:   '"युद्धभूमि के दार्शनिक फोन बिल की सच्चाई के बारे में कह सकते हैं"',
    qc_char:   '"मैं मानना नहीं चाहता — अपने <em>फोन बिल की गलती</em> को।"',
    qc_zeon:   '"फोन बिल आखिरकार कम हो गया। Rakuten Mobile चुनने वाले समझदार लोग ही अंत में हंसेंगे।"',
    qc_garma:  '"तुमने मुझे फंसाया, Rakuten!... लेकिन अगर यह <em>14,000 पॉइंट्स</em> का जाल है, तो मैं खुशी से गिरूंगा!"',
    qc_amuro:  '"मेरे पास <em>बचत करने का कारण</em> है! Amuro, अभी साइन अप!"',
    qc_bright: '"जिसने कभी नुकसान नहीं उठाया, वो बचत की खुशी नहीं समझेगा! <em>जल्दी बदलो!</em>"',
    qc_ral:    '"मैं तुम्हें दिखाऊंगा — <em>प्रोमो लिंक</em> होने या न होने का फर्क ही असली अंतर है!"',
    about_tab_label: 'निर्माता',
    about_badge:  '🤖 Gundam-प्रेमी Rakuten कर्मचारी द्वारा निर्मित',
    about_tagline: '"यह साइट असली है। और Gundam के लिए मेरा प्यार भी असली है।"',
    about_work:    '🏢 <strong>कार्यस्थल:</strong> Rakuten Group',
    about_hobby1:  '☕ <strong>शौक 1:</strong> कॉफी पीना',
    about_hobby2:  '🥃 <strong>शौक 2:</strong> व्हिस्की को ऑरेंज जूस से मिलाना',
    about_hobby3:  '🤖 <strong>शौक 3:</strong> Gundam देखना (One Year War arc खासतौर पर पसंद है)',
    about_message: '"यह साइट असली है या नहीं?" चिंता मत करिए।<br>प्रोमो लिंक असली है। 14,000 पॉइंट्स भी असली हैं।<br>और Gundam और Rakuten के प्रति मेरा प्यार? बिल्कुल असली।<br><br><em>「असली है या नहीं जानना है? खुद देखिए।」― Ramba Ral की भावना में</em>',
  },
};

/* ===== 2. 言語切替 ===== */
let currentLang = 'ja';

function applyLanguage(lang) {
  if (!i18n[lang]) return;
  currentLang = lang;
  const texts = i18n[lang];

  // data-i18n 属性を持つ全要素を更新
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (texts[key] !== undefined) {
      el.innerHTML = texts[key];
    }
  });

  // html lang 属性を更新
  document.documentElement.lang = lang;

  // アクティブボタンを更新
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

// 言語ボタンにイベントを設定
document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
});

/* ===== 3. プロモーションコードコピー機能 ===== */
function copyToClipboard(text, msgId, btnEl) {
  navigator.clipboard.writeText(text).then(() => {
    showCopyMsg(msgId, btnEl);
  }).catch(() => {
    // フォールバック (clipboard API 非対応ブラウザ向け)
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;opacity:0;';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch(e) {}
    document.body.removeChild(ta);
    showCopyMsg(msgId, btnEl);
  });
}

function showCopyMsg(msgId, btnEl) {
  const msg = document.getElementById(msgId);
  if (!msg) return;
  msg.classList.add('show');
  if (btnEl) {
    const orig = btnEl.textContent;
    btnEl.textContent = '✓';
    btnEl.style.background = '#4caf50';
    btnEl.style.color = '#fff';
    setTimeout(() => {
      btnEl.textContent = orig;
      btnEl.style.background = '';
      btnEl.style.color = '';
    }, 2000);
  }
  setTimeout(() => msg.classList.remove('show'), 2500);
}

const PROMO_URL = 'https://r10.to/hFGpN5';

function copyPromoCode() {
  const btn = document.getElementById('copyBtn');
  copyToClipboard(PROMO_URL, 'copyMsg', btn);
}

function copyPromoCode2() {
  copyToClipboard(PROMO_URL, 'copyMsg2', null);
}

/* ===== 4. FAQアコーディオン ===== */
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const isOpen = btn.getAttribute('aria-expanded') === 'true';
    const answer = btn.nextElementSibling;

    // トグル
    btn.setAttribute('aria-expanded', !isOpen);
    answer.classList.toggle('open', !isOpen);
  });
});

/* ===== 5. タブ切替 (申し込み手順) ===== */
function switchTab(type) {
  // コンテンツ
  document.querySelectorAll('.steps-content').forEach(c => c.classList.remove('active'));
  document.getElementById('steps-' + type).classList.add('active');

  // ボタン
  document.getElementById('tab-online').classList.toggle('active', type === 'online');
  document.getElementById('tab-store').classList.toggle('active', type === 'store');
}

/* ===== 6. About Widget トグル ===== */
function toggleAboutWidget() {
  const widget = document.getElementById('aboutWidget');
  const tab = widget.querySelector('.awt-tab');
  const isOpen = widget.classList.toggle('open');
  tab.setAttribute('aria-expanded', isOpen);
}

/* ===== 7. 星空エフェクト ===== */
function createStarfield(container, count) {
  for (let i = 0; i < count; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    const size = Math.random() < 0.15 ? (Math.random() * 2 + 1.5) : (Math.random() * 1.5 + 0.4);
    star.style.cssText = [
      `width:${size}px`,
      `height:${size}px`,
      `left:${Math.random() * 100}%`,
      `top:${Math.random() * 100}%`,
      `--twinkle-dur:${2 + Math.random() * 5}s`,
      `--twinkle-delay:${-(Math.random() * 6)}s`,
      `--star-lo:${0.1 + Math.random() * 0.35}`,
      `z-index:0`,
    ].join(';');
    container.appendChild(star);
  }
}

function spawnShootingStar(container) {
  const star = document.createElement('div');
  star.className = 'shooting-star';
  const startX = Math.random() * 70;
  const startY = Math.random() * 50;
  const dx = 200 + Math.random() * 200;
  const dy = 80 + Math.random() * 120;
  const dur = 1.2 + Math.random() * 1.2;
  star.style.cssText = [
    `left:${startX}%`,
    `top:${startY}%`,
    `--dx:${dx}px`,
    `--dy:${dy}px`,
    `--angle:${-20 - Math.random() * 20}deg`,
    `animation: shoot ${dur}s ease-out forwards`,
    `z-index:0`,
  ].join(';');
  container.appendChild(star);
  setTimeout(() => star.remove(), dur * 1000 + 100);
}

(function initSpace() {
  const targets = [
    { sel: '.hero',       count: 120 },
    { sel: '.quote-wall', count: 160 },
    { sel: '.cta-banner', count:  80 },
    { sel: '.faq',        count:  60 },
  ];
  targets.forEach(({ sel, count }) => {
    const el = document.querySelector(sel);
    if (el) createStarfield(el, count);
  });

  // 流れ星: heroとquote-wallに定期的に生成
  const shootTargets = ['.hero', '.quote-wall', '.cta-banner'];
  shootTargets.forEach(sel => {
    const el = document.querySelector(sel);
    if (!el) return;
    // 初回は少し遅らせてランダムに
    setInterval(() => {
      if (Math.random() < 0.6) spawnShootingStar(el);
    }, 3000 + Math.random() * 2000);
  });
})();

/* ===== 8. スムーズスクロール（ヘッダー分オフセット） ===== */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const id = a.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const headerH = document.querySelector('.site-header')?.offsetHeight || 0;
    const top = target.getBoundingClientRect().top + window.pageYOffset - headerH - 16;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});
