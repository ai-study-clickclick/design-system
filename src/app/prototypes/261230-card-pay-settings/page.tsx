"use client";

// 브리프: briefs/261230-card-pay-settings.md
// 화면 성격: 설정
// 상황: 돈, 권한
// 상태 장면: 정상 · 기다림(현재 값을 불러오는 중, 10초가 지나면 다시 시도) · 실패(저장 실패, 바꾸기 전 값으로 돌아감)

import { useCallback, useEffect, useRef, useState } from "react";
import { BodyTitle } from "@/components/ui/body-title";
import { Button } from "@/components/ui/button";
import { Divider } from "@/components/ui/divider";
import { ListItem } from "@/components/ui/list-item";
import { Result } from "@/components/ui/result";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { toast } from "@/components/ui/toast";
import { TopBar, TopBarBackButton } from "@/components/ui/top-bar";
import ScreenFrame from "../screen-frame";

const STATES = ["정상", "기다림", "실패"] as const;

const LIMITS = ["500,000원", "1,000,000원", "3,000,000원"].map((v) => ({ value: v, label: v }));
const ALERT_WAYS = ["앱 알림", "문자"].map((v) => ({ value: v, label: v }));

type Settings = { overseas: boolean; overseasCash: boolean; online: boolean; limit: string; alert: boolean; alertWay: string };

// 예시 값: 해외 여행을 다녀온 직후라 해외 결제가 켜져 있다
const SAVED: Settings = { overseas: true, overseasCash: true, online: true, limit: "1,000,000원", alert: true, alertWay: "앱 알림" };

// 저장 실패를 흉내 내는 시간(밀리초)
const SAVE_MS = 600;
// 불러오기: 안내 문장을 보이는 시간 · 기다리는 최대 시간(밀리초)
const LOAD_SLOW_MS = 4000;
const LOAD_LIMIT_MS = 10000;

export default function CardPaySettingsScreen() {
  return (
    <ScreenFrame states={STATES}>
      {(state) => (
        <>
          <TopBar title="카드 결제 설정" left={<TopBarBackButton />} />
          {state === "기다림" ? <LoadingSettings /> : <SettingsList key={state} failing={state === "실패"} />}
        </>
      )}
    </ScreenFrame>
  );
}

// 1초가 지나도 값이 오지 않아 자리를 미리 보여 주는 모습부터 그린다. 10초가 지나면 실패로 바꾼다(docs/UX.md "로딩")
function LoadingSettings() {
  const [timedOut, setTimedOut] = useState(false);
  // 4초가 지나면 무엇을 기다리는지 줄 아래에 알린다. 위 줄이 밀리지 않는다
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    if (timedOut) return;
    setSlow(false);
    const timers = [setTimeout(() => setSlow(true), LOAD_SLOW_MS), setTimeout(() => setTimedOut(true), LOAD_LIMIT_MS)];
    return () => timers.forEach(clearTimeout);
  }, [timedOut]);

  if (!timedOut) return <SettingsList loading slow={slow} />;
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-screen-margin pb-(--result-screen-lift-no-button)">
      <Result
        role="alert"
        tone="critical"
        title="설정을 불러오지 못했어요"
        description="인터넷 연결을 확인하고 다시 시도해 주세요"
        action={
          <Button size="md" onClick={() => setTimedOut(false)}>
            다시 시도
          </Button>
        }
      />
    </main>
  );
}

function SettingsList({ loading = false, slow = false, failing = false }: { loading?: boolean; slow?: boolean; failing?: boolean }) {
  const [settings, setSettings] = useState(SAVED);
  const saving = useRef<ReturnType<typeof setTimeout>>(undefined);

  // 바꾼 값을 먼저 보여 준다. 저장하지 못하면 바꾸기 전 값으로 돌리고 알린다
  const change = useCallback(
    (next: Partial<Settings>, failMessage: string) => {
      if (saving.current) return;
      setSettings((s) => ({ ...s, ...next }));
      if (!failing) return;
      const save = () => {
        saving.current = setTimeout(() => {
          saving.current = undefined;
          setSettings(SAVED);
          toast(failMessage, { action: { label: "다시 시도", onClick: () => change(next, failMessage) } });
        }, SAVE_MS);
      };
      save();
    },
    [failing],
  );

  // 해외 결제를 끄면 딸린 해외 현금 인출도 함께 꺼진다
  const changeOverseas = useCallback(
    (on: boolean) => change(on ? { overseas: true } : { overseas: false, overseasCash: false }, on ? "해외 결제를 켜지 못했어요" : "해외 결제를 끄지 못했어요"),
    [change],
  );

  // 실패 장면은 해외 결제를 끈 직후부터 보여 준다
  useEffect(() => {
    if (failing) changeOverseas(false);
    return () => {
      clearTimeout(saving.current);
      saving.current = undefined;
    };
  }, [failing, changeOverseas]);

  const { overseas, overseasCash, online, limit, alert, alertWay } = settings;
  return (
    <main className="flex flex-1 flex-col pt-nav-to-title pb-24" aria-busy={loading || undefined}>
      <section>
        <BodyTitle variant="section" title="결제" />
        <SwitchRow title="해외 결제" loading={loading} checked={overseas} onChange={changeOverseas} />
        <SwitchRow
          title="해외 현금 인출"
          description={overseas ? undefined : "해외 결제를 켜면 쓸 수 있어요"}
          loading={loading}
          disabled={!overseas}
          checked={overseasCash}
          onChange={(on) => change({ overseasCash: on }, on ? "해외 현금 인출을 켜지 못했어요" : "해외 현금 인출을 끄지 못했어요")}
        />
        <SwitchRow
          title="국내 온라인 결제"
          loading={loading}
          checked={online}
          onChange={(on) => change({ online: on }, on ? "국내 온라인 결제를 켜지 못했어요" : "국내 온라인 결제를 끄지 못했어요")}
        />
        <ListItem
          title="한 번에 결제할 수 있는 금액"
          suffix={loading ? <ValueSkeleton /> : <Select variant="plain" className="-mr-4" options={LIMITS} value={limit} onValueChange={(v) => change({ limit: v }, "금액을 바꾸지 못했어요")} />}
        />
      </section>
      <Divider className="mx-screen-margin my-16 w-auto" />
      <section>
        <BodyTitle variant="section" title="알림" />
        <SwitchRow
          title="결제 알림"
          loading={loading}
          checked={alert}
          onChange={(on) => change({ alert: on }, on ? "결제 알림을 켜지 못했어요" : "결제 알림을 끄지 못했어요")}
        />
        <ListItem
          title="알림 받을 방법"
          description={alert ? undefined : "결제 알림을 켜면 고를 수 있어요"}
          disabled={!alert}
          suffix={
            loading ? (
              <ValueSkeleton />
            ) : (
              <Select variant="plain" className="-mr-4" options={ALERT_WAYS} value={alertWay} disabled={!alert} onValueChange={(v) => change({ alertWay: v }, "알림 받을 방법을 바꾸지 못했어요")} />
            )
          }
        />
      </section>
      <p role="status" className="px-screen-margin pt-12 text-body-md text-neutral-muted">
        {slow && "저장한 설정을 불러오고 있어요"}
      </p>
    </main>
  );
}

// 줄 전체를 label로 감싸 줄 어디를 눌러도 스위치가 바뀐다
function SwitchRow({
  title,
  description,
  loading,
  disabled,
  checked,
  onChange,
}: {
  title: string;
  description?: string;
  loading: boolean;
  disabled?: boolean;
  checked: boolean;
  onChange: (on: boolean) => void;
}) {
  if (loading) return <ListItem title={title} suffix={<Skeleton radius="full" className="h-(--switch-md-height) w-(--switch-md-width)" />} />;
  return (
    <label className="block">
      <ListItem
        title={title}
        description={description}
        disabled={disabled}
        className={disabled ? undefined : "active:bg-transparent-pressed"}
        suffix={<Switch checked={checked} disabled={disabled} onCheckedChange={onChange} />}
      />
    </label>
  );
}

// 고른 값 자리. 줄 높이가 불러온 뒤와 같게 Select 높이만큼 자리를 잡는다
function ValueSkeleton() {
  return (
    <span className="flex h-(--select-plain-height) items-center">
      <Skeleton className="h-20 w-64" />
    </span>
  );
}
