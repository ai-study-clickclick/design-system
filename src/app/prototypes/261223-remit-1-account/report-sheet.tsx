import { TriangleAlert } from "lucide-react";
import { BottomSheet } from "@/components/ui/bottom-sheet";
import { BulletStrong } from "@/components/ui/bullet-info";
import { Card } from "@/components/ui/card";
import { cn } from "@/components/ui/cn";
import { Button } from "@/components/ui/button";
import { ListItem } from "@/components/ui/list-item";
import { TextButton } from "@/components/ui/text-button";
import { TriangleAlertFill } from "./triangle-alert-fill";

// ReportSheet(이 화면 안에서만): 사기 신고가 있는 계좌일 때만, "다음"을 누르면 넘어가기 전에 묻는다
// 안전한 쪽(송금을 멈추는 쪽)이 주요 버튼이고, 그래도 보내는 쪽은 아래 글자 버튼이다. 바깥을 누르거나 내려서 닫아도 송금은 진행되지 않는다
export function ReportSheet({
  open,
  onOpenChange,
  recipient,
  account,
  v3 = false,
  v5 = false,
  v6 = false,
  v7 = false,
  v9 = false,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  recipient: string;
  account: string;
  /** v0.3부터: 손잡이 없음 · 시트 위 끝 ~ 아이콘 40 · 버튼 이름을 "취소하기" 형태로 */
  v3?: boolean;
  /** v0.5부터: 경고 아이콘 채움 · 아이콘 배경 64(아이콘 크기 32는 그대로) */
  v5?: boolean;
  /** v0.6부터: 맨 아래가 글자 버튼이라 시트 아래 여백 16 → 8(DESIGN.md "하단 고정 영역"). 공용 시트의 16에서 8만큼 당긴다 */
  v6?: boolean;
  /** v0.7부터: 계좌 개설 완료와 같은 규칙. 카드 안 정보 줄 사이 12 · 여백 16, 빨강 강조는 블릿 인포와 같은 색 */
  v7?: boolean;
  /** v0.9부터: 버튼이 있는 시트라 핸들을 둔다. 핸들 자리 12를 빼고 시트 위 끝 ~ 아이콘은 그대로 40 */
  v9?: boolean;
}) {
  return (
    <BottomSheet
      open={open}
      onOpenChange={onOpenChange}
      showHandle={!v3 || v9}
      className="text-center"
      title={
        <span className={cn("flex flex-col items-center gap-16", v3 && (v9 ? "pt-8" : "pt-20"))}>
          <span className={cn("flex items-center justify-center rounded-full bg-critical-tint text-critical", v5 ? "size-64" : "size-56")}>
            {v5 ? <TriangleAlertFill aria-hidden className="size-32" /> : <TriangleAlert aria-hidden className="size-32" />}
          </span>
          {recipient}님이 맞나요?
        </span>
      }
      description={
        <>
          사기 신고가 있는 계좌예요.
          <br />
          보내면 돌려받기 어려울 수 있어요.
        </>
      }
      footer={
        // 다음 단계(금액 입력)와 송금을 그만둔 뒤 화면은 범위 밖이라 두 버튼 모두 시트만 닫는다
        <div className={cn("flex flex-col items-center gap-12", v6 && "-mb-8")}>
          <Button className="w-full" onClick={() => onOpenChange(false)}>
            {v3 ? "송금 취소하기" : "보내지 않기"}
          </Button>
          <TextButton className="min-h-touch-min-tight" onClick={() => onOpenChange(false)}>
            {v3 ? "계속 보내기" : "그래도 보내기"}
          </TextButton>
        </div>
      }
    >
      {v7 ? (
        <Card variant="weak" className="gap-12 rounded-lg">
          <ListItem variant="info" className="min-h-0 px-0 py-0" title="받는 계좌" suffix={account} />
          <ListItem
            variant="info"
            className="min-h-0 px-0 py-0"
            title="사기 신고"
            suffix={
              <BulletStrong tone="critical">
                <span className="font-bold">최근 3개월 동안 3번</span>
              </BulletStrong>
            }
          />
        </Card>
      ) : (
        <div className="rounded-lg bg-neutral-weak py-8">
          <ListItem variant="info" title="받는 계좌" suffix={account} />
          <ListItem variant="info" title="사기 신고" suffix={<span className="text-label-md text-critical-contrast">최근 3개월 동안 3번</span>} />
        </div>
      )}
    </BottomSheet>
  );
}
