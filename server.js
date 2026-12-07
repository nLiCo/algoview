// ===== AlgoView 서버 =====
// 1. public 폴더의 파일(html, css, js)을 주소 그대로 내보낸다.
// 2. 문제별 전체 정답률(푼 횟수, 맞힌 횟수)을 모아서 JSON 파일에 저장한다.
const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;   // 배포할 때는 Render가 PORT를 정해 준다

const DATA_FILE = path.join(__dirname, 'data', 'stats.json');        // 서버가 쓰는 파일 (git에 올리지 않는다)
const SEED_FILE = path.join(__dirname, 'data', 'stats-seed.json');   // 처음 값. 문제 id 목록이기도 하다


// ----- 통계 저장·불러오기 -----
// 통계의 모양: { 'bubble-1': { attempts: 푼 횟수, correct: 맞힌 횟수 }, ... }
// stats.json을 읽는다. 파일이 없거나 내용이 깨져 있으면 처음 값 파일을 읽는다
function loadStats() {
  try {
    const saved = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    if (typeof saved === 'object' && saved !== null && !Array.isArray(saved)) {
      return saved;
    }
  } catch (error) {
    // 아래에서 처음 값으로 시작한다
  }
  return JSON.parse(fs.readFileSync(SEED_FILE, 'utf8'));
}

// 통계는 서버가 켜져 있는 동안 메모리(stats)에 들고 있고, 바뀔 때마다 파일에 통째로 다시 쓴다
const stats = loadStats();

function saveStats() {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(stats, null, 2));
  } catch (error) {
    console.error('통계 파일을 저장하지 못했습니다:', error.message);   // 저장이 안 돼도 서버는 계속 응답한다
  }
}


// ----- API -----
app.use(express.json());   // 요청 본문의 JSON을 req.body로 읽는다 (JSON이 깨져 있으면 express가 400을 돌려준다)

// 모든 문제의 통계
app.get('/api/stats', function (req, res) {
  res.json(stats);
});

// 답 하나를 기록한다. 본문: { questionId: 'bubble-1', correct: true }
app.post('/api/answers', function (req, res) {
  const body = req.body || {};
  const questionId = body.questionId;
  const correct = body.correct;

  // 처음 값 파일에 있는 문제 id만 받는다
  // Object.hasOwn으로 확인한다. 'in'이나 stats[questionId]로 확인하면 '__proto__', 'toString' 같은 값이 통과한다
  if (typeof questionId !== 'string' || !Object.hasOwn(stats, questionId)) {
    res.status(400).json({ error: '알 수 없는 문제입니다.' });
    return;
  }
  if (typeof correct !== 'boolean') {
    res.status(400).json({ error: 'correct는 true 또는 false여야 합니다.' });
    return;
  }

  stats[questionId].attempts++;
  if (correct) {
    stats[questionId].correct++;
  }
  saveStats();
  res.json(stats[questionId]);   // 그 문제의 새 값. 화면이 이 값으로 정답률을 그린다
});


// ----- 정적 파일 -----
// public/ 안의 파일만 공개한다. server.js, package.json 같은 파일은 주소로 열리지 않는다
app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, function () {
  console.log('http://localhost:' + PORT + ' 에서 실행 중');
});
