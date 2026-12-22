import { cn } from "./cn";

// BodyTitle: 본문 안 제목. Top bar 제목과 따로, 본문이 무엇을 하는 화면 · 영역인지 알린다(임시, DESIGN.md 추가 전)
// variant page: 화면 맨 위 큰 제목(title-lg 24). Top bar와 위 40 · 아래 내용과 32를 띄운다
//   무언가를 진행하기 전 화면(해지 · 송금 · 가입)은 "<대상>을/를" + 줄바꿈 + "<행동>할게요" 2줄 문장형을 기본으로 한다
//   묻는 말("~할까요?")은 실행 직전 확인 요청이 하므로 큰 제목은 하려는 일을 말한다
// variant section: 영역 제목(title-sm 18). 위 영역과는 놓는 쪽이 띄우고, 아래 내용과 12를 띄운다
// description: 제목 아래 한두 줄 설명(body-md, fg.neutral-muted)
// align center: 상품 그림이 있는 상세 화면의 위쪽 요약에만 쓴다. 그 밖은 왼쪽(기본)
// action: 제목 줄 오른쪽 끝 작은 행동(TextButton sm, "계좌 바꾸기" 등). 주로 section에 쓴다
export type BodyTitleProps = Omit<React.ComponentProps<"div">, "title"> & {
  variant?: "page" | "section";
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  /** 제목 줄 오른쪽 끝 작은 행동(TextButton sm) */
  action?: React.ReactNode;
  /** 제목 태그. 기본 page h2 · section h3 */
  as?: "h1" | "h2" | "h3";
};

export function BodyTitle({ variant = "page", align = "left", title, description, action, as, className, ...props }: BodyTitleProps) {
  const Heading = as ?? (variant === "page" ? "h2" : "h3");
  return (
    <div
      data-slot="body-title"
      data-variant={variant}
      className={cn("flex flex-col gap-6 px-screen-margin", variant === "page" ? "pt-40 pb-32" : "pb-12", align === "center" && "text-center", className)}
      {...props}
    >
      <div className={cn("flex items-center gap-12", align === "center" ? "justify-center" : "justify-between")}>
        <Heading className={cn("min-w-0 whitespace-pre-line break-keep text-neutral", variant === "page" ? "text-title-lg" : "text-title-sm")}>{title}</Heading>
        {action && <div className="shrink-0">{action}</div>}
      </div>
      {description && <p className="text-body-md text-neutral-muted">{description}</p>}
    </div>
  );
}
