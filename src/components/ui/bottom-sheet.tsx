"use client";

import { Drawer } from "vaul";
import { X } from "lucide-react";
import { cn } from "./cn";
import { usePortalContainer } from "./portal-container";

// BottomSheet: 아래에서 올라오는 시트. 선택 목록 · 옵션 목록에 쓴다(DESIGN.md "피드백 종류별 컴포넌트")
// 뼈대는 shadcn Drawer(vaul), 모양은 당근 · 토스 참고. 라운드 24 · 좌우 여백 20 · 그림자 s2
// 시트 안 목록은 -mx-(--bottom-sheet-padding)로 좌우 끝까지 펼치고, ListItem 좌우 여백도 20으로 맞춘다
// open · title · description · footer(하단 버튼) · showHandle · showCloseButton(3-2 비교표)
// 핸들과 닫기는 함께 쓰지 않는다. 아래에 버튼(footer)이 있으면 핸들, 없으면 닫기가 기본이다. showCloseButton을 켜면 핸들은 숨긴다. 핸들과 제목 사이는 20(빡빡해 보이지 않게)
// 높이: 최소 240, 최대 화면 − 48. 그 사이는 내용만큼. 넘치면 내용만 스크롤하고 제목 · 버튼은 고정
// 버튼 2개는 5:5로 나눈다. footerLayout="stack"은 채움 버튼 아래에 글자 버튼을 쌓는다(사이 12, 맨 아래가 글자 버튼이라 아래 여백 8)
// icon: 위험을 알리는 시트의 맨 위 경고 아이콘(원 64 · 아이콘 32). 시트 위 끝에서 40, 제목과 16이고 제목 · 설명은 가운데 정렬한다
// 아래 여백: 버튼이 없으면 내용 아래 24, 있으면 내용과 버튼 사이 32 · 버튼 아래 16(+ 안전 영역)
export type BottomSheetProps = {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** 시트를 여는 요소(버튼 등). 없으면 open으로만 연다 */
  trigger?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** 시트 아래 고정 버튼 자리 */
  footer?: React.ReactNode;
  /** row: 나란히 5:5(기본) · stack: 채움 버튼 아래 글자 버튼 */
  footerLayout?: "row" | "stack";
  /** 맨 위 경고 아이콘(위험을 알리는 시트에만) */
  icon?: React.ReactNode;
  showHandle?: boolean;
  showCloseButton?: boolean;
  className?: string;
  children?: React.ReactNode;
};

export function BottomSheet({
  open,
  onOpenChange,
  trigger,
  title,
  description,
  footer,
  footerLayout = "row",
  icon,
  showHandle = true,
  showCloseButton = !footer,
  className,
  children,
}: BottomSheetProps) {
  const container = usePortalContainer();
  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange}>
      {trigger && <Drawer.Trigger asChild>{trigger}</Drawer.Trigger>}
      <Drawer.Portal container={container}>
        <Drawer.Overlay className="fixed inset-0 z-50 bg-overlay" />
        <Drawer.Content
          data-slot="bottom-sheet"
          className={cn(
            "fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-(--bottom-sheet-max-height) min-h-(--bottom-sheet-min-height) w-full max-w-(--space-screen-max) flex-col rounded-t-2xl bg-layer-floating text-neutral shadow-s2 outline-none",
            className,
          )}
        >
          {showHandle && !showCloseButton && <div aria-hidden className="mx-auto mt-8 h-4 w-36 shrink-0 rounded-full bg-neutral-weak-pressed" />}
          <div className={cn("flex items-start gap-8 px-(--bottom-sheet-padding)", icon ? (showHandle && !showCloseButton ? "pt-28" : "pt-(--bottom-sheet-icon-top)") : "pt-20", icon && "relative")}>
            <div className={cn("min-w-0 flex-1", icon && "text-center")}>
              {icon && (
                <span
                  aria-hidden
                  className="mx-auto mb-(--bottom-sheet-icon-gap) flex size-(--bottom-sheet-icon-circle-size) items-center justify-center rounded-full bg-critical-tint text-critical [&_svg]:size-(--bottom-sheet-icon-size)"
                >
                  {icon}
                </span>
              )}
              <Drawer.Title className="text-title-md">{title}</Drawer.Title>
              {description ? (
                <Drawer.Description className="mt-6 text-body-md whitespace-pre-line text-neutral-muted">{description}</Drawer.Description>
              ) : (
                <Drawer.Description className="sr-only">{title}</Drawer.Description>
              )}
            </div>
            {showCloseButton && (
              <Drawer.Close aria-label="닫기" className={cn("flex size-touch-min-tight shrink-0 items-center justify-center rounded-full before:absolute before:-inset-4 before:content-[''] active:bg-transparent-pressed", icon ? "absolute top-14 right-14" : "relative -m-6")}>
                <X aria-hidden className="size-24" />
              </Drawer.Close>
            )}
          </div>
          <div className={cn("min-h-0 flex-1 overflow-y-auto px-(--bottom-sheet-padding) pt-16", footer ? "pb-32" : "pb-(--bottom-sheet-content-bottom)")}>{children}</div>
          {/* 화면에서 넣은 버튼에 어떤 폭이 있어도 5:5로 맞추려고 강제 적용(!)을 쓴다 */}
          {footer && (
            <div
              className={cn(
                "flex px-(--bottom-sheet-padding)",
                footerLayout === "stack" ? "flex-col items-center gap-12 pb-(--bottom-fixed-text-bottom)" : "gap-8 pb-(--bottom-sheet-footer-bottom) *:flex-1!",
              )}
            >
              {footer}
            </div>
          )}
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}

export const BottomSheetClose = Drawer.Close;
