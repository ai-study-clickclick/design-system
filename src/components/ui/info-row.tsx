import { cn } from "./cn";

// InfoList · InfoRow: 라벨 - 값 한 줄 묶음(거래 상세 · 결제 확인의 받는 분 · 금액 · 수수료). MVP 19개 밖 임시 추가
// 토스 TDS Table Row를 참고했다. 표(<table>)가 아니라 정의 목록(<dl>)이라 이름을 InfoRow로 둔다(3-2 비교표에서 정하기 전 임시)
// 라벨 body-md fg.neutral-subtle 왼쪽 · 값 body-md fg.neutral 오른쪽 정렬, 줄 사이 12
// emphasis: 합계처럼 강조할 줄(라벨 label-base · 값 title-sm). 값이 길면 줄바꿈하고 오른쪽 정렬을 지킨다
export function InfoList({ className, ...props }: React.ComponentProps<"dl">) {
  return <dl data-slot="info-list" className={cn("flex flex-col gap-(--info-list-gap)", className)} {...props} />;
}

export type InfoRowProps = Omit<React.ComponentProps<"div">, "children"> & {
  label: React.ReactNode;
  value: React.ReactNode;
  emphasis?: boolean;
};

export function InfoRow({ label, value, emphasis, className, ...props }: InfoRowProps) {
  return (
    <div data-slot="info-row" className={cn("flex items-start justify-between gap-(--info-row-gap)", className)} {...props}>
      <dt className={cn("shrink-0", emphasis ? "text-label-base text-neutral" : "text-body-md text-neutral-subtle")}>{label}</dt>
      <dd className={cn("min-w-0 text-right break-keep", emphasis ? "text-title-sm text-neutral" : "text-body-md text-neutral")}>{value}</dd>
    </div>
  );
}
