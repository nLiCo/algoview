// ===== AlgoView 퀴즈 (quiz.html) =====
// 화면은 "주제 선택 → 문제 → 결과" 세 가지이고, 각각 <section>이다. hidden 속성으로 하나만 보이게 한다.
// common.js의 QUIZ_TOPICS(주제 목록)를 쓰므로 HTML에서 common.js를 먼저 불러와야 한다.


// ----- 설정 -----
const QUESTIONS_PER_QUIZ = 3;   // 한 번 풀 때 나오는 문제 수 (주제의 문제 중에서 무작위로 뽑는다)


// ----- 문제 데이터 -----
// 문제 하나의 모양:
//   id: 문제 이름표, topic: 주제 id(QUIZ_TOPICS의 id), text: 문제 문장,
//   choices: 보기 4개, answer: 정답 보기 번호(0부터), explanation: 해설
// 문제를 추가하면 data/stats-seed.json에도 같은 id를 넣어야 서버가 그 문제의 답을 받는다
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
  {
    id: 'bubble-4', topic: 'bubble',
    text: '[5, 1, 4, 2, 8]에 버블 정렬을 할 때, 두 번째 바퀴가 끝난 직후의 배열은?',
    choices: ['[1, 4, 2, 5, 8]', '[1, 4, 5, 2, 8]', '[2, 1, 4, 5, 8]', '[1, 2, 4, 5, 8]'],
    answer: 3,
    explanation: '첫 바퀴가 끝나면 [1, 4, 2, 5, 8]이고, 두 번째 바퀴에서 4와 2를 바꿔 [1, 2, 4, 5, 8]이 됩니다.',
  },
  {
    id: 'bubble-5', topic: 'bubble',
    text: '[3, 1, 2]를 버블 정렬하면 교환은 몇 번 일어날까요?',
    choices: ['2번', '1번', '3번', '0번'],
    answer: 0,
    explanation: '3과 1을 바꿔 [1, 3, 2], 3과 2를 바꿔 [1, 2, 3]이 됩니다. 두 번째 바퀴에서는 바꿀 것이 없어 모두 2번입니다.',
  },
  {
    id: 'bubble-6', topic: 'bubble',
    text: '거꾸로 정렬된 [5, 4, 3, 2, 1]을 버블 정렬하면 교환은 몇 번일까요?',
    choices: ['5번', '10번', '4번', '20번'],
    answer: 1,
    explanation: '거꾸로 정렬된 배열은 비교할 때마다 교환합니다. 바퀴마다 4, 3, 2, 1번이라 모두 10번입니다.',
  },
  {
    id: 'bubble-7', topic: 'bubble',
    text: '버블 정렬이 한 번에 비교하는 두 값은?',
    choices: ['맨 앞 값과 맨 뒤 값', '기준값(피벗)과 다른 값', '지금까지의 최솟값과 다음 값', '서로 이웃한 두 값'],
    answer: 3,
    explanation: '버블 정렬은 이웃한 a[j]와 a[j+1]을 비교해 앞이 더 크면 바꿉니다.',
  },
  {
    id: 'bubble-8', topic: 'bubble',
    text: '버블 정렬의 평균 시간 복잡도는? (n = 값의 개수)',
    choices: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
    answer: 2,
    explanation: '바퀴가 약 n번이고 바퀴마다 최대 n번 비교하므로 O(n²)입니다.',
  },
  {
    id: 'bubble-9', topic: 'bubble',
    text: '값이 6개인 배열을 버블 정렬할 때, 첫 번째 바퀴에서 비교는 몇 번일까요?',
    choices: ['5번', '6번', '15번', '3번'],
    answer: 0,
    explanation: '이웃한 쌍은 값의 개수보다 하나 적습니다. 6개면 5쌍이라 5번 비교합니다. 15번은 모든 바퀴를 합친 횟수입니다.',
  },
  {
    id: 'bubble-10', topic: 'bubble',
    text: '이 사이트에서 버블 정렬의 첫 번째 바퀴가 끝나면, "자리 확정"(진한 초록)으로 칠해지는 막대는?',
    choices: ['맨 앞 막대', '가운데 막대', '교환한 모든 막대', '맨 뒤 막대'],
    answer: 3,
    explanation: '첫 바퀴가 끝나면 가장 큰 값이 맨 뒤에 놓이고 더 움직이지 않으므로, 맨 뒤 막대가 확정됩니다.',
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
  {
    id: 'selection-4', topic: 'selection',
    text: '[7, 4, 2, 9, 1]에 선택 정렬을 할 때, 두 번째 바퀴가 끝난 직후의 배열은?',
    choices: ['[1, 2, 4, 9, 7]', '[1, 4, 2, 9, 7]', '[1, 2, 4, 7, 9]', '[1, 2, 7, 9, 4]'],
    answer: 0,
    explanation: '첫 바퀴에 7과 1을 바꿔 [1, 4, 2, 9, 7], 두 번째 바퀴에 남은 값의 최솟값 2를 4와 바꿔 [1, 2, 4, 9, 7]이 됩니다.',
  },
  {
    id: 'selection-5', topic: 'selection',
    text: '거꾸로 정렬된 [5, 4, 3, 2, 1]을 선택 정렬하면 교환은 몇 번일까요?',
    choices: ['10번', '5번', '2번', '4번'],
    answer: 2,
    explanation: '5와 1을 바꾸고, 4와 2를 바꾸면 [1, 2, 3, 4, 5]가 됩니다. 그 뒤로는 최솟값이 이미 제자리라 교환하지 않습니다.',
  },
  {
    id: 'selection-6', topic: 'selection',
    text: '이 사이트의 선택 정렬에서 최솟값을 찾는 동안 보라색으로 표시되는 막대는?',
    choices: ['지금까지 찾은 가장 작은 값', '지금까지 찾은 가장 큰 값', '자리가 확정된 값', '아직 보지 않은 값'],
    answer: 0,
    explanation: '더 작은 값을 만나면 minIndex를 바꾸고, 보라색 표시도 그 막대로 옮겨 갑니다.',
  },
  {
    id: 'selection-7', topic: 'selection',
    text: '선택 정렬에서 바퀴 하나가 끝나면 무엇이 확정될까요?',
    choices: ['남은 값 중 가장 큰 값이 맨 뒤에', '남은 값 중 가장 작은 값이 남은 구간의 맨 앞에', '배열의 앞쪽 절반 전체', '피벗으로 고른 값'],
    answer: 1,
    explanation: '남은 구간에서 최솟값을 골라 그 구간의 맨 앞과 바꾸므로, 앞에서부터 한 칸씩 확정됩니다.',
  },
  {
    id: 'selection-8', topic: 'selection',
    text: '선택 정렬의 한 바퀴에서 최솟값이 이미 남은 구간의 맨 앞에 있으면 어떻게 할까요?',
    choices: ['같은 자리끼리 교환하고 1번으로 센다', '교환하지 않고 그 자리를 확정한다', '정렬을 바로 끝낸다', '다음 값과 교환한다'],
    answer: 1,
    explanation: 'minIndex가 i 그대로이면 옮길 필요가 없습니다. 교환 횟수도 늘지 않습니다.',
  },
  {
    id: 'selection-9', topic: 'selection',
    text: '값이 6개인 배열을 선택 정렬하면 비교는 모두 몇 번일까요?',
    choices: ['6번', '30번', '12번', '15번'],
    answer: 3,
    explanation: '바퀴마다 비교가 5, 4, 3, 2, 1번이라 모두 15번입니다. 배열의 모양과 관계없이 같습니다.',
  },
  {
    id: 'selection-10', topic: 'selection',
    text: '같은 배열을 정렬할 때, 선택 정렬이 버블 정렬보다 대체로 훨씬 적은 것은?',
    choices: ['비교 횟수', '바퀴 수', '필요한 배열 칸 수', '교환 횟수'],
    answer: 3,
    explanation: '선택 정렬은 바퀴마다 교환을 최대 1번만 합니다. 비교 횟수와 바퀴 수는 두 정렬이 같습니다.',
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
  {
    id: 'insertion-4', topic: 'insertion',
    text: '거꾸로 정렬된 [5, 4, 3, 2, 1]을 삽입 정렬하면 비교는 몇 번일까요?',
    choices: ['4번', '5번', '10번', '20번'],
    answer: 2,
    explanation: '새 값을 매번 맨 앞까지 옮겨야 해서 1, 2, 3, 4번씩 모두 10번 비교합니다.',
  },
  {
    id: 'insertion-5', topic: 'insertion',
    text: '[2, 1, 3, 4]를 삽입 정렬하면 비교는 몇 번일까요?',
    choices: ['3번', '6번', '4번', '1번'],
    answer: 0,
    explanation: '1을 넣을 때 1번(교환 후 맨 앞), 3과 4를 넣을 때는 바로 앞 값과 1번씩만 비교해 모두 3번입니다.',
  },
  {
    id: 'insertion-6', topic: 'insertion',
    text: '[4, 1, 3, 2]에 삽입 정렬을 할 때, 세 번째 값 3을 끼워 넣은 직후의 배열은?',
    choices: ['[1, 2, 3, 4]', '[1, 3, 4, 2]', '[1, 4, 3, 2]', '[3, 1, 4, 2]'],
    answer: 1,
    explanation: '먼저 1이 4 앞으로 가서 [1, 4, 3, 2]가 되고, 3이 4 앞으로 가서 [1, 3, 4, 2]가 됩니다.',
  },
  {
    id: 'insertion-7', topic: 'insertion',
    text: '삽입 정렬에서 끼워 넣는 값을 앞으로 옮기는 일은 언제 멈출까요?',
    choices: ['한 칸을 옮기자마자', '항상 맨 앞에 닿아야만', '배열에서 가장 큰 값을 만났을 때', '바로 앞 값이 더 크지 않거나 맨 앞에 닿았을 때'],
    answer: 3,
    explanation: 'j > 0이고 a[j-1] > a[j]인 동안만 교환합니다. 둘 중 하나라도 아니면 멈춥니다.',
  },
  {
    id: 'insertion-8', topic: 'insertion',
    text: '다음 중 삽입 정렬에서 교환이 한 번도 일어나지 않는 배열은?',
    choices: ['[1, 2, 3, 4]', '[4, 3, 2, 1]', '[2, 1, 4, 3]', '[1, 3, 2, 4]'],
    answer: 0,
    explanation: '이미 정렬돼 있으면 앞 값이 더 큰 경우가 없어 교환하지 않습니다.',
  },
  {
    id: 'insertion-9', topic: 'insertion',
    text: '삽입 정렬의 최악의 경우 시간 복잡도는? (n = 값의 개수)',
    choices: ['O(n)', 'O(log n)', 'O(n log n)', 'O(n²)'],
    answer: 3,
    explanation: '거꾸로 정렬된 배열이면 값마다 맨 앞까지 옮겨야 해서 O(n²)입니다. 가장 좋은 경우(이미 정렬됨)는 O(n)입니다.',
  },
  {
    id: 'insertion-10', topic: 'insertion',
    text: '삽입 정렬이 시작하자마자 처음으로 끼워 넣는 값은 배열의 몇 번째 값일까요?',
    choices: ['첫 번째', '두 번째', '가장 작은 값', '마지막'],
    answer: 1,
    explanation: '첫 번째 값 하나만 있는 앞부분은 이미 순서가 맞으므로, 두 번째 값부터 끼워 넣습니다.',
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
  {
    id: 'quick-4', topic: 'quick',
    text: '맨 끝 값을 피벗으로 쓸 때, [5, 2, 8, 1, 3]을 처음 분할한 직후의 배열은?',
    choices: ['[1, 2, 3, 5, 8]', '[2, 1, 3, 5, 8]', '[2, 1, 3, 8, 5]', '[3, 5, 2, 8, 1]'],
    answer: 1,
    explanation: '피벗 3보다 작은 2와 1을 만난 순서대로 앞으로 모은 뒤, 그 뒤 칸의 8과 피벗 3을 교환합니다.',
  },
  {
    id: 'quick-5', topic: 'quick',
    text: '이 사이트의 퀵 정렬로 이미 정렬된 [1, 2, 3, 4, 5]를 정렬하면 비교는 몇 번일까요?',
    choices: ['4번', '5번', '8번', '10번'],
    answer: 3,
    explanation: '피벗이 늘 가장 큰 값이라 구간이 한 칸씩만 줄어듭니다. 4 + 3 + 2 + 1 = 10번입니다.',
  },
  {
    id: 'quick-6', topic: 'quick',
    text: '퀵 정렬의 분할 과정에서 변수 i가 가리키는 것은?',
    choices: ['다음에 피벗보다 작은 값을 둘 자리', '피벗이 있는 자리', '지금 비교하고 있는 값', '가장 큰 값이 있는 자리'],
    answer: 0,
    explanation: 'j가 값을 하나씩 살펴보다가 피벗보다 작으면 a[i]와 바꾸고 i를 1 늘립니다.',
  },
  {
    id: 'quick-7', topic: 'quick',
    text: '퀵 정렬에서 구간에 값이 하나만 남으면(low = high) 어떻게 할까요?',
    choices: ['자기 자신과 비교를 한 번 한다', '비교 없이 자리를 확정한다', '그 값을 피벗으로 다시 분할한다', '옆 구간과 합친다'],
    answer: 1,
    explanation: '값이 하나면 이미 정렬된 것이므로 바로 자리가 확정됩니다.',
  },
  {
    id: 'quick-8', topic: 'quick',
    text: '퀵 정렬의 평균 시간 복잡도는? (n = 값의 개수)',
    choices: ['O(n)', 'O(n²)', 'O(n log n)', 'O(log n)'],
    answer: 2,
    explanation: '피벗이 구간을 대체로 비슷하게 나누면 나누는 단계가 약 log n번이고 단계마다 약 n번 비교합니다.',
  },
  {
    id: 'quick-9', topic: 'quick',
    text: '피벗이 구간에서 가장 작은 값이었다면, 분할이 끝난 뒤 피벗은 어디에 놓일까요?',
    choices: ['구간의 맨 앞', '구간의 가운데', '구간의 맨 뒤', '처음 있던 자리 그대로'],
    answer: 0,
    explanation: '피벗보다 작은 값이 없으므로 i가 구간의 맨 앞에 머물고, 피벗은 그 자리와 교환됩니다.',
  },
  {
    id: 'quick-10', topic: 'quick',
    text: '이 사이트의 퀵 정렬 화면에서 보라색 막대가 뜻하는 것은?',
    choices: ['지금까지의 최솟값', '자리가 확정된 값', '피벗(기준값)', '방금 교환한 값'],
    answer: 2,
    explanation: '분할하는 동안 다른 값들과 비교하는 기준인 피벗이 보라색입니다. 자리가 확정된 값은 초록색입니다.',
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
  {
    id: 'merge-4', topic: 'merge',
    text: '[4, 3, 2, 1]을 병합 정렬하면 비교는 모두 몇 번일까요?',
    choices: ['4번', '6번', '3번', '8번'],
    answer: 0,
    explanation: '[4, 3]과 [2, 1]을 정렬할 때 1번씩, [3, 4]와 [1, 2]를 합칠 때 2번이라 모두 4번입니다.',
  },
  {
    id: 'merge-5', topic: 'merge',
    text: '병합 정렬의 방식을 바르게 설명한 것은?',
    choices: ['큰 값을 이웃과 바꾸며 뒤로 보낸다', '피벗을 기준으로 작은 값과 큰 값을 나눈다', '반으로 나눠 각각 정렬한 뒤 합친다', '최솟값을 골라 앞에서부터 놓는다'],
    answer: 2,
    explanation: '하나짜리가 될 때까지 반으로 나눈 다음, 정렬된 두 묶음을 차례로 합쳐 올라옵니다.',
  },
  {
    id: 'merge-6', topic: 'merge',
    text: '정렬된 두 묶음 [1, 3, 5]와 [2, 4, 6]을 합칠 때 비교는 몇 번 할까요?',
    choices: ['3번', '5번', '6번', '9번'],
    answer: 1,
    explanation: '두 묶음의 맨 앞을 번갈아 가져오다가 마지막에 6만 남으면 비교가 필요 없습니다. 모두 5번입니다.',
  },
  {
    id: 'merge-7', topic: 'merge',
    text: '정렬된 두 묶음 [1, 2]와 [3, 4]를 합칠 때 비교는 몇 번 할까요?',
    choices: ['0번', '1번', '4번', '2번'],
    answer: 3,
    explanation: '1과 3, 2와 3을 비교하면 왼쪽 묶음이 끝납니다. 남은 3과 4는 이미 제자리입니다.',
  },
  {
    id: 'merge-8', topic: 'merge',
    text: '두 묶음을 합치기 직전에, 각 묶음은 어떤 상태일까요?',
    choices: ['각 묶음 안은 이미 정렬돼 있다', '두 묶음 모두 아직 섞여 있다', '왼쪽 묶음만 정렬돼 있다', '왼쪽 값이 모두 오른쪽 값보다 작다'],
    answer: 0,
    explanation: '작은 묶음부터 정렬하며 올라오므로 합칠 때 두 묶음은 각각 정렬돼 있습니다. 그래서 맨 앞끼리만 비교하면 됩니다.',
  },
  {
    id: 'merge-9', topic: 'merge',
    text: '이 사이트의 병합 정렬은 합칠 때 오른쪽 묶음의 값이 더 작으면 어떻게 할까요?',
    choices: ['두 값을 서로 맞바꾼다', '그 값을 앞에 끼워 넣고 왼쪽 값들을 한 칸씩 민다', '임시 배열을 화면에 하나 더 그린다', '그 값을 맨 뒤로 보낸다'],
    answer: 1,
    explanation: '같은 막대가 두 개 보이지 않도록 배열 안에서 합칩니다. 교과서의 임시 배열 방식과 다른 점입니다.',
  },
  {
    id: 'merge-10', topic: 'merge',
    text: '값 8개짜리 배열을 하나짜리 묶음이 될 때까지 반씩 나누면, 나누는 단계는 몇 번일까요?',
    choices: ['2번', '4번', '8번', '3번'],
    answer: 3,
    explanation: '8 → 4 → 2 → 1로 3번 나눕니다. 이 단계 수가 약 log n입니다.',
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
  {
    id: 'bfs-4', topic: 'bfs',
    text: '이 사이트의 BFS가 칸에 방문 표시를 하는 때는?',
    choices: ['칸을 큐에 넣을 때', '칸을 큐에서 꺼낼 때', '경로를 칠할 때', '탐색이 모두 끝났을 때'],
    answer: 0,
    explanation: '큐에 넣을 때 바로 표시해야 같은 칸이 큐에 두 번 들어가지 않습니다.',
  },
  {
    id: 'bfs-5', topic: 'bfs',
    text: '격자 탐색에서 방문 표시를 해 두는 가장 큰 이유는?',
    choices: ['경로를 벽 쪽으로 붙이려고', '도착점의 위치를 알아내려고', '같은 칸을 반복해서 처리하지 않으려고', '큐를 스택으로 바꾸려고'],
    answer: 2,
    explanation: '표시가 없으면 이웃끼리 서로를 계속 큐에 넣어 같은 칸을 끝없이 다시 처리할 수 있습니다.',
  },
  {
    id: 'bfs-6', topic: 'bfs',
    text: 'BFS가 도착점을 찾은 뒤 경로를 만들 때 쓰는 기록은?',
    choices: ['지금까지 방문한 칸의 수', '큐에 남은 칸의 수', '격자에 있는 벽의 위치', '각 칸에 오기 직전의 칸(이전 칸)'],
    answer: 3,
    explanation: '도착점에서 이전 칸을 따라 거슬러 올라가면 시작점에 닿습니다. 그 순서를 뒤집은 것이 경로입니다.',
  },
  {
    id: 'bfs-7', topic: 'bfs',
    text: '벽 없는 3×3 격자에서 (0, 0)부터 (2, 2)까지 BFS가 찾은 경로는 몇 칸일까요? (시작·도착 칸 포함, 상하좌우 이동)',
    choices: ['3칸', '4칸', '5칸', '9칸'],
    answer: 2,
    explanation: '아래로 2번, 오른쪽으로 2번 이동해야 하므로 시작 칸까지 5칸입니다. 대각선으로는 갈 수 없습니다.',
  },
  {
    id: 'bfs-8', topic: 'bfs',
    text: '벽 없는 3×3 격자의 가운데 (1, 1)에서 BFS를 시작합니다. 이웃은 위 → 오른쪽 → 아래 → 왼쪽 순서로 넣습니다. 두 번째로 꺼내는 칸은? (좌표는 (행, 열), 시작점이 첫 번째)',
    choices: ['(1, 2)', '(0, 1)', '(2, 1)', '(1, 0)'],
    answer: 1,
    explanation: '큐는 먼저 넣은 것부터 꺼내므로, 가장 먼저 넣은 위쪽 칸 (0, 1)이 나옵니다.',
  },
  {
    id: 'bfs-9', topic: 'bfs',
    text: '도착점이 벽으로 완전히 둘러싸여 있으면 BFS는 어떻게 될까요?',
    choices: ['벽 하나를 뚫고 지나간다', '끝나지 않고 계속 돈다', '가장 가까운 칸까지의 경로를 칠한다', '큐가 비면 갈 수 없다고 알린다'],
    answer: 3,
    explanation: '갈 수 있는 칸을 모두 꺼내고 나면 큐가 비고, 그때 "도착점에 갈 수 없습니다"를 알립니다.',
  },
  {
    id: 'bfs-10', topic: 'bfs',
    text: 'BFS가 칸을 방문해 나가는 모양은?',
    choices: ['한 방향으로 끝까지 간 뒤 돌아온다', '시작점에서 가까운 칸부터 퍼져 나간다', '도착점에 가까운 칸부터 방문한다', '매번 무작위로 칸을 고른다'],
    answer: 1,
    explanation: 'BFS는 도착점이 어디인지 보지 않고, 시작점에서 거리가 가까운 칸부터 차례로 방문합니다.',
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
  {
    id: 'dfs-4', topic: 'dfs',
    text: 'DFS가 쓰는 스택에서 칸을 꺼내는 규칙은?',
    choices: ['나중에 넣은 칸을 먼저 꺼낸다', '먼저 넣은 칸을 먼저 꺼낸다', '도착점에 가까운 칸을 먼저 꺼낸다', '무작위로 꺼낸다'],
    answer: 0,
    explanation: '스택은 마지막에 넣은 것을 먼저 꺼냅니다. 그래서 방금 발견한 칸 쪽으로 계속 파고듭니다.',
  },
  {
    id: 'dfs-5', topic: 'dfs',
    text: '이 사이트의 DFS가 칸에 방문 표시를 하는 때는?',
    choices: ['칸을 스택에 넣을 때', '경로를 칠할 때', '칸을 스택에서 꺼낼 때', '탐색이 끝난 뒤'],
    answer: 2,
    explanation: 'DFS는 꺼낼 때 방문 표시를 해야 깊이 우선 순서가 됩니다. BFS는 큐에 넣을 때 표시합니다.',
  },
  {
    id: 'dfs-6', topic: 'dfs',
    text: '이 사이트의 DFS에서, 스택에서 꺼낸 칸이 이미 방문한 칸이면?',
    choices: ['다시 한 번 처리한다', '건너뛰고 다음 칸을 꺼낸다', '탐색을 멈춘다', '방문 표시를 지운다'],
    answer: 1,
    explanation: '같은 칸이 스택에 여러 번 들어갈 수 있어서, 꺼냈을 때 이미 방문했으면 건너뜁니다.',
  },
  {
    id: 'dfs-7', topic: 'dfs',
    text: '벽 없는 3×3 격자의 가운데 (1, 1)에서 DFS를 시작합니다. 이웃은 위 → 오른쪽 → 아래 → 왼쪽 순서로 스택에 넣습니다. 두 번째로 방문하는 칸은? (좌표는 (행, 열), 시작점이 첫 번째)',
    choices: ['(1, 0)', '(0, 1)', '(1, 2)', '(2, 1)'],
    answer: 0,
    explanation: '마지막에 넣은 왼쪽 칸 (1, 0)이 스택 맨 위에 있어 먼저 나옵니다.',
  },
  {
    id: 'dfs-8', topic: 'dfs',
    text: 'DFS가 더 갈 곳이 없는 막다른 칸에 닿으면 어떻게 할까요?',
    choices: ['시작점부터 다시 탐색한다', '스택에 남은 칸 중 가장 최근에 넣은 칸에서 이어 간다', '벽을 하나 지운다', '탐색을 끝낸다'],
    answer: 1,
    explanation: '지나오며 스택에 넣어 둔 갈림길의 칸이 남아 있으므로, 맨 위 칸을 꺼내 이어서 탐색합니다.',
  },
  {
    id: 'dfs-9', topic: 'dfs',
    text: '도착점까지 길이 있는 격자에서 DFS에 대해 옳은 것은?',
    choices: ['항상 가장 짧은 경로로 도착한다', '도착점을 찾지 못하고 끝날 수 있다', 'BFS보다 항상 적은 칸을 방문한다', '경로가 가장 짧지는 않아도 도착점은 반드시 찾는다'],
    answer: 3,
    explanation: '갈 수 있는 칸을 빠짐없이 방문하므로 길이 있으면 찾습니다. 다만 최단 경로라는 보장은 없고, 방문 칸 수도 격자에 따라 다릅니다.',
  },
  {
    id: 'dfs-10', topic: 'dfs',
    text: '벽 없는 3×3 격자에서 (0, 0)부터 (2, 2)까지 이 사이트의 DFS가 찾은 경로는 몇 칸일까요? (시작·도착 칸 포함)',
    choices: ['3칸', '5칸', '7칸', '9칸'],
    answer: 1,
    explanation: '아래로 두 칸 간 뒤 오른쪽으로 두 칸 가서 5칸입니다. 이번에는 최단 경로와 같지만, DFS가 항상 그런 것은 아닙니다.',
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

// 주제를 골라 첫 문제를 보여 준다. "다시 풀기"도 이 함수를 쓰므로 그때마다 새로 뽑는다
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
  currentQuestions = shuffleCopy(questions).slice(0, QUESTIONS_PER_QUIZ);   // 섞은 뒤 앞에서 3개만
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

  // 보기 순서를 섞는다. order[p]는 화면의 p번째 자리에 놓을 "데이터의 원래 보기 번호"
  const order = [];
  for (let i = 0; i < question.choices.length; i++) {
    order.push(i);
  }
  const shuffledOrder = shuffleCopy(order);

  for (let p = 0; p < shuffledOrder.length; p++) {
    const originalIndex = shuffledOrder[p];
    const item = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'choice';
    button.textContent = question.choices[originalIndex];
    button.dataset.choice = originalIndex;   // 정답 확인용으로 원래 번호를 적어 둔다
    button.addEventListener('click', function () {
      chooseAnswer(originalIndex);   // 화면 위치가 아니라 원래 번호를 넘긴다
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
  // 보기는 섞여 있으므로 화면 위치가 아니라 버튼에 적어 둔 원래 번호(dataset.choice)로 찾는다
  const isCorrect = (choiceIndex === question.answer);
  if (isCorrect) {
    score++;
  }
  for (const button of buttons) {
    const originalIndex = Number(button.dataset.choice);
    if (originalIndex === question.answer) {
      button.classList.add('correct');
    } else if (originalIndex === choiceIndex) {
      button.classList.add('wrong');
    }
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
