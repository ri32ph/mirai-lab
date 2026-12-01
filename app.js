const labs=[
{path:'content/children-medicine/index.html',title:'おくすりののみかたラボ',audience:'乳幼児・保護者',icon:'🧸',color:'#e2edf4',catch:'親子に合った方法を見つけよう',entry:'子どものお薬の使い方・飲ませ方を調べる',menus:['年齢から探す','薬の種類から探す','困りごとから探す','飲ませ方を試してみる']},
{path:'content/kids-youth/index.html',title:'キミの未来ラボ',audience:'子ども・若者',icon:'🌱',color:'#fbe7d8',catch:'自分を知ることから始めよう',entry:'薬や体・心のことを楽しく学ぶ',menus:['薬','体と心','毎日の健康','未来を考える']},
{path:'content/adults/index.html',title:'わたしの未来ラボ',audience:'成人',icon:'☀️',color:'#e2eee2',catch:'忙しい毎日にも、自分を大切に',entry:'毎日の健康づくりのヒントを探す',menus:['薬との付き合い方','健康診断','食事・運動・睡眠','これからの健康']},
{path:'content/older-adults/index.html',title:'これからの未来ラボ',audience:'高齢者',icon:'🌷',color:'#e8e5f5',catch:'これからも、好きなことを',entry:'好きなことを続けるための工夫を探す',menus:['やりたいこと探し','薬と暮らし','食べる・動く・つながる','自分の希望を伝える']},
{path:'content/family/index.html',title:'家族の未来ラボ',audience:'家族・支援者',icon:'🤝',color:'#f8e3e3',catch:'大切な人も、自分も、大切に',entry:'子育て・介護や家族の薬について調べる',menus:['子育て','介護','家族の薬','支える人の健康']}];
const dialog=document.querySelector('#dialog'),body=document.querySelector('#dialog-body');
function show(html){if(!dialog||!body)return;body.innerHTML=html;if(!dialog.open)dialog.showModal();}
const closeBtn=document.querySelector('.close');if(closeBtn&&dialog){closeBtn.onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});}
function openLab(i){const l=labs[i];if(!l)return;show(`<p class="eyebrow">${l.audience}の方へ｜${l.title}</p><h2 id="dialog-title">${l.icon} ${l.entry}</h2><p>${l.catch}</p><h3>ここで調べられること・できること</h3><ul>${l.menus.map(m=>`<li>${m}</li>`).join('')}</ul><p><a class="primary" href="${l.path}">${l.title}へ進む →</a></p><p class="sample-note">テーマ別の解説ページを公開しています。気になる項目から読んでみましょう。<br>共通メニュー：知る・考える・やってみる・相談する・ふり返る</p>${i===3?'<button class="primary" id="try-lab">体験サンプルを試す ↗</button>':''}`);const tryBtn=document.querySelector('#try-lab');if(tryBtn)tryBtn.onclick=start;}
const audienceArt=['children','youth','adults','older','family'];
const audienceImages={"children":{"src":"assets/images/home/children-480.1b80a72892.webp","srcset":"assets/images/home/children-320.30a44ba732.webp 320w, assets/images/home/children-480.1b80a72892.webp 480w","width":480,"height":480},"youth":{"src":"assets/images/home/youth-480.4f34e0a6bb.webp","srcset":"assets/images/home/youth-320.858c1c6ada.webp 320w, assets/images/home/youth-480.4f34e0a6bb.webp 480w","width":480,"height":480},"adults":{"src":"assets/images/home/adults-480.fb4888beb4.webp","srcset":"assets/images/home/adults-320.8194355215.webp 320w, assets/images/home/adults-480.fb4888beb4.webp 480w","width":480,"height":480},"older":{"src":"assets/images/home/older-480.e255e30a16.webp","srcset":"assets/images/home/older-320.240f31428b.webp 320w, assets/images/home/older-480.e255e30a16.webp 480w","width":480,"height":480},"family":{"src":"assets/images/home/family-480.075c4eb50f.webp","srcset":"assets/images/home/family-320.daefcf0689.webp 320w, assets/images/home/family-480.075c4eb50f.webp 480w","width":480,"height":480}};
const labGrid=document.querySelector('#lab-grid');if(labGrid)labGrid.innerHTML=labs.map((l,i)=>`<a class="lab-card" style="--card:${l.color}" href="${l.path}"><span class="audience">${l.audience} · ${l.title}</span><h3>${l.entry}</h3><p class="catch">${l.catch}</p><span class="card-arrow" aria-hidden="true">→</span><img class="audience-art" src="${audienceImages[audienceArt[i]].src}" srcset="${audienceImages[audienceArt[i]].srcset}" sizes="(max-width:580px) 55vw, 240px" width="${audienceImages[audienceArt[i]].width}" height="${audienceImages[audienceArt[i]].height}" decoding="async" alt="" loading="lazy"></a>`).join('');document.querySelectorAll('[data-lab]').forEach(b=>b.onclick=()=>openLab(+b.dataset.lab));
const topics = {
  "薬": [
    [
      "content/children-medicine/index.html",
      "子どもの薬の使い方・飲ませ方",
      "おくすりののみかたラボ"
    ],
    [
      "content/medicine-guide/index.html",
      "薬・市販薬・サプリメントの基本",
      "薬の使い方ガイド"
    ],
    [
      "qa.html?q=薬",
      "「薬」に関する記事をすべて検索",
      "キーワード検索"
    ]
  ],
  "食事": [
    [
      "content/health-habits/food-interactions.html",
      "食べ物と薬の関係を知る",
      "健康習慣と薬"
    ],
    [
      "content/adults/index.html",
      "毎日の食事を見直す",
      "わたしの未来ラボ"
    ],
    [
      "content/older-adults/index.html",
      "食べる楽しみを続ける",
      "これからの未来ラボ"
    ]
  ],
  "運動": [
    [
      "content/adults/index.html",
      "自分に合う体の動かし方",
      "わたしの未来ラボ"
    ],
    [
      "content/older-adults/index.html",
      "好きなことを続ける工夫",
      "これからの未来ラボ"
    ],
    [
      "content/health-habits/index.html",
      "食事・運動・睡眠と薬の関係",
      "健康習慣と薬"
    ]
  ],
  "睡眠": [
    [
      "content/health-habits/sleep-medicines.html",
      "睡眠と薬の関係を知る",
      "健康習慣と薬"
    ],
    [
      "content/adults/index.html",
      "毎日の休み方を考える",
      "わたしの未来ラボ"
    ],
    [
      "content/kids-youth/index.html",
      "体と心を知る",
      "キミの未来ラボ"
    ]
  ],
  "心": [
    [
      "content/kids-youth/index.html",
      "自分の気持ちを知る",
      "キミの未来ラボ"
    ],
    [
      "content/family/index.html",
      "支える人の健康",
      "家族の未来ラボ"
    ]
  ],
  "暮らし": [
    [
      "content/older-adults/index.html",
      "これからやりたいことを探す",
      "これからの未来ラボ"
    ],
    [
      "content/family/index.html",
      "子育て・介護の困りごと",
      "家族の未来ラボ"
    ],
    [
      "https://machicare.vercel.app/",
      "諫早市の医療・薬・介護の相談先",
      "まちの健康・医療案内（外部）"
    ]
  ]
};
const icons = ['◌','◒','↗','☾','♡','⌂'];
const topicButtonsEl=document.querySelector('.topic-buttons');
const topicResultsEl=document.querySelector('#topic-results');
function filterTopic(t){
 if(!topics[t]||!topicResultsEl)return;
 document.querySelectorAll('[data-topic]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.topic===t));
 topicResultsEl.innerHTML=topics[t].map(([href,title,meta])=>{
  const attrs=href.startsWith('http')?' target="_blank" rel="noopener noreferrer"':'';
  return `<a class="result" href="${href}"${attrs}>${title} ↗<small>${meta} · 内容を見る</small></a>`;
 }).join('');
}
if(topicButtonsEl&&topicResultsEl){
 topicButtonsEl.innerHTML=Object.keys(topics).map((t,i)=>`<button aria-pressed="${i===0}" data-topic="${t}">${icons[i]} ${t}</button>`).join('');
 document.querySelectorAll('[data-topic]').forEach(b=>b.onclick=()=>filterTopic(b.dataset.topic));
 filterTopic('薬');
}
const fontBtn=document.querySelector('#font');if(fontBtn)fontBtn.onclick=()=>{const active=document.body.classList.toggle('large');fontBtn.setAttribute('aria-pressed',active);fontBtn.innerHTML=active?'標準の文字に <span>A</span>':'文字を大きく <span>A＋</span>';};
function start(){show('<p class="eyebrow">気づく → 考える</p><h2 id="dialog-title">これからも、続けたいことは？</h2><p>今の気持ちに近いものを1つ選んでください。</p><div class="choices">'+['散歩や外出を楽しむ','大切な人とつながる','趣味の時間を楽しむ','まだ決まっていない'].map((v,i)=>`<button data-choice="${i}">${v} →</button>`).join('')+'</div><p class="sample-note">正解・不正解はありません。医療判断を行うものではありません。</p>');document.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>step(+b.dataset.choice));}
function step(i){const items=[['散歩や外出を楽しむ','行ってみたい場所を1つ書き出す'],['大切な人とつながる','話してみたい人を1人思い浮かべる'],['趣味の時間を楽しむ','好きなことのために5分だけ時間をつくる'],['まだ決まっていない','今日、少しうれしかったことを1つ思い出す']];const [wish,action]=items[i];show(`<p class="eyebrow">選ぶ → やってみる</p><h2 id="dialog-title">今日の小さな一歩</h2><p>大切にしたいこと：${wish}</p><div class="experience-card"><h3>${action}</h3><p>今の暮らしの中で、できそうなタイミングを考えてみましょう。</p></div><p>この一歩を、今日のメモにしますか？</p><button class="primary" id="choose">この一歩を選ぶ →</button><p><button id="back">選び直す</button></p>`);document.querySelector('#back').onclick=start;document.querySelector('#choose').onclick=()=>{show(`<p class="eyebrow">ふり返るためのメモ</p><h2 id="dialog-title">わたしの「これから」カード</h2><p>大切にしたいこと：${wish}</p><h3>今日の一歩：${action}</h3><p>やってみて感じたこと：<br>＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿</p><p class="sample-note">体験サンプルです。入力内容は保存・送信されません。</p><button class="primary" id="print">カードを印刷する</button>`);document.querySelector('#print').onclick=()=>window.print();};}
const startBtn=document.querySelector('#start');if(startBtn)startBtn.onclick=start;
document.querySelectorAll('[data-info]').forEach(b=>b.onclick=()=>show(b.dataset.info==='trust'?'<h2 id="dialog-title">情報の信頼性について</h2><p>医療情報は、厚生労働省・PMDA・学会ガイドライン・査読論文などを確認し、主要な出典、公開日、最終確認日を示す方針です。</p><p>一般的な情報と個別の医療判断を区別し、薬ごとの違いに配慮します。不安や罪悪感をあおらず、安全で実行可能な選択肢を届けます。</p>':'<h2 id="dialog-title">相談先について</h2><p>薬の使い方や飲ませ方など、個別のお薬については、処方元の医師や、薬を受け取った薬局の薬剤師へご相談ください。</p><p>相談時には、お薬手帳や薬の名前がわかるものがあると、状況を伝えやすくなります。</p><p class="sample-note">この試作サイトでは相談の受付は行っていません。</p>'));
