import { cn } from "./cn";

// InfoList · InfoRow: 이미 만든 화면(적금 해지)에만 남긴 옛 컴포넌트. 새 화면에는 ListItem variant="info"를 쓴다
export function InfoList({ className, ...props }: React.ComponentProps<"dl">) {
  return <dl data-slot="info-list" className={cn("flex flex-col gap-12", className)} {...props} />;
}

export type InfoRowProps = Omit<React.ComponentProps<"div">, "children"> & {
  label: React.ReactNode;
  value: React.ReactNode;
  emphasis?: boolean;
};

export function InfoRow({ label, value, emphasis, className, ...props }: InfoRowProps) {
  return (
    <div data-slot="info-row" className={cn("flex items-start justify-between gap-16", className)} {...props}>
      <dt className={cn("shrink-0", emphasis ? "text-label-base text-neutral" : "text-body-md text-neutral-muted")}>{label}</dt>
      <dd className={cn("min-w-0 text-right break-keep", emphasis ? "text-title-sm text-neutral" : "text-body-md text-neutral")}>{value}</dd>
    </div>
  );
}
