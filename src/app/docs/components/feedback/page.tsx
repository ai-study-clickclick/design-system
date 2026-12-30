import DocPage, { Section } from "../../../doc-page";
import * as D from "./demos";

export const metadata = { title: "Feedback · 딸깍 디자인 시스템" };

const sections = [
  { id: "modal", title: "Modal", description: "확인 요청 전용. 바깥을 눌러도 닫히지 않고 버튼은 2개까지다. 되돌릴 수 없는 행동은 critical 버튼.", Demo: D.ModalDemo },
  { id: "bottom-sheet", title: "BottomSheet", description: "아래에서 올라오는 시트. 아래에 버튼이 있으면 핸들, 없으면 닫기를 두고 함께 쓰지 않는다. 위험을 알리는 시트는 맨 위에 경고 아이콘을 둔다. 높이는 최소 240, 최대 화면 − 48이고 그 사이는 내용만큼, 넘치면 내용만 스크롤한다. 아래 여백은 버튼이 없으면 24, 있으면 버튼 아래 16(+ 안전 영역). 버튼 2개는 5:5(3:7은 쓰지 않음).", Demo: D.BottomSheetDemo },
  { id: "toast", title: "Toast", description: "일시 알림. 한 번에 하나, 4초 뒤 사라진다. 글자는 왼쪽, 버튼은 오른쪽 끝, 버튼은 1개까지.", Demo: D.ToastDemo },
  { id: "banner", title: "Banner", description: "화면 전체의 상태를 알리는 지속 안내. 화면 맨 위 전체 폭으로 둔다. 다시 하기 전에 알아야 할 안내는 좌우를 띄운 inset으로 둔다. 경고 · 오류는 닫을 수 없다.", Demo: D.BannerDemo },
  { id: "spinner", title: "Spinner", description: "기다림 표시. 1초가 넘을 때만 보이고, 한 번 보이면 0.4초는 유지한다.", Demo: D.SpinnerDemo },
  { id: "result", title: "Result", description: "결과 · 상태 화면의 가운데 묶음(완료 · 비어 있음 · 실패). 아이콘 원 → 제목 → 설명 → 버튼 순서다.", Demo: D.ResultDemo },
  { id: "progress-bar", title: "ProgressBar", description: "얼마나 찼는지 보여 주는 막대(목표 달성률 · 업로드). 여러 단계 흐름의 진행은 Stepper를 쓴다. 값 글자는 막대 바깥에 둔다.", Demo: D.ProgressBarDemo },
  { id: "tooltip", title: "Tooltip", description: "짧은 설명 말풍선. 휴대폰은 마우스 올리기가 없어 눌러서 연다. 한 문장 안팎으로 쓴다. 화면에 늘 보이는 말풍선은 TooltipBubble이다.", Demo: D.TooltipDemo },
  { id: "skeleton", title: "Skeleton", description: "긴 로딩(목록 · 카드)의 내용 자리. 테두리 없이 흰 면 안에 둔다.", Demo: D.SkeletonDemo },
];

export default function FeedbackPage() {
  return (
    <DocPage
      href="/docs/components/feedback"
      category="Components"
      wide
      title="Feedback"
      description="상태와 결과를 알려 주는 부품이다. 언제 무엇을 쓰는지는 docs/UX.md “피드백의 종류”를 따른다."
      toc={sections.map(({ id, title }) => ({ id, title }))}
    >
      {sections.map(({ id, title, description, Demo }) => (
        <Section key={id} id={id} title={title} description={description}>
          <Demo />
        </Section>
      ))}
    </DocPage>
  );
}
