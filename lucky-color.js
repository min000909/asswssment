
'use strict';

const userNameInput = document.getElementById('user-name');
const assessmentButton = document.getElementById('assessment');
const resultDivision = document.getElementById('result-area');

const answers = [
   { color: 'ピンク', luck: '恋愛運 ★★★★★', message: '笑顔が幸運を呼ぶ日！' },
  { color: 'ラベンダー', luck: '全体運 ★★★★★', message: '自分らしく過ごすといい日！' },
  { color: 'ミントグリーン', luck: '勉強運 ★★★★☆', message: '新しいことに挑戦しよう！' },
  { color: 'イエロー', luck: '対人運 ★★★★★', message: '明るい気持ちで過ごせそう！' },
  { color: 'スカイブルー', luck: '全体運 ★★★★☆', message: '落ち着いて行動するといい日！' }
];

assessmentButton.addEventListener('click', () => {
  const userName = userNameInput.value;

  if (userName.length === 0) {
    alert('名前を入力してください！');
    return;
  }

  resultDivision.innerHTML = '';

  const heading = document.createElement('h3');
  heading.innerText = '診断結果';
  resultDivision.appendChild(heading);

  const paragraph = document.createElement('p');
  paragraph.innerHTML = assessment(userName);
  resultDivision.appendChild(paragraph);
});

function assessment(userName) {
 let sumOfCharCode = 0;

  for (let i = 0; i < userName.length; i++) {
    sumOfCharCode += userName.charCodeAt(i);
  }

  const index = sumOfCharCode % answers.length;
  const result = answers[index];

  return `
    ${userName}さんの診断結果
    <p> ラッキーカラー：${result.color}</p>
    <p> 今日の運勢：${result.luck}</p>
    <p> メッセージ：${result.message}</p>
  `;
}
