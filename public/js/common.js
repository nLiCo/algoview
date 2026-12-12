// ===== AlgoView 공용 기능 (모든 페이지가 이 파일을 먼저 불러온다) =====
// 이 파일은 일반 <script>로 불리므로 최상위 이름이 페이지 스크립트(sort.js, graph.js, quiz.js)와 같은 전역 공간을 쓴다.
// 이름이 겹치면 페이지가 멈추거나 한쪽이 덮어쓰이므로, 새로 넣는 이름은 겹치지 않게 지어야 한다.
//
// [의사코드·실행 제어] sort.js와 graph.js에 똑같이 들어 있던 함수를 한곳에 모았다. (sort.html, graph.html에서만 쓴다)
//   이 함수들은 화면 요소나 상태를 매개변수로 넘겨받지 않고, 각 페이지의 스크립트가 만들어 둔 변수를 이름으로 바로 쓴다.
//   그래서 HTML에서 common.js를 페이지 스크립트보다 먼저 불러와야 하고,
//   페이지 스크립트는 아래 이름을 같은 뜻으로 정의해 두어야 한다.
//   의사코드 상자: codeLists(의사코드 목록들), codeScroll(스크롤되는 부분), codeVars(변수 값 줄), algoSelect(알고리즘 선택창)
//   실행 제어:    speedInput(속도 입력), SPEED_DELAYS(속도별 간격), runBtn(실행 버튼), timer(타이머), steps(제너레이터)
//   함수:         doStep(), setRunning() - startTimer()와 finish()가 페이지의 이 함수들을 거꾸로 불러 쓴다
//
// [의사코드 칸 너비 조절] 페이지 스크립트가 정의한 이름이 필요 없다. 요소를 매개변수로 받는다. (sort.html, graph.html에서만 쓴다)
//
// [퀴즈 기록] 페이지 스크립트가 정의한 이름이 필요 없다. 모든 페이지에서 쓸 수 있다. (quiz.html과 index.html이 쓴다)
//   이름에는 모두 QUIZ_ 또는 Quiz를 붙여 다른 스크립트의 이름과 겹치지 않게 했다.


// ----- 의사코드 -----
// 고른 알고리즘의 의사코드 목록만 보이게 한다
function showPseudocode() {
  for (const list of codeLists) {
    list.hidden = (list.dataset.algo !== algoSelect.value);
  }
}

// 변수 값을 "이름 = 값 · 이름 = 값" 모양으로 보여 준다 (예: "n = 10 · i = 2 · j = 5"). vars가 없으면 비운다
function showVars(vars) {
  const parts = [];
  if (vars) {
    for (const name in vars) {
      parts.push(name + ' = ' + vars[name]);
    }
  }
  codeVars.textContent = parts.join(' · ');
}

// 보이는 의사코드에서 lines에 든 줄(1부터)을 모두 강조한다. 빈 목록이면 강조를 모두 지운다
function highlightLines(lines) {
  let lastItem = null;   // 강조한 줄 중 마지막 줄 (지금 하는 일에 가장 가까운 줄)
  for (const list of codeLists) {
    const items = list.querySelectorAll('li');
    for (let i = 0; i < items.length; i++) {
      if (!list.hidden && lines.includes(i + 1)) {
        items[i].classList.add('current');
        lastItem = items[i];
      } else {
        items[i].classList.remove('current');
      }
    }
  }
  scrollToLine(lastItem);
}

// 줄이 코드 영역에서 다 보이지 않을 때만, 그 줄이 가운데쯤 오도록 코드 영역만 스크롤한다
// (이미 보이는 줄이면 그대로 둔다. 페이지 전체는 움직이지 않는다)
// 줄이 없으면 맨 위로 돌린다
function scrollToLine(item) {
  if (item === null) {
    codeScroll.scrollTop = 0;
    return;
  }

  // 지금 코드 영역에 보이는 범위
  const viewTop = codeScroll.scrollTop;
  const viewBottom = codeScroll.scrollTop + codeScroll.clientHeight;
  const itemTop = item.offsetTop;
  const itemBottom = item.offsetTop + item.offsetHeight;
  if (itemTop >= viewTop && itemBottom <= viewBottom) {
    return;   // 이미 잘 보인다
  }

  // 줄의 위쪽 위치에서 (영역 높이 - 줄 높이)의 절반만큼 빼면 줄이 가운데에 온다
  const top = item.offsetTop - (codeScroll.clientHeight - item.offsetHeight) / 2;
  codeScroll.scrollTo({ top: top, behavior: 'smooth' });
}


// ----- 실행 제어 (타이머) -----
// 속도 입력값(1~5)에 맞는 간격(ms)
function getDelay() {
  return SPEED_DELAYS[Number(speedInput.value) - 1];
}

// 자동 실행 타이머를 지금 속도로 시작한다
function startTimer() {
  timer = setInterval(doStep, getDelay());
}

// 타이머만 멈춘다. 제너레이터(steps)는 그대로 두므로 실행·한 단계로 이어서 진행할 수 있다
function stopTimer() {
  clearInterval(timer);
  timer = null;
}

// 탐색·정렬이 끝났을 때: 타이머를 멈추고 진행을 비우고 버튼을 처음 상태로 돌린다
function finish() {
  stopTimer();
  steps = null;
  runBtn.textContent = '실행';
  setRunning(false);
}


// ----- 의사코드 칸 너비 조절 -----
const CODE_MIN_WIDTH = 260;   // 의사코드 칸의 최소 너비(px). 처음 너비와 같다
const CODE_MAX_RATIO = 0.6;   // 의사코드 칸은 보기 영역 전체 폭의 60%까지만 넓힌다

// 손잡이(resizer)를 끌면 보기 영역(view)의 의사코드 칸 너비를 바꾼다
// view: 막대·손잡이·의사코드가 놓인 Grid 상자, resizer: 가운데 손잡이
// 너비는 CSS 변수 --code-width에 넣고, 실제 열 너비는 style.css의 grid-template-columns가 정한다
function setupCodeResizer(view, resizer) {
  let dragging = false;
  let grabOffset = 0;   // 손잡이를 잡은 곳과 의사코드 칸 왼쪽 끝 사이의 거리. 잡은 순간 칸이 튀지 않게 한다

  resizer.addEventListener('pointerdown', function (event) {
    dragging = true;
    grabOffset = resizer.nextElementSibling.getBoundingClientRect().left - event.clientX;
    resizer.setPointerCapture(event.pointerId);   // 포인터가 손잡이 밖으로 나가도 이벤트를 계속 받는다
    resizer.classList.add('dragging');
    event.preventDefault();
  });

  resizer.addEventListener('pointermove', function (event) {
    if (!dragging) {
      return;
    }
    const box = view.getBoundingClientRect();
    let width = box.right - event.clientX - grabOffset;
    // 최소 너비와 최대 너비(보기 영역의 60%) 사이로 자른다
    width = Math.max(CODE_MIN_WIDTH, Math.min(width, box.width * CODE_MAX_RATIO));
    view.style.setProperty('--code-width', width + 'px');
  });

  // 손을 떼거나 취소되면 끌기를 끝낸다 (포인터 캡처 덕분에 손잡이 밖에서 떼도 여기로 온다)
  function endDrag() {
    dragging = false;
    resizer.classList.remove('dragging');
  }
  resizer.addEventListener('pointerup', endDrag);
  resizer.addEventListener('pointercancel', endDrag);
}


// ----- 퀴즈 기록 (localStorage) -----
// 퀴즈 주제 목록: quiz.html(주제 선택)과 index.html(학습 진도)이 같이 쓴다
const QUIZ_TOPICS = [
  { id: 'bubble',    name: '버블 정렬' },
  { id: 'selection', name: '선택 정렬' },
  { id: 'insertion', name: '삽입 정렬' },
  { id: 'quick',     name: '퀵 정렬' },
  { id: 'merge',     name: '병합 정렬' },
  { id: 'bfs',       name: 'BFS (너비 우선 탐색)' },
  { id: 'dfs',       name: 'DFS (깊이 우선 탐색)' },
];
const QUIZ_PROGRESS_KEY = 'algoview-progress';   // localStorage에 기록을 넣어 두는 이름

// 저장된 기록을 { 주제id: { best: 최고 점수, total: 문제 수 } } 모양으로 돌려준다 (풀어 본 적 없는 주제는 키가 없다)
// 기록이 없거나, 값이 깨졌거나, localStorage를 쓸 수 없으면 빈 객체 {}를 돌려준다
function loadQuizProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(QUIZ_PROGRESS_KEY));
    // 객체일 때만 쓴다 (null, 숫자, 글자, 배열은 기록이 아니다)
    if (typeof saved === 'object' && saved !== null && !Array.isArray(saved)) {
      return saved;
    }
  } catch (error) {
    // 읽기나 해석에 실패하면 아래에서 빈 객체를 돌려준다
  }
  return {};
}

// 이번 점수가 그 주제의 최고 기록이면 저장하고 true, 아니면 저장하지 않고 false를 돌려준다
// 저장이 막혀서(localStorage 오류) 못 했을 때도 false이고, 오류는 밖으로 던지지 않는다
function saveQuizResult(topicId, score, total) {
  const progress = loadQuizProgress();
  const old = progress[topicId];
  if (old && score <= old.best) {
    return false;   // 기존 최고 기록 이하이면 그대로 둔다
  }

  progress[topicId] = { best: score, total: total };
  try {
    localStorage.setItem(QUIZ_PROGRESS_KEY, JSON.stringify(progress));
    return true;
  } catch (error) {
    return false;
  }
}

// 퀴즈 기록을 모두 지운다 (오류는 밖으로 던지지 않는다)
function resetQuizProgress() {
  try {
    localStorage.removeItem(QUIZ_PROGRESS_KEY);
  } catch (error) {
    // 지울 수 없어도 화면은 계속 동작해야 한다
  }
}
