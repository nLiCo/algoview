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
];


// ----- 화면 요소 -----
const topicView = document.getElementById('topic-view');
const topicList = document.getElementById('topic-list');
const topicMessage = document.getElementById('topic-message');

const questionView = document.getElementById('question-view');
const questionInfo = document.getElementById('question-info');
const questionText = document.getElementById('question-text');
const choiceList = document.getElementById('choice-list');
const feedback = document.getElementById('feedback');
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
  topicMessage.hidden = true;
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

  // 아직 문제를 만들지 않은 주제
  if (questions.length === 0) {
    topicMessage.textContent = '이 주제의 문제는 준비 중입니다.';
    topicMessage.hidden = false;
    return;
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
}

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
