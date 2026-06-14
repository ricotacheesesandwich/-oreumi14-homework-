// 사용데이터
const scores = [85, 92, 58, 74, 66, 100, 43];

// 문제 1. 등급 구하기
function getGrade(score) {
  if (score >= 90) {
    return "A";
  } else if (score >= 80) {
    return "B";
  } else if (score >= 70) {
    return "C";
  } else if (score >= 60) {
    return "D";
  } else {
    return "F";
  }
}

// 문제 2. 합격 여부 구하기

function isPassed(score) {
  if (score >= 60) {
    return true;
  } else {
    return false;
  }
}

// 문제 3. 평균 점수 구하기

function getAverage(scores) {
  let total = 0;
  for (let i = 0; i < scores.length; i++) {
    total += scores[i];
  }
  return total / scores.length;
}

// 문제 4. 합격 점수만 모으기
function getPassedScores(scores) {
  return scores.filter(function (score) {
    return score >= 60;
  });
}

// 문제 5. 점수 설명 문장 만들기

function getScoreMessages(scores) {
  return scores.map(function (score) {
    return `${score}점은 ${getGrade(score)}등급입니다.`;
  });
}

// 문제 6. 전체 리포트 출력하기

function printScoreReport(scores) {
  scores.forEach((score) => {
    console.log(
      `${score}점: ${getGrade(score)}등급, ${isPassed(score) ? "합격" : "불합격"}`,
    );
  });
}

// 문제 7. 최종 요약 출력하기
function printSummary(scores) {
  console.log(`평균 점수: ${getAverage(scores)}점`);
  console.log(`합격 점수: ${getPassedScores(scores)}`);
  console.log("점수 설명:");

  getScoreMessages(scores).forEach((message) => {
    console.log(message);
  });
}
// 도전 문제. 이름과 점수 연결하기
const names = ["민수", "지은", "도윤", "서연", "하준", "유나", "지호"];

function printNamedScoreReport(names, scores) {
  scores.forEach((score, index) => {
    console.log(
      `${names[index]}: ${score}점, ${getGrade(score)}등급, ${isPassed(score) ? "합격" : "불합격"}`,
    );
  });
}
