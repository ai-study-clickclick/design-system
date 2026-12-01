import DocPage, { Section } from "../../../doc-page";
import * as D from "./demos";

export const metadata = { title: "Display · 딸깍 디자인 시스템" };

const sections = [
  { id: "card", title: "Card", description: "사진이 주인 항목이나 묶음을 담는 면. 그림자 없이 테두리로 나눈다. 작은 행동은 size=sm, 카드 전체 행동은 꽉 찬 버튼으로 둔다.", Demo: D.CardDemo },
  { id: "list-item", title: "ListItem", description: "글이 주인 항목의 한 줄. 이동하는 줄은 오른쪽 화살표를 둔다.", Demo: D.ListItemDemo },
  { id: "badge", title: "Badge", description: "상태 · 분류를 짧게 보여 준다. 눌러지지 않는다. 한 대상에 1~2개까지.", Demo: D.BadgeDemo },
  { id: "info-row", title: "InfoRow", temp: true, description: "라벨 - 값 한 줄 묶음(거래 상세 · 결제 확인). 라벨은 왼쪽 회색, 값은 오른쪽 정렬. 합계는 emphasis. MVP 밖 임시 추가다.", Demo: D.InfoRowDemo },
  { id: "notification-badge", title: "NotificationBadge", temp: true, description: "새 소식이 있다는 빨간 점 · 숫자. 아이콘 오른쪽 위에 겹친다. 상태 · 분류는 Badge를 쓴다. MVP 밖 임시 추가다.", Demo: D.NotificationBadgeDemo },
  { id: "divider", title: "Divider", temp: true, description: "내용 사이를 나누는 줄. 목록 · 묶음 사이는 line, 화면 안 큰 구역 사이는 thick. MVP 밖 임시 추가다.", Demo: D.DividerDemo },
  { id: "accordion", title: "Accordion", temp: true, description: "눌러서 펼치고 접는 묶음. 자주 묻는 질문 · 약관 · 유의 사항처럼 긴 글을 정리한다. MVP 밖 임시 추가다.", Demo: D.AccordionDemo },
  { id: "carousel", title: "Carousel", temp: true, description: "옆으로 넘기는 이미지 슬라이드(배너 · 상품 사진). 손가락으로 밀거나 마우스로 끌어 넘긴다. 자동으로 넘기지 않는다. MVP 밖 임시 추가다.", Demo: D.CarouselDemo },
  { id: "avatar", title: "Avatar", description: "사람 · 가게를 나타내는 동그란 사진. 기본 48, 목록 줄 앞은 sm 40(임시).", Demo: D.AvatarDemo },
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
      {sections.map(({ id, title, description, temp, Demo }) => (
        <Section key={id} id={id} title={title} description={description} temp={temp}>
          <Demo />
        </Section>
      ))}
    </DocPage>
  );
}
