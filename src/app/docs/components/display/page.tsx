import DocPage, { Section } from "../../../doc-page";
import * as D from "./demos";

export const metadata = { title: "Display · 딸깍 디자인 시스템" };

const sections = [
  { id: "body-title", title: "BodyTitle", description: "본문 안 제목. page는 화면 맨 위 큰 제목으로 Top bar와 40, 아래 내용과 32를 띄운다. 진행하기 전 화면은 \"<대상>을\" + \"<행동>할게요\" 2줄 문장형이 기본이다(묻는 말은 확인 요청이 한다). section은 영역 제목이다.", Demo: D.BodyTitleDemo },
  { id: "card", title: "Card", description: "사진이 주인 항목이나 묶음을 담는 면. 테두리로 나누고, 그림자는 화면을 대표하는 큰 카드 하나에만 쓴다. 모서리는 주인공 카드 16, 보조 안내 12. 카드 안 정보 줄은 CardRows로 묶는다. 작은 행동은 size=sm, 카드 전체 행동은 꽉 찬 버튼으로 둔다.", Demo: D.CardDemo },
  { id: "list-item", title: "ListItem", description: "글이 주인 항목의 한 줄. 이동하거나 시트가 열리는 줄은 오른쪽 화살표를 둔다. 항목 이름 - 값 줄은 info.", Demo: D.ListItemDemo },
  { id: "badge", title: "Badge", description: "상태 · 분류를 짧게 보여 준다. 크기는 md 24 · sm 20. 눌러지지 않는다. 한 대상에 1~2개까지.", Demo: D.BadgeDemo },
  { id: "notification-badge", title: "NotificationBadge", description: "새 소식이 있다는 빨간 점 · 숫자. 아이콘 오른쪽 위에 겹친다. 상태 · 분류는 Badge를 쓴다.", Demo: D.NotificationBadgeDemo },
  { id: "divider", title: "Divider", description: "내용 사이를 나누는 줄. 목록 · 묶음 사이는 line(좌우 여백 안쪽), 화면 안 큰 구역 사이는 thick(좌우 끝까지).", Demo: D.DividerDemo },
  { id: "accordion", title: "Accordion", description: "눌러서 펼치고 접는 묶음. 자주 묻는 질문 · 약관 · 유의 사항처럼 긴 글을 정리한다.", Demo: D.AccordionDemo },
  { id: "bullet-info", title: "BulletInfo", description: "유의사항 · 조건 안내처럼 짧은 문장을 점 목록으로 보여 준다. 강조는 검정이 기본이고, 빨강은 매우 위험한 일에만 쓴다.", Demo: D.BulletInfoDemo },
  { id: "carousel", title: "Carousel", description: "옆으로 넘기는 이미지 슬라이드(배너 · 상품 사진). 손가락으로 밀거나 마우스로 끌어 넘긴다. 자동으로 넘기지 않는다.", Demo: D.CarouselDemo },
  { id: "avatar", title: "Avatar", description: "사람 · 가게를 나타내는 동그란 사진. 기본 48, 목록 줄 앞은 sm 40.", Demo: D.AvatarDemo },
];

export default function DisplayPage() {
  return (
    <DocPage
      href="/docs/components/display"
      category="Components"
      wide
      title="Display"
      description="내용을 담아 보여 주는 부품이다."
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
