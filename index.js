const wolfbtn = document.querySelector("#wolfbtn");
const chickbtn = document.querySelector("#chickbtn");
const boatMovebtn = document.querySelector("#boatMovebtn");
const resetbtn = document.querySelector("#resetbtn");
const wolf_0 = document.querySelector("#wolf-0");
const wolf_1 = document.querySelector("#wolf-1");
const wolf_2 = document.querySelector("#wolf-2");
const chick_3 = document.querySelector("#chick-3");
const chick_4 = document.querySelector("#chick-4");
const chick_5 = document.querySelector("#chick-5");
const left_back = document.querySelector("#left-bank");
const Bboat = document.querySelector("#boat");
const right_back = document.querySelector("#right-bank");
const boatreset = document.querySelector("#boatreset");
const wolfAreaL = document.querySelector("#wolfAreaL");
const chickAreaL = document.querySelector("#chickAreaL");
const wolfAreaR = document.querySelector("#wolfAreaR");
const chickAreaR = document.querySelector("#chickAreaR");
let attempt = document.querySelector("#attempt");
const notice = document.querySelector(".notice");

let left = [
  { id: 0, name: "늑대" },
  { id: 1, name: "늑대" },
  { id: 2, name: "늑대" },
  { id: 3, name: "병아리" },
  { id: 4, name: "병아리" },
  { id: 5, name: "병아리" },
];
let right = [];
let boat = [];
let boatPosition = "left";

// 동물 이미지 옮기는 함수
const animalimg = (animal, val) => {
  const img = document.getElementById(`${animal}-${val}`);
  Bboat.appendChild(img);
};

// 늑대 옮기는 함수
const wolfMove = (val) => {
  let wolf;
  if (boatPosition === "left") {
    wolf = left.find((v) => v.id === val);
    if (!wolf) return;
    boat.push(wolf);
    left = left.filter((v) => v.id !== val);
    animalimg("wolf", val);
  } else {
    wolf = right.find((v) => v.id === val);
    if (!wolf) return;
    boat.push(wolf);
    right = right.filter((v) => v.id !== val);
    animalimg("wolf", val);
  }
  console.log("보트 상태:", boat);
};

//병아리 옮기는 함수
const chickMove = (val) => {
  let chick;
  if (boatPosition === "left") {
    chick = left.find((v) => v.id === val);
    if (!chick) return;
    boat.push(chick);
    left = left.filter((v) => v.id !== val);
    animalimg("chick", val);
  } else {
    chick = right.find((v) => v.id === val);
    if (!chick) return;
    boat.push(chick);
    right = right.filter((v) => v.id !== val);
    animalimg("chick", val);
  }
  console.log("보트 상태:", boat);
};

// 보트에 있는 동물들 리셋
boatreset.addEventListener("click", () => {
  if (boat.length === 0) {
    console.log("뗏목에 아무도 없습니다.");
    return;
  }

  const boatCopy = [...boat];

  boatCopy.forEach((animal) => {
    const img = document.getElementById(
      `${animal.name === "늑대" ? "wolf" : "chick"}-${animal.id}`
    );

    if (boatPosition === "left") {
      // 왼쪽에 뗏목이 있을 경우
      if (animal.name === "늑대") {
        wolfAreaL.appendChild(img);
        img.style.transform = "scaleX(1)";
        left.push(animal);
      } else {
        chickAreaL.appendChild(img);
        img.style.transform = "scaleX(1)";
        left.push(animal);
      }
    } else {
      // 오른쪽에 뗏목이 있을 경우
      if (animal.name === "늑대") {
        wolfAreaR.appendChild(img);
        img.style.transform = "scaleX(-1)";
        right.push(animal);
      } else {
        chickAreaR.appendChild(img);
        img.style.transform = "scaleX(-1)";
        right.push(animal);
      }
    }
  });

  boat = []; // 뗏목 비우기
  console.log("뗏목이 비워졌습니다.");
  console.log("왼쪽:", left);
  console.log("보트:", boat);
  console.log("오른쪽:", right);
});

// 늑대가 병아리를 잡아먹는 경우(실패)
const checkGameOver = () => {
  const leftWolves = left.filter((v) => v.name === "늑대").length;
  const leftChicks = left.filter((v) => v.name === "병아리").length;

  const rightWolves = right.filter((v) => v.name === "늑대").length;
  const rightChicks = right.filter((v) => v.name === "병아리").length;

  if (leftChicks > 0 && leftWolves > leftChicks) {
    alert("💀 왼쪽에서 병아리가 잡아먹혔어요! 게임 오버");
    resetGame();
  } else if (rightChicks > 0 && rightWolves > rightChicks) {
    alert("💀 오른쪽에서 병아리가 잡아먹혔어요! 게임 오버");
    resetGame();
  }
};

// 모든 동물을 오른쪽으로 옮긴경우(성공)
const checkWin = () => {
  if (right.length === 6) {
    alert("🎉 축하합니다! 모든 동물이 무사히 강을 건넜습니다!");
    resetGame();
  }
};

// 게임 초기화
const resetGame = () => {
  // 상태 초기화
  left = [
    { id: 0, name: "늑대" },
    { id: 1, name: "늑대" },
    { id: 2, name: "늑대" },
    { id: 3, name: "병아리" },
    { id: 4, name: "병아리" },
    { id: 5, name: "병아리" },
  ];
  right = [];
  boat = [];
  boatPosition = "left";
  attempt.innerHTML = 0;

  // 1. 모든 동물 이미지를 왼쪽 땅으로 이동
  for (let i = 0; i < 3; i++) {
    const wolf = document.getElementById(`wolf-${i}`);
    wolf.style.transform = "scaleX(1)"; // 기본 방향
    wolfAreaL.appendChild(wolf);
  }

  for (let i = 3; i < 6; i++) {
    const chick = document.getElementById(`chick-${i}`);
    chick.style.transform = "scaleX(1)"; // 기본 방향
    chickAreaL.appendChild(chick);
  }

  // 2. 보트 위치 초기화
  Bboat.getAnimations().forEach((anim) => anim.cancel());
  Bboat.style.transition = "none";
  Bboat.style.transform = "translateX(0px)";
  Bboat.offsetHeight;
  Bboat.style.transition = "";

  boatPosition = "left";

  console.log("🔁 게임이 초기화되었습니다!");
  console.log("왼쪽:", left);
  console.log("보트:", boat);
  console.log("오른쪽:", right);
};

// 늑대 옮기기
wolfbtn.addEventListener("click", () => {
  if (boatPosition === "left" && boat.length < 2) {
    if (left.find((v) => v.id === 0)) {
      wolfMove(0);
    } else if (left.find((v) => v.id === 1)) {
      wolfMove(1);
    } else if (left.find((v) => v.id === 2)) {
      wolfMove(2);
    }
  }
  if (boatPosition === "right" && boat.length < 2) {
    if (right.find((v) => v.id === 0)) {
      wolfMove(0);
    } else if (right.find((v) => v.id === 1)) {
      wolfMove(1);
    } else if (right.find((v) => v.id === 2)) {
      wolfMove(2);
    }
  }
});

// 병아리 옮기기
chickbtn.addEventListener("click", () => {
  if (boatPosition === "left" && boat.length < 2) {
    if (left.find((v) => v.id === 3)) {
      chickMove(3);
    } else if (left.find((v) => v.id === 4)) {
      chickMove(4);
    } else if (left.find((v) => v.id === 5)) {
      chickMove(5);
    }
  }
  if (boatPosition === "right" && boat.length < 2) {
    if (right.find((v) => v.id === 3)) {
      chickMove(3);
    } else if (right.find((v) => v.id === 4)) {
      chickMove(4);
    } else if (right.find((v) => v.id === 5)) {
      chickMove(5);
    }
  }
});

// 보트 이동
boatMovebtn.addEventListener("click", () => {
  if (boat.length === 0) {
    console.log("보트에 아무도 없어요!");
    return;
  }
  attempt.innerHTML = +attempt.innerHTML + 1;
  const boatCopy = [...boat];
  if (boatPosition === "left") {
    console.log("보트가 오른쪽으로 이동했습니다.");
    Bboat.animate(
      [{ transform: "translateX(0px)" }, { transform: "translateX(122px)" }],
      { duration: 1500, fill: "forwards" }
    ).onfinish = () => {
      Bboat.style.transform = "translateX(122px)";

      boatCopy.forEach((animal) => {
        const img = document.getElementById(
          `${animal.name === "늑대" ? "wolf" : "chick"}-${animal.id}`
        );
        img.style.transform = "scaleX(-1)";
        if (animal.name === "늑대") {
          wolfAreaR.appendChild(img);
        } else {
          chickAreaR.appendChild(img);
        }
      });

      right = right.concat(boatCopy);
      boat = [];
      boatPosition = "right";

      checkGameOver();
      checkWin();
    };
  } else {
    console.log("보트가 왼쪽으로 이동했습니다.");
    Bboat.animate(
      [{ transform: "translateX(122px)" }, { transform: "translateX(0px)" }],
      { duration: 1500, fill: "forwards" }
    ).onfinish = () => {
      Bboat.style.transform = "translateX(0px)";

      boatCopy.forEach((animal) => {
        const img = document.getElementById(
          `${animal.name === "늑대" ? "wolf" : "chick"}-${animal.id}`
        );
        img.style.transform = "scaleX(1)";
        if (animal.name === "늑대") {
          wolfAreaL.appendChild(img);
        } else {
          chickAreaL.appendChild(img);
        }
      });

      left = left.concat(boatCopy);
      boat = [];
      boatPosition = "left";

      checkGameOver();
    };
  }

  console.log("왼쪽:", left);
  console.log("보트:", boat);
  console.log("오른쪽:", right);
  console.log("현재 보트 위치:", boatPosition);
});

// 초기화 버튼
resetbtn.addEventListener("click", () => {
  resetGame();
});

const noticeYesBtn = document.querySelector(".noticeYes");
const noticeNoBtn = document.querySelector(".noticeNo");
const hintBox = document.querySelector(".hintBox");
const hint = document.querySelector("#hint");

// localStorage 키
const hintViewedKey = "hintViewed";

// 힌트를 이미 봤는지 확인해서 notice 보일지 결정
const checkNoticeDisplay = () => {
  if (localStorage.getItem(hintViewedKey) !== "true") {
    notice.style.zIndex = "3";
  } else {
    hintBox.style.transform = "translateY(0%)";
  }
};

// returnBtn 클릭 시
hint.addEventListener("click", () => {
  checkNoticeDisplay();
});

// 넹 버튼 클릭: notice 숨기고 hintBox 등장 + localStorage에 기록
noticeYesBtn.addEventListener("click", () => {
  notice.style.zIndex = "-1";
  hintBox.style.transition = "transform 0.8s ease";
  hintBox.style.transform = "translateY(0%)";
  localStorage.setItem(hintViewedKey, "true");
});

// 아니요 버튼 클릭: notice만 숨기고 localStorage에는 저장 안함
noticeNoBtn.addEventListener("click", () => {
  notice.style.zIndex = "-1";
});

window.addEventListener("load", () => {
  localStorage.removeItem(hintViewedKey);
});

const hintbtn1 = document.querySelector("#hintbtn1");
const hintbtn2 = document.querySelector("#hintbtn2");
const hintbtn3 = document.querySelector("#hintbtn3");
const backspace = document.querySelector("#backspace");
const hint1 = document.querySelector("#hint1");
const hint2 = document.querySelector("#hint2");
const hint3 = document.querySelector("#hint3");

hintbtn1.addEventListener("click", () => {
  hint1.style.zIndex = "3";
  hint2.style.zIndex = "1";
  hint3.style.zIndex = "1";
});
hintbtn2.addEventListener("click", () => {
  hint2.style.zIndex = "3";
  hint1.style.zIndex = "1";
  hint3.style.zIndex = "1";
});
hintbtn3.addEventListener("click", () => {
  hint3.style.zIndex = "3";
  hint2.style.zIndex = "1";
  hint1.style.zIndex = "1";
});
backspace.addEventListener("click", () => {
  hintBox.style.transform = "translateY(100%)";
});

const intro = document.querySelector(".intro");
const startbtn = document.querySelector(".startbtn");

startbtn.addEventListener("click", () => {
  intro.style.display = "none";
});
