// ===== AlgoView 서버 =====
// public 폴더의 파일(html, css, js)을 주소 그대로 내보낸다.
// (문제별 정답률 API는 다음 단계에서 이 파일에 추가한다)
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;   // 배포할 때는 Render가 PORT를 정해 준다

// public/ 안의 파일만 공개한다. server.js, package.json 같은 파일은 주소로 열리지 않는다
app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, function () {
  console.log('http://localhost:' + PORT + ' 에서 실행 중');
});
