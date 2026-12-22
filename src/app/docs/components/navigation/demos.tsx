"use client";

import { Gift, Home, LayoutGrid, MoreVertical, Settings, Share, Wallet } from "lucide-react";
import { useState } from "react";
import { BottomNavigation } from "@/components/ui/bottom-navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Stepper } from "@/components/ui/stepper";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TopBar, TopBarBackButton, TopBarCloseButton, TopBarIconButton } from "@/components/ui/top-bar";
import { Board, Example, Grid, Part, Phone } from "../gallery";

export function TopBarDemo() {
  return (
    <Grid>
      <Phone label="뒤로가기 + 제목" bare>
        <TopBar title="이체 내역" left={<TopBarBackButton />} />
      </Phone>
      <Phone label="뒤로가기 + 제목 + 아이콘 1개" bare>
        <TopBar
          title="딸깍 통장"
          left={<TopBarBackButton />}
          right={
            <TopBarIconButton aria-label="설정">
              <Settings aria-hidden />
            </TopBarIconButton>
          }
        />
      </Phone>
      <Phone label="뒤로가기 + 제목 + 아이콘 2개" bare>
        <TopBar
          title="카드 상세"
          left={<TopBarBackButton />}
          right={
            <>
              <TopBarIconButton aria-label="공유">
                <Share aria-hidden />
              </TopBarIconButton>
              <TopBarIconButton aria-label="더보기">
                <MoreVertical aria-hidden />
              </TopBarIconButton>
            </>
          }
        />
      </Phone>
      <Phone label="닫기(위로 덮은 화면 · 완료 화면)" bare>
        <TopBar title="송금 완료" right={<TopBarCloseButton />} />
      </Phone>
      <Phone label='align="left" · 뒤로가기가 없는 첫 화면' bare>
        <TopBar
          title="홈"
          align="left"
          right={
            <TopBarIconButton aria-label="설정">
              <Settings aria-hidden />
            </TopBarIconButton>
          }
        />
      </Phone>
      <Phone label='tone="basement" · 배경이 회색인 화면' bare>
        <TopBar title="홈" align="left" tone="basement" />
      </Phone>
      <Phone label="제목 없음 · 뒤로가기만" bare>
        <TopBar left={<TopBarBackButton />} />
      </Phone>
    </Grid>
  );
}

export function TabsDemo() {
  return (
    <Board column>
      <Part title='아래 줄 · 고르면 줄이 미끄러져 이동' column>
        <Example label="size=md · layout=fill · 5개 이하" grow>
          <Tabs defaultValue="all" className="w-(--gallery-content-width)">
            <TabsList>
              <TabsTrigger value="all">전체</TabsTrigger>
              <TabsTrigger value="in">입금</TabsTrigger>
              <TabsTrigger value="out">출금</TabsTrigger>
            </TabsList>
            <TabsContent value="all" className="pt-16 text-body-md text-neutral-muted">
              전체 거래 내역
            </TabsContent>
            <TabsContent value="in" className="pt-16 text-body-md text-neutral-muted">
              입금 내역
            </TabsContent>
            <TabsContent value="out" className="pt-16 text-body-md text-neutral-muted">
              출금 내역
            </TabsContent>
          </Tabs>
        </Example>
        <Example label="size=sm · layout=hug · 6개 이상" grow>
          <Tabs defaultValue="0" size="sm" layout="hug" className="w-(--gallery-content-width)">
            <TabsList>
              {["전체", "예금", "적금", "대출", "카드", "투자", "보험"].map((t, i) => (
                <TabsTrigger key={t} value={String(i)}>
                  {t}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
        </Example>
      </Part>
    </Board>
  );
}

export function SegmentedControlDemo() {
  const two = [
    { value: "domestic", label: "국내" },
    { value: "overseas", label: "해외" },
  ];
  const three = [
    { value: "1m", label: "1개월" },
    { value: "3m", label: "3개월" },
    { value: "6m", label: "6개월" },
  ];
  const four = [...three, { value: "custom", label: "직접 입력" }];
  return (
    <Board column>
      <Part title="size=md · 높이 44 · 놓인 자리 폭을 똑같이 나눔" column>
        <Example label="2개" grow>
          <div className="w-(--gallery-content-width)">
            <SegmentedControl aria-label="송금 종류" options={two} />
          </div>
        </Example>
        <Example label="3개" grow>
          <div className="w-(--gallery-content-width)">
            <SegmentedControl aria-label="조회 기간" options={three} />
          </div>
        </Example>
        <Example label="4개(최대)" grow>
          <div className="w-(--gallery-content-width)">
            <SegmentedControl aria-label="조회 기간" options={four} />
          </div>
        </Example>
      </Part>
      <Part title="size=sm · 높이 32 · 글자만큼">
        <Example label="2개">
          <SegmentedControl size="sm" aria-label="송금 종류" options={two} />
        </Example>
        <Example label="3개">
          <SegmentedControl size="sm" aria-label="조회 기간" options={three} />
        </Example>
      </Part>
    </Board>
  );
}

const stepFields = [
  { title: "계좌를 만들려면\n이름을 알려 주세요", label: "이름", placeholder: "김딸깍" },
  { title: "본인 확인을 위해\n생년월일을 알려 주세요", label: "생년월일 6자리", placeholder: "950101" },
  { title: "마지막으로\n휴대폰 번호를 알려 주세요", label: "휴대폰 번호", placeholder: "010-1234-5678" },
  { title: "앱에서 쓸\n비밀번호를 정해 주세요", label: "비밀번호 6자리", placeholder: "••••••" },
];

export function StepperDemo() {
  const [step, setStep] = useState(1);
  const [values, setValues] = useState(["", "", "", ""]);
  const field = stepFields[step - 1];
  const value = values[step - 1];
  return (
    <Grid>
      <Phone label="실제 화면(375 × 812) · TopBar 바로 아래 · 입력하고 다음을 누르면 늘어남" screen>
        <TopBar title="계좌 개설" left={<TopBarBackButton onClick={() => setStep((v) => Math.max(1, v - 1))} />} />
        <Stepper value={step} total={4} />
        {/* 큰 제목 화면(임시 기준, DESIGN.md 반영 전): 제목은 의미 단위로 2줄, 위 40 · 아래 24. 본문 맨 위에 "1/4"(docs/PATTERNS.md 여러 단계 흐름) */}
        <div className="flex flex-1 flex-col gap-24 px-16 pt-nav-to-large-title">
          <div className="flex flex-col gap-8">
            <p className="text-label-md text-brand-contrast tabular-nums">
              {step}/4
            </p>
            <p className="text-title-lg whitespace-pre-line">{field.title}</p>
          </div>
          <Input
            key={step}
            label={field.label}
            placeholder={field.placeholder}
            value={value}
            onChange={(e) => setValues((v) => v.map((x, i) => (i === step - 1 ? e.target.value : x)))}
          />
        </div>
        <div className="px-16 pt-component-default pb-16">
          <Button
            className="w-full"
            disabled={step < 4 && !value}
            onClick={() => {
              if (step === 4) {
                setStep(1);
                setValues(["", "", "", ""]);
              } else setStep(step + 1);
            }}
          >
            {step === 4 ? "처음부터 보기" : "다음"}
          </Button>
        </div>
      </Phone>
    </Grid>
  );
}

const navItems = [
  { value: "home", label: "홈", icon: <Home aria-hidden /> },
  { value: "asset", label: "자산", icon: <Wallet aria-hidden /> },
  { value: "benefit", label: "혜택", icon: <Gift aria-hidden /> },
  { value: "all", label: "전체", icon: <LayoutGrid aria-hidden /> },
];

export function BottomNavigationDemo() {
  const [four, setFour] = useState("home");
  const [three, setThree] = useState("home");
  return (
    <Grid>
      <Phone label="실제 화면(375 × 812) · 항목 4개" screen>
        <HomeScreen tab={navItems.find((i) => i.value === four)?.label ?? ""} />
        <BottomNavigation items={navItems} value={four} onValueChange={setFour} />
      </Phone>
      <Phone label="실제 화면(375 × 812) · 항목 3개" screen>
        <HomeScreen tab={navItems.find((i) => i.value === three)?.label ?? ""} />
        <BottomNavigation items={navItems.filter((i) => i.value !== "asset")} value={three} onValueChange={setThree} />
      </Phone>
    </Grid>
  );
}

// 하단 탭 위 본문 자리(견본). 본문만 스크롤하고 하단 탭은 고정
function HomeScreen({ tab }: { tab: string }) {
  return (
    <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
      <TopBar title={tab} />
      <div className="flex flex-col gap-12 px-16 pt-8 pb-24">
        {["내 계좌", "이번 달 소비", "추천 혜택", "최근 거래"].map((t) => (
          <div key={t} className="flex h-[120px] flex-col justify-between rounded-lg bg-neutral-muted p-16">
            <p className="text-title-sm">{t}</p>
            <span className="h-8 w-1/2 rounded-full bg-neutral-weak" />
          </div>
        ))}
      </div>
    </div>
  );
}
