// 사이트 메뉴. 위 메뉴(라이브러리 · 프로토타입)를 고르면 왼쪽 메뉴(LNB)가 그 영역의 목록으로 바뀐다
// 라이브러리 목록 순서대로 이전 · 다음 문서 링크도 만든다
export type NavItem = { href: string; title: string; ready?: boolean };
export type NavGroup = { title: string; items: NavItem[] };
export type Section = { key: "docs" | "prototypes"; href: string; title: string };

export const sections: Section[] = [
  { key: "docs", href: "/docs", title: "Library" },
  { key: "prototypes", href: "/prototypes", title: "Prototypes" },
];

export const libraryGroups: NavGroup[] = [
  {
    title: "Library",
    items: [{ href: "/docs", title: "Overview", ready: true }],
  },
  {
    title: "Tokens",
    items: [
      { href: "/docs/tokens/color", title: "Color", ready: true },
      { href: "/docs/tokens/typography", title: "Typography", ready: true },
      { href: "/docs/tokens/spacing", title: "Spacing", ready: true },
      { href: "/docs/tokens/radius", title: "Radius", ready: true },
      { href: "/docs/tokens/shadow", title: "Shadow", ready: true },
    ],
  },
  {
    title: "Icons",
    items: [{ href: "/docs/icons", title: "Icons", ready: true }],
  },
  {
    title: "Components",
    items: [
      { href: "/docs/components", title: "Overview", ready: true },
      { href: "/docs/components/actions", title: "Actions", ready: true },
      { href: "/docs/components/inputs", title: "Inputs", ready: true },
      { href: "/docs/components/display", title: "Display", ready: true },
      { href: "/docs/components/navigation", title: "Navigation", ready: true },
      { href: "/docs/components/feedback", title: "Feedback", ready: true },
    ],
  },
];

// 1차 · 2차를 나란히 비교하는 시안. 왼쪽 메뉴 · 전체 목록 · 비교 페이지가 이 이름과 순서를 같이 쓴다
// 폴더 이름(주소)은 그대로 두고 보이는 이름만 정한다
export const comparePage = { name: "261224-compare", title: "4개 나란히 보기" };
export const compareScreens = [
  { name: "261223-transfer-1-recipient", title: "송금 첫 화면 · 1차" },
  { name: "261223-remit-1-account", title: "송금 첫 화면 · 2차" },
  { name: "261223-account-open-done", title: "계좌 개설 완료 · 1차" },
  { name: "261223-youth-savings-done", title: "계좌 개설 완료 · 2차" },
];

/** 비교하는 시안 묶음을 위에, 나머지 화면을 아래에 둔다 */
export function screenGroups(screens: string[]): NavGroup[] {
  const toItem = ({ name, title }: { name: string; title: string }) => ({ href: `/prototypes/${name}`, title, ready: true });
  const compare = [comparePage, ...compareScreens].filter((s) => screens.includes(s.name));
  const rest = screens.filter((name) => !compare.some((s) => s.name === name));
  return [
    { title: "Compare", items: compare.map(toItem) },
    { title: "Screens", items: rest.map((name) => toItem({ name, title: name })) },
  ].filter((g) => g.items.length > 0);
}

export function prototypeGroups(screens: string[]): NavGroup[] {
  return [{ title: "Prototypes", items: [{ href: "/prototypes", title: "All screens", ready: true }] }, ...screenGroups(screens)];
}

export const sectionOf = (pathname: string): Section["key"] =>
  pathname.startsWith("/prototypes") ? "prototypes" : "docs";

const readyLibraryItems = libraryGroups.flatMap((g) => g.items).filter((i) => i.ready);

export function neighbors(href: string) {
  const index = readyLibraryItems.findIndex((i) => i.href === href);
  if (index === -1) return {};
  return { prev: readyLibraryItems[index - 1], next: readyLibraryItems[index + 1] };
}
