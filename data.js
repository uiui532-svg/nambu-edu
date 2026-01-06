const scenario = {
  title: "강사 퇴사 후 대체강사 투입",

  situation:
    "학원 소속 강사가 갑작스럽게 퇴사하였다. 학원장은 수업 공백을 막기 위해 대체강사를 바로 투입하여 수업을 진행 중이다.",

  // ✅ 상황 이미지 (없으면 null)
  situationImage: "images/teacher-change.jpeg",

  questions: [
    {
      q: "이 상황에서 가장 먼저 확인해야 할 사항은?",
      options: [
        "대체강사의 강사 자격 요건",
        "학부모 민원 발생 여부",
        "기존 강사의 퇴사 사유"
      ],
      explanation:
        "대체강사 투입 시에는 강사 자격 요건 충족 여부가 가장 우선적으로 확인됩니다.",
      image: null
    },
    {
      q: "지도·점검 시 가장 문제가 될 수 있는 상황은?",
      options: [
        "강사 변경 신고를 지연한 경우",
        "강사 교체 자체",
        "시간표 일부 변경"
      ],
      explanation:
        "강사 교체 자체보다 변경 신고를 제때 하지 않은 경우가 행정상 문제로 지적됩니다.",
      image: null
    },
    {
      q: "점검 시 가장 도움이 되는 자료는?",
      options: [
        "대체강사 투입 경위 기록",
        "구두 설명",
        "기존 강의 계획서"
      ],
      explanation:
        "실제 점검에서는 시점과 사유가 기록된 문서가 가장 설득력 있는 자료입니다.",
      image: null
    }
  ],

  satisfaction: ["매우 도움됨", "보통", "도움 안 됨"],

  videoUrl: "https://youtube.com/shorts/d1vmjhicU5o"
};
