// Frame Predictions 컨테이너
const framesContainer = document.querySelector('.frames');

// ✅ 실제 AI 모델 결과 폴더 구조에 맞게 경로 수정하세요
// 예시: images/frame1.jpg → 원본 프레임
//       mseg/frame1_m.png → M seg 결과
//       sseg/frame1_s.png → S seg 결과
const frames = [
  { original: "images/frame1.jpg", mseg: "mseg/frame1_m.png", sseg: "sseg/frame1_s.png" },
  { original: "images/frame2.jpg", mseg: "mseg/frame2_m.png", sseg: "sseg/frame2_s.png" },
  { original: "images/frame3.jpg", mseg: "mseg/frame3_m.png", sseg: "sseg/frame3_s.png" },
  { original: "images/frame4.jpg", mseg: "mseg/frame4_m.png", sseg: "sseg/frame4_s.png" },
  { original: "images/frame5.jpg", mseg: "mseg/frame5_m.png", sseg: "sseg/frame5_s.png" }
];

// ✅ 프레임 하나를 추가하는 함수
function addFrameSet(originalSrc, mSegSrc, sSegSrc) {
  const frameDiv = document.createElement('div');
  frameDiv.classList.add('frame');

  // 🔵 클릭 오버레이 추가
  const overlay = document.createElement('div');
  overlay.classList.add('click-overlay');
  frameDiv.appendChild(overlay);

  // 1️⃣ 원본 이미지 행
  const originalRow = document.createElement('div');
  originalRow.classList.add('frame-original-row');
  const originalImg = document.createElement('img');
  originalImg.src = originalSrc;
  originalImg.classList.add('frame-original');
  originalRow.appendChild(originalImg);

  // 2️⃣ M seg / S seg 행
  const segRow = document.createElement('div');
  segRow.classList.add('frame-seg-row');

  // M seg
  const mBox = document.createElement('div');
  mBox.classList.add('seg-box');
  const mImg = document.createElement('img');
  mImg.src = mSegSrc;
  mImg.classList.add('frame-seg');
  const mLabel = document.createElement('div');
  mLabel.classList.add('frame-label');
  mLabel.textContent = 'M seg';
  mBox.appendChild(mImg);
  mBox.appendChild(mLabel);

  // S seg
  const sBox = document.createElement('div');
  sBox.classList.add('seg-box');
  const sImg = document.createElement('img');
  sImg.src = sSegSrc;
  sImg.classList.add('frame-seg');
  const sLabel = document.createElement('div');
  sLabel.classList.add('frame-label');
  sLabel.textContent = 'S seg';
  sBox.appendChild(sImg);
  sBox.appendChild(sLabel);

  // 행 구성
  segRow.appendChild(mBox);
  segRow.appendChild(sBox);

  // 프레임 완성
  frameDiv.appendChild(originalRow);
  frameDiv.appendChild(segRow);

  // ✅ 클릭 시 선택/해제 토글
  frameDiv.addEventListener('click', () => {
    frameDiv.classList.toggle('selected');
  });

  framesContainer.appendChild(frameDiv);
}

// ✅ 페이지 로드 시 자동 생성
window.addEventListener('DOMContentLoaded', () => {
  frames.forEach(f => addFrameSet(f.original, f.mseg, f.sseg));
});
