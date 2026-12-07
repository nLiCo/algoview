// ===== AlgoView 퀴즈 (quiz.html) =====
// 화면은 "주제 선택 → 문제 → 결과" 세 가지이고, 각각 <section>이다. hidden 속성으로 하나만 보이게 한다.
// common.js의 QUIZ_TOPICS(주제 목록)를 쓰므로 HTML에서 common.js를 먼저 불러와야 한다.


// ----- 문제 데이터 -----
// 문제 하나의 모양:
//   id: 문제 이름표, topic: 주제 id(QUIZ_TOPICS의 id), text: 문제 문장,
//   choices: 보기 4개, answer: 정답 보기 번호(0부터), explanation: 해설
// 나중에 문제에 array 필드를 넣으면 문제 문장 아래에 막대로 그릴 수 있다 (지금은 쓰지 않음)
const QUIZ_QUESTIONS = [
  // ----- 버블 정렬 -----
  {
    id: 'bubble-1', topic: 'bubble',
    text: '[5, 1, 4, 2, 8]에 버블 정렬을 할 때, 첫 번째 바퀴가 끝난 직후의 배열은?',
    choices: ['[1, 4, 2, 5, 8]', '[1, 2, 4, 5, 8]', '[1, 5, 4, 2, 8]', '[1, 4, 5, 2, 8]'],
    answer: 0,
    explanation: '이웃한 두 값을 비교해 앞이 크면 바꾸므로 5가 뒤로 밀려 가다가 8 앞에서 멈춥니다. 한 바퀴로 전체가 정렬되지는 않고, 가장 큰 값 8만 맨 뒤에 확정됩니다.',
  },
  {
    id: 'bubble-2', topic: 'bubble',
    text: '버블 정렬에서 바퀴 하나가 끝날 때마다 확실히 자리가 정해지는 것은?',
    choices: ['남은 값 중 가장 작은 값이 맨 앞에', '남은 값 중 가장 큰 값이 맨 뒤에', '처음 배열의 첫 번째 값', '정해지는 값이 없다'],
    answer: 1,
    explanation: '큰 값은 비교할 때마다 뒤로 밀려 가므로, 한 바퀴가 끝나면 남은 값 중 가장 큰 값이 맨 뒤에 놓입니다. 가장 작은 값을 찾아 앞으로 가져오는 것은 선택 정렬입니다.',
  },
  {
    id: 'bubble-3', topic: 'bubble',
    text: '이 사이트의 버블 정렬로 값 5개짜리 배열을 정렬하면 비교는 몇 번일까요? (이미 정렬된 배열이어도 마찬가지)',
    choices: ['4번', '5번', '10번', '25번'],
    answer: 2,
    explanation: '바퀴마다 비교가 4, 3, 2, 1번이라 모두 10번입니다. 이 사이트의 버블 정렬은 교환이 없는 바퀴가 있어도 일찍 멈추지 않으므로, 정렬된 배열에서도 10번 비교합니다.',
  },

  // ----- 선택 정렬 -----
  {
    id: 'selection-1', topic: 'selection',
    text: '[4, 2, 5, 1, 3]에 선택 정렬을 할 때, 첫 번째 바퀴가 끝난 직후의 배열은?',
    choices: ['[2, 4, 5, 1, 3]', '[1, 4, 2, 5, 3]', '[1, 2, 5, 4, 3]', '[1, 2, 3, 4, 5]'],
    answer: 2,
    explanation: '첫 바퀴는 전체에서 가장 작은 값 1을 찾아 맨 앞의 4와 한 번 교환합니다. 나머지 값의 순서는 그대로입니다.',
  },
  {
    id: 'selection-2', topic: 'selection',
    text: '선택 정렬에서 바퀴 하나 동안 일어나는 교환은 최대 몇 번일까요?',
    choices: ['0번', '1번', '남은 값의 개수만큼', '비교한 횟수만큼'],
    answer: 1,
    explanation: '한 바퀴 동안은 비교만 하면서 최솟값의 위치(minIndex)를 기억해 두고, 바퀴 끝에 한 번만 교환합니다. 최솟값이 이미 맨 앞에 있으면 교환하지 않습니다 (의사코드의 "minIndex ≠ i이면").',
  },
  {
    id: 'selection-3', topic: 'selection',
    text: '이미 정렬된 배열 [1, 2, 3, 4, 5]를 선택 정렬하면 비교는 몇 번일까요?',
    choices: ['0번', '4번', '5번', '10번'],
    answer: 3,
    explanation: '선택 정렬은 최솟값을 확인하려면 남은 값을 끝까지 봐야 하므로, 정렬돼 있어도 4 + 3 + 2 + 1 = 10번 비교합니다. 교환은 0번입니다.',
  },

  // ----- 삽입 정렬 -----
  {
    id: 'insertion-1', topic: 'insertion',
    text: '[3, 5, 2, 4]에 삽입 정렬을 할 때, 세 번째 값 2를 끼워 넣은 직후의 배열은?',
    choices: ['[3, 2, 5, 4]', '[2, 3, 5, 4]', '[2, 3, 4, 5]', '[3, 5, 2, 4]'],
    answer: 1,
    explanation: '2는 앞의 5, 3보다 작아서 한 칸씩 자리를 바꾸며 맨 앞까지 갑니다. 4는 아직 차례가 오지 않아 그대로입니다.',
  },
  {
    id: 'insertion-2', topic: 'insertion',
    text: '삽입 정렬이 가장 빨리 끝나는(비교가 가장 적은) 배열은?',
    choices: ['거꾸로 정렬된 배열', '무작위로 섞인 배열', '이미 정렬된 배열', '어떤 배열이든 똑같다'],
    answer: 2,
    explanation: '이미 정렬돼 있으면 값마다 바로 앞 값과 한 번만 비교하고 멈추므로, 값이 n개일 때 비교 n-1번으로 끝납니다. 거꾸로 정렬된 배열이 가장 느립니다.',
  },
  {
    id: 'insertion-3', topic: 'insertion',
    text: '이 사이트의 삽입 정렬은 앞부분을 "자리 확정"(진한 초록)이 아니라 "순서만 맞음"(연한 초록)으로 칠합니다. 그 이유는?',
    choices: ['앞부분은 아직 비교하지 않아서', '앞부분 값은 이미 최종 자리라서', '정렬이 끝나면 색을 한꺼번에 바꾸려고', '뒤에 있는 더 작은 값이 나중에 사이로 끼어들 수 있어서'],
    answer: 3,
    explanation: '앞부분은 서로 순서만 맞을 뿐, 뒤쪽의 더 작은 값이 끼어들면 한 칸씩 밀립니다. 그래서 정렬이 모두 끝나기 전에는 자리를 확정할 수 없습니다.',
  },

  // ----- 퀵 정렬 -----
  {
    id: 'quick-1', topic: 'quick',
    text: '이 사이트의 퀵 정렬은 구간의 맨 끝 값을 피벗으로 씁니다. [3, 7, 1, 6, 4]를 처음 분할한 직후의 배열은?',
    choices: ['[1, 3, 4, 6, 7]', '[3, 1, 4, 6, 7]', '[3, 1, 4, 7, 6]', '[4, 3, 7, 1, 6]'],
    answer: 1,
    explanation: '피벗 4보다 작은 3과 1을 만난 순서대로 앞으로 모은 뒤, 그 바로 뒤 칸의 7과 피벗 4를 교환합니다. 그러면 4는 자리가 확정되고, 앞뒤 구간은 아직 정렬 전입니다.',
  },
  {
    id: 'quick-2', topic: 'quick',
    text: '퀵 정렬에서 분할이 한 번 끝나면 무엇이 확실해질까요?',
    choices: ['피벗이 최종 자리에 놓인다', '배열의 앞쪽 절반이 정렬된다', '가장 작은 값이 맨 앞에 온다', '배열 전체가 정렬된다'],
    answer: 0,
    explanation: '피벗보다 작은 값은 모두 앞에, 큰 값은 모두 뒤에 있으므로 피벗은 더 움직일 일이 없습니다. 앞뒤 구간 안의 순서는 아직 정해지지 않았습니다.',
  },
  {
    id: 'quick-3', topic: 'quick',
    text: '맨 끝 값을 피벗으로 쓰는 퀵 정렬에 이미 정렬된 배열을 넣으면 걸리는 시간은? (n = 값의 개수)',
    choices: ['O(log n)', 'O(n)', 'O(n log n)', 'O(n²)'],
    answer: 3,
    explanation: '피벗이 늘 구간에서 가장 큰 값이라 분할해도 구간이 한 칸씩만 줄어듭니다. 비교가 (n-1) + (n-2) + … + 1번이 되어 O(n²)입니다. 평균적으로는 O(n log n)입니다.',
  },

  // ----- 병합 정렬 -----
  {
    id: 'merge-1', topic: 'merge',
    text: '병합 정렬(임시 배열을 쓰는 보통 방식)의 시간 복잡도는? (n = 값의 개수, 입력 모양과 관계없이)',
    choices: ['O(n)', 'O(n log n)', 'O(n²)', '입력에 따라 O(n)부터 O(n²)까지'],
    answer: 1,
    explanation: '배열을 반씩 나누는 단계가 약 log n번이고, 단계마다 합치는 데 약 n번 일하므로 O(n log n)입니다. 이 사이트는 막대가 두 개씩 보이지 않도록 배열 안에서 값을 밀며 합치기 때문에, 값을 옮기는 횟수는 이보다 많을 수 있습니다.',
  },
  {
    id: 'merge-2', topic: 'merge',
    text: '정렬된 두 묶음 [2, 5]와 [3, 4]를 하나로 합칠 때 비교는 몇 번 할까요?',
    choices: ['1번', '2번', '3번', '4번'],
    answer: 2,
    explanation: '2와 3(2가 먼저), 5와 3(3이 먼저), 5와 4(4가 먼저)로 3번 비교하면 오른쪽 묶음이 다 떨어집니다. 남은 5는 이미 제자리라 더 비교하지 않습니다.',
  },
  {
    id: 'merge-3', topic: 'merge',
    text: '[6, 2, 5, 1]에 병합 정렬을 할 때, 마지막 합치기를 하기 직전의 배열은?',
    choices: ['[2, 6, 1, 5]', '[1, 2, 5, 6]', '[2, 6, 5, 1]', '[1, 5, 2, 6]'],
    answer: 0,
    explanation: '반으로 나눈 [6, 2]와 [5, 1]을 각각 먼저 정렬해 [2, 6]과 [1, 5]를 만든 뒤, 마지막에 이 두 묶음을 합칩니다.',
  },

  // ----- BFS -----
  {
    id: 'bfs-1', topic: 'bfs',
    text: 'BFS(너비 우선 탐색)가 다음에 볼 칸을 넣어 두는 자료구조는?',
    choices: ['스택: 나중에 넣은 칸을 먼저 꺼낸다', '큐: 먼저 넣은 칸을 먼저 꺼낸다', '정렬된 배열: 도착점에 가까운 칸을 먼저 꺼낸다', '자료구조 없이 무작위로 고른다'],
    answer: 1,
    explanation: '먼저 넣은 칸부터 꺼내므로 시작점에서 1칸 거리, 2칸 거리… 순서로 물결처럼 퍼져 나갑니다. 큐 대신 스택을 쓰면 DFS가 됩니다.',
  },
  {
    id: 'bfs-2', topic: 'bfs',
    text: '벽이 있는 격자에서 BFS가 찾은 경로의 특징은? (도착점에 갈 수 있는 경우, 상하좌우로 한 칸씩 이동)',
    choices: ['항상 가장 짧은 경로(칸 수가 가장 적음)이다', '항상 가장 긴 경로이다', '항상 벽을 따라가는 경로이다', '실행할 때마다 길이가 달라진다'],
    answer: 0,
    explanation: '가까운 칸부터 차례로 꺼내므로, 도착점을 처음 꺼냈을 때가 가장 적은 칸을 거쳐 도착한 때입니다. 칸마다 이동 비용이 같을 때 성립하는 성질입니다.',
  },
  {
    id: 'bfs-3', topic: 'bfs',
    text: '벽 없는 3×3 격자에서 시작점이 (0, 0)입니다. 좌표는 (행, 열)이고 0부터 셉니다. 이웃은 위 → 오른쪽 → 아래 → 왼쪽 순서로 넣습니다. BFS가 네 번째로 꺼내는 칸은? (시작점이 첫 번째)',
    choices: ['(1, 0)', '(1, 1)', '(0, 2)', '(2, 0)'],
    answer: 2,
    explanation: '꺼내는 순서는 (0, 0) → (0, 1) → (1, 0) → (0, 2)입니다. (0, 1)을 꺼낼 때 넣은 (0, 2)는 그보다 먼저 넣은 (1, 0) 다음에 나옵니다. 1칸 거리 칸을 모두 꺼낸 뒤 2칸 거리 칸으로 넘어갑니다.',
  },

  // ----- DFS -----
  {
    id: 'dfs-1', topic: 'dfs',
    text: 'DFS(깊이 우선 탐색)를 반복문으로 만들 때 BFS와 달라지는 점은?',
    choices: ['이웃을 대각선까지 본다', '시작점과 도착점을 바꿔서 탐색한다', '벽도 지나갈 수 있다', '큐 대신 스택을 쓴다 (나중에 넣은 칸을 먼저 꺼낸다)'],
    answer: 3,
    explanation: '이 사이트의 BFS와 DFS는 같은 틀이고, 꺼낼 때 맨 앞에서 꺼내느냐(shift) 맨 뒤에서 꺼내느냐(pop)만 다릅니다. 이 차이 하나로 한 방향으로 깊이 파고드는 모양이 됩니다.',
  },
  {
    id: 'dfs-2', topic: 'dfs',
    text: 'DFS가 찾은 경로는 가장 짧은 경로일까요?',
    choices: ['항상 가장 짧다', '항상 BFS가 찾은 경로와 같다', '가장 짧다는 보장이 없다', '도착점에 절대 도착하지 못한다'],
    answer: 2,
    explanation: '갈 수 있는 데까지 한 방향으로 가 본 뒤에야 돌아오므로 멀리 돌아서 도착할 수 있습니다. 예를 들어 벽 없는 15×25 격자(기본 시작·도착점)에서 BFS 경로는 25칸, DFS 경로는 177칸입니다.',
  },
  {
    id: 'dfs-3', topic: 'dfs',
    text: '벽 없는 3×3 격자에서 시작점이 (0, 0)입니다. 좌표는 (행, 열)이고 0부터 셉니다. 이웃은 위 → 오른쪽 → 아래 → 왼쪽 순서로 스택에 넣습니다. DFS가 세 번째로 꺼내는 칸은? (시작점이 첫 번째)',
    choices: ['(0, 1)', '(0, 2)', '(1, 1)', '(2, 0)'],
    answer: 3,
    explanation: '스택은 나중에 넣은 칸을 먼저 꺼내므로, 오른쪽보다 나중에 넣은 아래 칸으로 먼저 갑니다. 그래서 (0, 0) → (1, 0) → (2, 0) 순서입니다. (0, 1)은 넣은 순서대로 꺼낸다고 생각했을 때의 답입니다.',
  },
];


// ----- 화면 요소 -----
const topicView = document.getElementById('topic-view');
const topicList = document.getElementById('topic-list');

const questionView = document.getElementById('question-view');
const questionInfo = document.getElementById('question-info');
const questionText = document.getElementById('question-text');
const choiceList = document.getElementById('choice-list');
const feedback = document.getElementById('feedback');
const answerStat = document.getElementById('answer-stat');
const nextBtn = document.getElementById('next-btn');

const resultView = document.getElementById('result-view');
const resultText = document.getElementById('result-text');
const resultBest = document.getElementById('result-best');
const retryBtn = document.getElementById('retry-btn');
const topicsBtn = document.getElementById('topics-btn');


// ----- 상태 -----
let currentTopic = null;      // 지금 푸는 주제 (QUIZ_TOPICS의 항목)
let currentQuestions = [];    // 지금 푸는 문제들 (순서를 섞은 복사본)
let questionIndex = 0;        // 지금 몇 번째 문제인지 (0부터)
let score = 0;                // 맞힌 문제 수
let answered = false;         // 이번 문제에 이미 답했는지 (두 번 채점하지 않으려고)
let questionShowCount = 0;    // 지금까지 문제 화면을 그린 횟수 (늦게 온 서버 응답을 가려내려고)


// ----- 화면 전환 -----
// 세 화면 중 하나만 보이게 한다
function showView(view) {
  topicView.hidden = (view !== topicView);
  questionView.hidden = (view !== questionView);
  resultView.hidden = (view !== resultView);
}

// 주제 선택 화면: 주제마다 버튼 하나. 버튼에는 주제 이름과 그 주제의 최고 점수를 보여 준다
function showTopicView() {
  topicList.textContent = '';   // 이전에 그린 버튼을 지운다
  const progress = loadQuizProgress();   // 저장된 최고 점수들 (common.js)

  for (const topic of QUIZ_TOPICS) {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'topic-btn';

    // 첫 줄: 주제 이름
    const nameLine = document.createElement('span');
    nameLine.className = 'topic-name';
    nameLine.textContent = topic.name;

    // 둘째 줄: 최고 점수. 기록이 없으면 안 풀었다고 쓴다
    const bestLine = document.createElement('span');
    bestLine.className = 'topic-best';
    const record = progress[topic.id];
    if (record && typeof record.best === 'number' && typeof record.total === 'number') {
      bestLine.textContent = '최고 ' + record.best + ' / ' + record.total;
    } else {
      bestLine.textContent = '아직 안 풀었음';
    }

    button.appendChild(nameLine);
    button.appendChild(bestLine);
    button.addEventListener('click', function () {
      startQuiz(topic.id);
    });
    item.appendChild(button);
    topicList.appendChild(item);
  }

  showView(topicView);
}

// 주제를 골라 첫 문제를 보여 준다
function startQuiz(topicId) {
  // 그 주제의 문제만 모은다
  const questions = [];
  for (const question of QUIZ_QUESTIONS) {
    if (question.topic === topicId) {
      questions.push(question);
    }
  }

  for (const topic of QUIZ_TOPICS) {
    if (topic.id === topicId) {
      currentTopic = topic;
    }
  }
  currentQuestions = shuffleCopy(questions);
  questionIndex = 0;
  score = 0;
  showQuestion();
}

// 지금 문제와 보기 버튼 4개를 그린다
function showQuestion() {
  questionShowCount++;
  answered = false;
  const question = currentQuestions[questionIndex];

  questionInfo.textContent = currentTopic.name + ' · ' + (questionIndex + 1) + ' / ' + currentQuestions.length + '번째 문제';
  questionText.textContent = question.text;

  // 보기 버튼은 문제마다 새로 만든다 (이전 문제의 정답·오답 색과 비활성 상태가 남지 않게)
  choiceList.textContent = '';
  for (let i = 0; i < question.choices.length; i++) {
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'choice';
    button.textContent = question.choices[i];
    button.addEventListener('click', function () {
      chooseAnswer(i);
    });
    item.appendChild(button);
    choiceList.appendChild(item);
  }

  feedback.hidden = true;
  answerStat.hidden = true;
  nextBtn.hidden = true;
  showView(questionView);
}

// 보기를 골랐을 때: 채점하고 해설을 보여 준다
function chooseAnswer(choiceIndex) {
  if (answered) {
    return;   // 이미 답한 문제
  }
  answered = true;

  const question = currentQuestions[questionIndex];
  const buttons = choiceList.querySelectorAll('.choice');

  // 보기를 모두 눌러 못 하게 막는다
  for (const button of buttons) {
    button.disabled = true;
  }

  // 정답 보기는 항상 초록, 틀리게 골랐으면 고른 보기를 빨강으로 칠한다
  buttons[question.answer].classList.add('correct');
  const isCorrect = (choiceIndex === question.answer);
  if (isCorrect) {
    score++;
  } else {
    buttons[choiceIndex].classList.add('wrong');
  }

  // 해설 칸: 맞았는지와 해설. 정답·오답 색은 CSS가 입힌다
  feedback.className = isCorrect ? 'feedback correct' : 'feedback wrong';
  feedback.textContent = (isCorrect ? '정답입니다! ' : '오답입니다. ') + question.explanation;
  feedback.hidden = false;

  // 마지막 문제이면 "결과 보기"
  if (questionIndex === currentQuestions.length - 1) {
    nextBtn.textContent = '결과 보기';
  } else {
    nextBtn.textContent = '다음 문제';
  }
  nextBtn.hidden = false;

  // 채점 결과를 다 보여 준 다음에 서버로 보낸다. 응답을 기다리지 않으므로 퀴즈는 바로 계속할 수 있다
  sendAnswer(question.id, isCorrect);
}

// ----- 전체 정답률 (서버) -----
// 해설 아래 정답률 줄에 글을 보여 준다
function showAnswerStat(text) {
  answerStat.textContent = text;
  answerStat.hidden = false;
}

// 답한 결과를 서버(server.js)에 보내고, 돌려받은 값으로 이 문제의 전체 정답률을 보여 준다
async function sendAnswer(questionId, isCorrect) {
  const myCount = questionShowCount;   // 보낼 때의 문제 화면 번호
  showAnswerStat('전체 정답률 불러오는 중…');

  let text = '전체 정답률을 불러오지 못했습니다.';
  try {
    const response = await fetch('./api/answers', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ questionId: questionId, correct: isCorrect })
    });
    if (response.ok) {
      const stat = await response.json();   // { attempts: 푼 횟수, correct: 맞힌 횟수 }
      const percent = Math.round(stat.correct / stat.attempts * 100);
      text = '이 문제 전체 정답률 ' + percent + '% (' + stat.attempts + '번 중 ' + stat.correct + '번)';
    }
  } catch (error) {
    // 서버가 없거나 연결이 끊긴 경우: 위에서 정한 실패 문구를 그대로 쓴다
  }

  // 응답을 기다리는 동안 다음 문제나 다시 풀기로 넘어갔으면 화면에 쓰지 않는다
  // (서버가 잠들어 있으면 깨어나는 데 1분 가까이 걸릴 수 있다)
  if (myCount === questionShowCount) {
    showAnswerStat(text);
  }
}


// ----- 다음 문제·결과 -----
// 다음 문제로 가거나, 마지막이면 결과를 보여 준다
function goNext() {
  questionIndex++;
  if (questionIndex < currentQuestions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

// 결과 화면: 결과 화면에 도착했을 때만 점수를 저장한다 (중간에 나가면 저장하지 않는다)
function showResult() {
  resultText.textContent = currentTopic.name + ' 결과: ' + score + ' / ' + currentQuestions.length;

  // 이번 점수가 최고 기록이어서 실제로 저장됐을 때만 "갱신" 문구를 보인다
  const isNewBest = saveQuizResult(currentTopic.id, score, currentQuestions.length);
  resultBest.hidden = !isNewBest;

  showView(resultView);
}

// 원본은 그대로 두고, 순서를 무작위로 섞은 새 배열을 돌려준다 (Fisher–Yates)
function shuffleCopy(list) {
  const result = list.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const k = Math.floor(Math.random() * (i + 1));   // 0 ~ i 중 하나
    const temp = result[i];
    result[i] = result[k];
    result[k] = temp;
  }
  return result;
}


// ----- 버튼 연결 -----
nextBtn.addEventListener('click', goNext);
retryBtn.addEventListener('click', function () {
  startQuiz(currentTopic.id);   // 같은 주제를 순서만 다시 섞어서 처음부터
});
topicsBtn.addEventListener('click', showTopicView);

// 페이지가 열리면 주제 선택 화면부터
showTopicView();
