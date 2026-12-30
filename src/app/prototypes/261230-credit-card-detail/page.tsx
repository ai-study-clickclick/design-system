"use client";

// 브리프: briefs/261230-credit-card-detail.md
// 화면 성격: 상세
// 상황: 돈, 유의사항, 약관
// 상태 장면: 정상 · 기다림 · 실패 · 이용 불가(발급 종료)

import { useEffect, useState, useSyncExternalStore } from "react";
import { CreditCard, Share2 } from "lucide-react";
import { Banner } from "@/components/ui/banner";
import { BodyTitle } from "@/components/ui/body-title";
import { BottomSheet } from "@/components/ui/bottom-sheet";
import { BulletInfo } from "@/components/ui/bullet-info";
import { Button } from "@/components/ui/button";
import { Card, CardRows, CardTitle } from "@/components/ui/card";
import { Divider } from "@/components/ui/divider";
import { ListItem } from "@/components/ui/list-item";
import { Result } from "@/components/ui/result";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "@/components/ui/toast";
import { TopBar, TopBarBackButton, TopBarIconButton } from "@/components/ui/top-bar";
import { BottomFixed, BottomFixedSpacer } from "../bottom-fixed";
import { ImageSlot } from "../image-slot";
import ScreenFrame from "../screen-frame";

const STATES = ["정상", "기다림", "실패", "이용 불가"] as const;

// 문서 두 개를 한 시트에서 제목으로 나눈다. 전문이라 "~합니다"로 쓴다(docs/WRITING.md "정확해야 하는 화면")
const DOCUMENTS = [
  {
    title: "상품설명서",
    items: [
      "대중교통 요금의 10%를 할인합니다. 할인 금액은 한 달에 15,000원을 넘지 않습니다.",
      "지난달 1일부터 말일까지 이 카드로 300,000원 이상 쓴 회원에게 할인을 적용합니다. 취소한 금액과 연회비는 쓴 금액에서 뺍니다.",
      "연회비는 12,000원이며, 카드를 발급한 뒤 첫 결제일에 청구합니다.",
    ],
  },
  {
    title: "신용카드 이용약관",
    items: [
      "제1조(목적) 이 약관은 카드사와 회원 사이에 신용카드 이용에 필요한 권리와 의무를 정합니다.",
      "제2조(회원) 회원은 이 약관에 동의하고 카드 발급을 신청하여 카드사가 승인한 만 19세 이상의 사람을 말합니다.",
      "제3조(카드의 관리) 회원은 카드를 다른 사람에게 빌려주거나 맡길 수 없습니다. 카드를 잃어버리면 바로 카드사에 알려야 합니다.",
      "제4조(해지) 회원은 언제든지 카드를 해지할 수 있습니다. 카드사는 남은 기간만큼의 연회비를 돌려줍니다.",
    ],
  },
];

export default function CreditCardDetailScreen() {
  return <ScreenFrame states={STATES}>{(state) => <Detail key={state} scene={state} />}</ScreenFrame>;
}

function Detail({ scene }: { scene: string }) {
  const online = useOnline();
  const [load, setLoad] = useState<"done" | "loading" | "failed">(scene === "기다림" ? "loading" : scene === "실패" ? "failed" : "done");
  const ended = scene === "이용 불가";

  return (
    <>
      <TopBar
        title="신용카드"
        left={<TopBarBackButton />}
        right={
          <TopBarIconButton aria-label="공유하기" onClick={() => toast("링크를 복사했어요")}>
            <Share2 aria-hidden />
          </TopBarIconButton>
        }
      />
      {!online ? (
        <Banner tone="critical" description="인터넷이 끊겼어요. 연결을 확인해 주세요." />
      ) : (
        ended && <Banner tone="informative" description="새로 발급하지 않는 카드예요. 다른 카드를 확인해 주세요." />
      )}
      {load === "loading" && <Loading onTimeout={() => setLoad("failed")} />}
      {load === "failed" && <Failed onLoaded={() => setLoad("done")} />}
      {load === "done" && <Content ended={ended} />}
    </>
  );
}

function Content({ ended }: { ended: boolean }) {
  const [sheetOpen, setSheetOpen] = useState(false);
  useToastAboveBottomFixed();

  return (
    <>
      <main className="flex flex-1 flex-col">
        <BodyTitle align="center" title="온길 교통카드" description="버스와 지하철을 자주 타면 좋은 카드예요" />
        <div className="flex flex-col gap-24 px-screen-margin">
          <ImageSlot label="온길 교통카드 앞면" icon={<CreditCard aria-hidden />} className="mx-auto aspect-8/5 w-3/5" />
          <Card>
            <CardRows>
              <ListItem variant="info" emphasis highlight title="대중교통 할인" suffix="10%" />
              <Divider />
              <ListItem variant="info" title="한 달 최대 할인" suffix="15,000원" />
              <ListItem variant="info" title="할인 조건" suffix="지난달 300,000원 이상 사용" />
              <ListItem variant="info" title="연회비" suffix="12,000원" />
              <ListItem variant="info" title="신청 대상" suffix="만 19세 이상" />
            </CardRows>
          </Card>
        </div>
        <Divider variant="thick" className="my-32" />
        <div className="px-screen-margin">
          <Card variant="weak">
            <CardTitle>유의사항</CardTitle>
            <BulletInfo items={[{ text: "카드를 많이 쓰면 신용점수가 내려갈 수 있어요" }]} />
          </Card>
        </div>
        <ListItem className="mt-12" title="상품설명서와 약관" withArrow aria-haspopup="dialog" onClick={() => setSheetOpen(true)} />
        <BottomFixedSpacer />
      </main>
      <BottomFixed>
        <Button>{ended ? "다른 카드 보기" : "신청하기"}</Button>
      </BottomFixed>

      <BottomSheet open={sheetOpen} onOpenChange={setSheetOpen} title="상품설명서와 약관">
        <div className="flex flex-col gap-32">
          {DOCUMENTS.map((doc) => (
            <section key={doc.title} className="flex flex-col gap-12">
              <h3 className="text-title-sm text-neutral">{doc.title}</h3>
              <div className="flex flex-col gap-32 text-article-md text-neutral-muted">
                {doc.items.map((item) => (
                  <p key={item}>{item}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </BottomSheet>
    </>
  );
}

// 기다림: 이름 · 그림 · 핵심 상자를 실제와 같은 자리에 미리 보여 준다. 4초가 넘으면 지금 하는 일을 알리고, 10초가 넘으면 실패로 바꾼다
function Loading({ onTimeout }: { onTimeout: () => void }) {
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    const notice = setTimeout(() => setSlow(true), 4000);
    const fail = setTimeout(onTimeout, 10000);
    return () => {
      clearTimeout(notice);
      clearTimeout(fail);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <main className="flex flex-1 flex-col" aria-busy>
        {/* 제목 위 여백 40 자리에 안내를 두어 글자가 나와도 아래가 밀리지 않는다 */}
        <p role="status" className="flex h-40 items-center justify-center text-label-md text-neutral-muted">
          {slow && "카드 정보를 불러오고 있어요"}
        </p>
        <div className="flex flex-col items-center gap-6 pb-32">
          <Skeleton className="h-32 w-2/5" />
          <Skeleton className="h-20 w-3/5" />
        </div>
        <div className="flex flex-col gap-24 px-screen-margin">
          <Skeleton radius="lg" className="mx-auto aspect-8/5 w-3/5" />
          <Card>
            <Skeleton className="h-24 w-full" />
            <Divider />
            <div className="flex flex-col gap-12">
              {[0, 1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-20 w-full" />
              ))}
            </div>
          </Card>
        </div>
        <BottomFixedSpacer />
      </main>
      <BottomFixed>
        <Button disabled>신청하기</Button>
      </BottomFixed>
    </>
  );
}

function Failed({ onLoaded }: { onLoaded: () => void }) {
  const [retrying, setRetrying] = useState(false);
  useEffect(() => {
    if (!retrying) return;
    const timer = setTimeout(onLoaded, 1600);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [retrying]);

  return (
    <main className="flex flex-1 flex-col justify-center px-screen-margin pb-(--result-screen-lift-no-button)">
      <Result
        tone="critical"
        title={
          <>
            카드 정보를
            <br />
            불러오지 못했어요
          </>
        }
        description="인터넷 연결을 확인하고 다시 시도해 주세요"
        action={
          <Button size="md" loading={retrying} onClick={() => setRetrying(true)}>
            다시 시도
          </Button>
        }
      />
    </main>
  );
}

// 일시 알림이 하단 고정 버튼을 가리지 않게, 이 화면에서만 알림 자리를 하단 고정 영역 위로 올린다
function useToastAboveBottomFixed() {
  useEffect(() => {
    const viewport = document.querySelector<HTMLElement>("[data-app-viewport]");
    viewport?.style.setProperty("--toast-bottom", "var(--bottom-fixed-height)");
    return () => void viewport?.style.removeProperty("--toast-bottom");
  }, []);
}

// 인터넷이 끊기면 Top bar 아래에 알리고, 연결되면 사라진다(docs/PATTERNS.md "상태별 구성")
function useOnline() {
  return useSyncExternalStore(
    (notify) => {
      window.addEventListener("online", notify);
      window.addEventListener("offline", notify);
      return () => {
        window.removeEventListener("online", notify);
        window.removeEventListener("offline", notify);
      };
    },
    () => navigator.onLine,
    () => true,
  );
}
