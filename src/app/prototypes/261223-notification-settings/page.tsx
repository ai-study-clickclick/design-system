"use client";

// 브리프: briefs/261223-notification-settings.md · 화면 성격: 설정
// 상태 장면: 정상(저장된 현재 값) · 기다림(현재 값을 불러오는 중, 줄 모양 Skeleton) · 실패(저장 실패: 스위치를 바꾸면 원래 값으로 돌아가고 Toast)

import { Fragment, useState } from "react";
import { BodyTitle } from "@/components/ui/body-title";
import { Divider } from "@/components/ui/divider";
import { ListItem } from "@/components/ui/list-item";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { toast } from "@/components/ui/toast";
import { TopBar, TopBarBackButton } from "@/components/ui/top-bar";
import ScreenFrame from "../screen-frame";

const STATES = ["정상", "기다림", "실패"] as const;

type Item = { id: string; title: string; description: string; on: boolean };
type Group = { id: string; title: string; items: Item[] };

// 예시 값은 모두 지어낸 값이다
const GROUPS: Group[] = [
  {
    id: "transaction",
    title: "거래",
    items: [
      { id: "deposit", title: "입출금", description: "계좌에 돈이 들어오거나 나가면 알려 드려요", on: true },
      { id: "card", title: "카드 결제", description: "카드로 결제하거나 취소하면 알려 드려요", on: true },
    ],
  },
  {
    id: "asset",
    title: "자산",
    items: [
      { id: "maturity", title: "예적금 만기", description: "만기 7일 전에 알려 드려요", on: true },
      { id: "auto-transfer", title: "자동이체", description: "자동이체 전날과 이체한 뒤에 알려 드려요", on: false },
      { id: "due", title: "납부일", description: "카드값 · 대출 이자 내는 날 전에 알려 드려요", on: true },
    ],
  },
  {
    id: "benefit",
    title: "혜택",
    items: [
      { id: "benefit", title: "혜택", description: "받을 수 있는 금리 우대 · 캐시백을 알려 드려요", on: true },
      { id: "event", title: "이벤트", description: "새 이벤트와 추천 상품을 알려 드려요", on: true },
    ],
  },
];

const INITIAL = Object.fromEntries(GROUPS.flatMap((g) => g.items.map((i) => [i.id, i.on]))) as Record<string, boolean>;

// 정상 · 실패: 같은 목록. 실패 장면은 바꾼 값을 먼저 보여 준 뒤 저장이 안 돼 원래 값으로 돌아가고 알린다
function Settings({ failSave }: { failSave: boolean }) {
  const [values, setValues] = useState(INITIAL);

  function change(id: string, next: boolean) {
    setValues((v) => ({ ...v, [id]: next }));
    if (!failSave) return;
    setTimeout(() => {
      setValues((v) => ({ ...v, [id]: !next }));
      toast("알림 설정을 바꾸지 못했어요. 조금 뒤에 다시 시도해 주세요.");
    }, 600);
  }

  return (
    <main className="flex flex-1 flex-col pt-24">
      {GROUPS.map((group, gi) => (
        <Fragment key={group.id}>
          {gi > 0 && <Divider className="my-16" />}
          <section aria-labelledby={`group-${group.id}`} className="flex flex-col">
            <BodyTitle variant="section" title={group.title} id={`group-${group.id}`} />
            {group.items.map((item) => (
              <ListItem
                key={item.id}
                title={<label htmlFor={`switch-${item.id}`}>{item.title}</label>}
                description={item.description}
                suffix={<Switch id={`switch-${item.id}`} checked={values[item.id]} onCheckedChange={(next) => change(item.id, next)} />}
              />
            ))}
          </section>
        </Fragment>
      ))}
    </main>
  );
}

// 기다림: Top bar는 그대로 두고, 묶음 제목 · 줄 · 스위치 자리를 실제 모양대로 미리 보여 준다
function Loading() {
  return (
    <main className="flex flex-1 flex-col pt-24" aria-busy="true" aria-label="알림 설정을 불러오는 중">
      {GROUPS.map((group, gi) => (
        <Fragment key={group.id}>
          {gi > 0 && <Divider className="my-16" />}
          <div className="flex flex-col">
            <div className="px-screen-margin pb-12">
              <Skeleton className="h-24 w-1/4" />
            </div>
            {group.items.map((item) => (
              <div key={item.id} className="flex items-center gap-12 px-(--list-item-padding-x) py-12">
                <div className="flex flex-1 flex-col gap-6">
                  <Skeleton className="h-20 w-1/3" />
                  <Skeleton className="h-16 w-3/4" />
                </div>
                <Skeleton radius="full" className="h-(--switch-md-height) w-(--switch-md-width)" />
              </div>
            ))}
          </div>
        </Fragment>
      ))}
    </main>
  );
}

export default function NotificationSettingsScreen() {
  return (
    <ScreenFrame states={STATES}>
      {(state) => (
        <>
          <TopBar title="알림 설정" left={<TopBarBackButton />} />
          {state === "정상" && <Settings failSave={false} />}
          {state === "기다림" && <Loading />}
          {state === "실패" && <Settings failSave />}
        </>
      )}
    </ScreenFrame>
  );
}
