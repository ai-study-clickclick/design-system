"use client";

import { ArrowLeftRight, Bell, ChevronRight, CreditCard, House, PiggyBank, Wallet } from "lucide-react";
import { useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Avatar } from "@/components/ui/avatar";
import { BodyTitle } from "@/components/ui/body-title";
import { BulletInfo, BulletStrong } from "@/components/ui/bullet-info";
import { Carousel } from "@/components/ui/carousel";
import { Divider } from "@/components/ui/divider";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardHeading, CardImageSlot, CardRows, CardTitle } from "@/components/ui/card";
import { IconButton } from "@/components/ui/icon-button";
import { ListItem } from "@/components/ui/list-item";
import { NotificationBadge } from "@/components/ui/notification-badge";
import { Board, Example, Grid, Part, Phone, fakeLogos } from "../gallery";

// 견본 이미지 대신 쓰는 회색 면(실제 이미지 자리). 라운드는 CardImageSlot이 정한다
function ImagePlaceholder({ label }: { label: string }) {
  return (
    <CardImageSlot className="flex aspect-video items-center justify-center bg-neutral-weak text-label-sm text-neutral-subtle">
      {label}
    </CardImageSlot>
  );
}


export function CardDemo() {
  return (
    <Grid>
      <Phone label='variant="weak" · 유의사항(보조 안내, 라운드 12)'>
        <Card variant="weak">
          <CardTitle>유의사항</CardTitle>
          <BulletInfo
            items={[
              { text: "중간에 해지하면 약속한 금리보다 낮은 금리가 적용돼요" },
              { text: "우대 금리는 만기까지 유지해야 받을 수 있어요" },
            ]}
          />
        </Card>
      </Phone>
      <Phone label='variant="weak" level="main" · 완료 화면의 꼭 볼 값(라운드 16) + CardRows'>
        <div className="flex flex-col gap-12">
          <Card variant="weak" level="main">
            <CardRows>
              <ListItem variant="info" title="계좌번호" suffix="123-456-789012" />
              <ListItem variant="info" title="만기일" suffix="2029년 12월 23일" />
              <ListItem variant="info" title="금리" suffix="연 5%" highlight />
              <Divider />
              <ListItem variant="info" title="예상 금액" suffix="20,467,500원" emphasis />
            </CardRows>
          </Card>
          <BulletInfo items={[{ text: "매달 500,000원씩 넣었을 때 금액이에요" }]} />
        </div>
      </Phone>
      <Phone label="elevated · 화면을 대표하는 큰 카드 하나">
        <Card elevated>
          <CardHeading>
            <CardTitle>내 자산</CardTitle>
            <CardDescription>12월 30일 기준</CardDescription>
          </CardHeading>
          <CardContent className="text-title-lg">4,760,000원</CardContent>
        </Card>
      </Phone>
      <Phone label="기본 · 제목 + 부제">
        <Card>
          <CardHeading>
            <CardTitle className="text-label-base">이번 달 소비</CardTitle>
            <CardDescription>11월 1일 ~ 11월 20일</CardDescription>
          </CardHeading>
          <CardContent className="text-title-lg">1,240,000원</CardContent>
        </Card>
      </Phone>
      <Phone label="태그 + 오른쪽 이동">
        <Card>
          <CardHeader>
            <CardHeading>
              <CardTitle>딸깍 적금</CardTitle>
              <CardDescription>연 3.5% · 12개월</CardDescription>
            </CardHeading>
            <Badge tone="brand">
              추천
            </Badge>
          </CardHeader>
        </Card>
      </Phone>
      <Phone label="아이콘 + 행동(작은 버튼)">
        <Card>
          <CardHeader>
            <span className="flex size-40 shrink-0 items-center justify-center rounded-md bg-neutral-weak">
              <Wallet aria-hidden className="size-24" />
            </span>
            <CardHeading>
              <CardTitle>국민은행 통장</CardTitle>
              <CardDescription>1234-56-789012</CardDescription>
            </CardHeading>
            <CardAction>
              <Button size="sm" variant="secondary">
                송금
              </Button>
            </CardAction>
          </CardHeader>
        </Card>
      </Phone>
      <Phone label="이미지 + 꽉 찬 버튼">
        <Card>
          <ImagePlaceholder label="이벤트 이미지" />
          <CardHeading>
            <CardTitle>첫 송금하면 1,000원</CardTitle>
            <CardDescription>11월 30일까지 한 번만 받을 수 있어요</CardDescription>
          </CardHeading>
          <CardFooter>
            <Button size="md" className="w-full">
              혜택 받기
            </Button>
          </CardFooter>
        </Card>
      </Phone>
      <Phone label="버튼 없음 · 누르면 이동">
        <Card>
          <CardHeader>
            <CardHeading>
              <CardTitle>신용점수 조회</CardTitle>
              <CardDescription>조회해도 점수가 떨어지지 않아요</CardDescription>
            </CardHeading>
            <ChevronRight aria-hidden className="size-(--chevron-size) shrink-0 text-neutral-subtle" />
          </CardHeader>
        </Card>
      </Phone>
    </Grid>
  );
}

function SelectableRows() {
  const [value, setValue] = useState("국민은행 1234");
  return (
    <div className="w-(--gallery-content-width) rounded-md border border-neutral-weak">
      {["국민은행 1234", "신한은행 5678"].map((a) => (
        <ListItem key={a} title={a} selected={value === a} onClick={() => setValue(a)} />
      ))}
    </div>
  );
}

export function ListItemDemo() {
  return (
    <Board column>
      <Part title="한 줄 구성" column>
        <Example label="title만" grow>
          <div className="w-(--gallery-content-width) rounded-md border border-neutral-weak">
            <ListItem title="계좌 관리" />
          </div>
        </Example>
        <Example label="title + selected(고르는 목록 · 꺼짐 · 켜짐)" grow>
          <SelectableRows />
        </Example>
        <Example label="title + description + withArrow(이동)" grow>
          <div className="w-(--gallery-content-width) rounded-md border border-neutral-weak">
            <ListItem title="이체 한도" description="1회 500만 원 · 1일 1,000만 원" withArrow onClick={() => {}} />
          </div>
        </Example>
        <Example label="prefix 아이콘 + suffix 값" grow>
          <div className="w-(--gallery-content-width) rounded-md border border-neutral-weak">
            <ListItem title="포인트" prefix={<PiggyBank aria-hidden className="size-24" />} suffix={<span className="text-label-base">12,300P</span>} />
          </div>
        </Example>
        <Example label="prefix Avatar + suffix Badge" grow>
          <div className="w-(--gallery-content-width) rounded-md border border-neutral-weak">
            <ListItem title="김딸깍" description="오늘 오후 2:30" prefix={<Avatar size="sm" src={fakeLogos.person} name="김딸깍" />} suffix={<Badge tone="positive">완료</Badge>} />
          </div>
        </Example>
        <Example label="disabled" grow>
          <div className="w-(--gallery-content-width) rounded-md border border-neutral-weak">
            <ListItem title="해외 송금" description="점검 중이에요. 오후 6시부터 쓸 수 있어요" withArrow disabled />
          </div>
        </Example>
      </Part>
      <Part title="실제 화면">
        <Phone label="거래 내역" bare>
          <div className="py-8">
            <p className="px-16 pt-8 pb-4 text-label-md text-neutral-subtle">11월 20일</p>
            <ListItem size="md" title="스타벅스" description="오전 8:42 · 체크카드" prefix={<Avatar size="sm" src={fakeLogos.coffee} name="스타벅스" />} suffix={<span className="text-label-base">-5,600원</span>} onClick={() => {}} />
            <ListItem size="md" title="김딸깍" description="오전 11:05 · 이체" prefix={<Avatar size="sm" src={fakeLogos.person} name="김딸깍" />} suffix={<span className="text-label-base text-informative">+30,000원</span>} onClick={() => {}} />
            <ListItem size="md" title="딸깍 적금" description="오후 1:00 · 자동이체" prefix={<Avatar size="sm" src={fakeLogos.saving} name="딸깍 적금" />} suffix={<span className="text-label-base">-200,000원</span>} onClick={() => {}} />
          </div>
        </Phone>
        <Phone label='variant="info" · 거래 상세(보기만 하는 줄)' bare>
          <div className="py-8">
            <ListItem variant="info" title="받는 분" suffix="김딸깍" />
            <ListItem variant="info" title="받는 계좌" suffix="국민은행 123-456-789012" />
            <ListItem variant="info" title="보낸 날짜" suffix="12월 1일 오후 2:14" />
          </div>
        </Phone>
        <Phone label='variant="info" · 누르는 줄(withArrow) · 합계(emphasis)' bare>
          <div className="py-8">
            <ListItem variant="info" title="보내는 계좌" suffix="생활비 통장" withArrow onClick={() => {}} />
            <ListItem variant="info" title="내 통장 표기" suffix="김딸깍" withArrow onClick={() => {}} />
            <Divider className="mx-16 my-16 w-auto" />
            <ListItem variant="info" title="결제 금액" suffix="30,000원" emphasis />
          </div>
        </Phone>
        <Phone label="메뉴 목록" bare>
          <div className="py-8">
            <ListItem title="계좌" prefix={<Wallet aria-hidden className="size-24" />} withArrow onClick={() => {}} />
            <ListItem title="카드" prefix={<CreditCard aria-hidden className="size-24" />} suffix={<Badge tone="brand">새 혜택</Badge>} withArrow onClick={() => {}} />
            <ListItem title="송금 · 이체" prefix={<ArrowLeftRight aria-hidden className="size-24" />} withArrow onClick={() => {}} />
            <ListItem title="알림" prefix={<Bell aria-hidden className="size-24" />} withArrow onClick={() => {}} />
          </div>
        </Phone>
      </Part>
    </Board>
  );
}

const tones = ["neutral", "brand", "informative", "positive", "warning", "critical"] as const;
const toneLabels = { neutral: "보통", brand: "추천", informative: "안내", positive: "완료", warning: "확인 필요", critical: "실패" };

export function BadgeDemo() {
  return (
    <Board title="글자 12 · 굵기 600" column>
      <Example label="size=md · 24(기본)">
        <Badge tone="brand">추천</Badge>
        <Badge tone="positive">완료</Badge>
      </Example>
      <Example label="size=sm · 20(좁은 자리)">
        <Badge size="sm" tone="brand">추천</Badge>
        <Badge size="sm" tone="positive">완료</Badge>
        <Badge size="sm" variant="solid" tone="critical">실패</Badge>
        <Badge size="sm" variant="outline">보통</Badge>
      </Example>
      {(["weak", "solid", "outline"] as const).map((variant) => (
        <Example key={variant} label={`variant=${variant}`}>
          {tones.map((tone) => (
            <Badge key={tone} variant={variant} tone={tone}>
              {toneLabels[tone]}
            </Badge>
          ))}
        </Example>
      ))}
    </Board>
  );
}

export function AvatarDemo() {
  return (
    <Board>
      <Example label="사진 없음 · 이름 첫 글자 + 이름으로 정한 색 5종">
        <Avatar name="김딸깍" />
        <Avatar name="나무은행" />
        <Avatar name="모아은행" />
        <Avatar name="새싹은행" />
        <Avatar name="하늘은행" />
      </Example>
      <Example label="이름도 없음 · 기본 아이콘">
        <Avatar />
      </Example>
      <Example label="size=sm · 40(목록 줄 앞)">
        <Avatar size="sm" name="김딸깍" />
      </Example>
    </Board>
  );
}

export function BulletInfoDemo() {
  return (
    <Grid>
      <Phone label="기본 · 하위 내용(children)">
        <BulletInfo
          items={[
            { text: "매달 500,000원씩 넣었을 때 금액이에요" },
            { text: "정부 기여금은 넣은 돈에 맞춰 매달 쌓여요", children: ["한 달에 500,000원까지 넣은 돈만 계산해요", "소득이 바뀌면 다음 해부터 기여금 비율이 달라질 수 있어요"] },
            { text: "한두 달 넣지 못해도 계좌는 그대로 유지돼요" },
          ]}
        />
      </Phone>
      <Phone label="줄 전체 강조(tone)">
        <BulletInfo
          items={[
            { text: "한 사람이 계좌를 하나만 만들 수 있어요", tone: "neutral" },
            { text: "만기 전에 해지하면 정부 기여금을 받을 수 없어요", tone: "critical" },
          ]}
        />
      </Phone>
      <Phone label="문장 일부 강조(BulletStrong) · 회색 카드 안">
        <Card variant="weak">
          <h3 className="text-label-base">유의사항</h3>
          <BulletInfo
            items={[
              { text: <>자동이체는 <BulletStrong>매달 25일 오전 9시</BulletStrong>에 빠져나가요</> },
              { text: <>만기까지 넣으면 <BulletStrong>최대 연 5%</BulletStrong>를 받을 수 있어요</> },
              { text: <><BulletStrong tone="critical">6달 이상</BulletStrong> 돈을 넣지 않으면 해지될 수 있어요</> },
            ]}
          />
        </Card>
      </Phone>
    </Grid>
  );
}

export function DividerDemo() {
  const menus = ["계좌 관리", "카드 관리", "자동이체", "이체 한도", "알림 설정"];
  return (
    <Grid>
      <Phone label='variant="line" · 목록 줄 사이(좌우 여백 16 안쪽)' bare>
        {menus.map((m, i) => (
          <div key={m}>
            {i > 0 && <Divider className="mx-16 w-auto" />}
            <ListItem title={m} withArrow onClick={() => {}} />
          </div>
        ))}
      </Phone>
      <Phone label='variant="thick" · 화면 안 큰 구역 사이' bare>
        <div className="p-16">
          <p className="text-title-sm">내 자산</p>
          <p className="mt-4 text-title-lg">4,760,000원</p>
        </div>
        <Divider variant="thick" />
        <div className="py-8">
          <p className="px-16 pt-8 pb-4 text-title-sm">최근 거래</p>
          <ListItem size="md" title="스타벅스" description="오늘 오전 8:42" suffix={<span className="text-label-base">-5,600원</span>} />
          <ListItem size="md" title="김딸깍" description="어제 오전 11:05" suffix={<span className="text-label-base text-informative">+30,000원</span>} />
        </div>
      </Phone>
      <Phone label='orientation="vertical" · 글자 사이 세로 줄'>
        <div className="flex items-center gap-8 text-caption text-neutral-subtle">
          <span>국민은행</span>
          <Divider orientation="vertical" />
          <span>1234-56-789012</span>
          <Divider orientation="vertical" />
          <span>입출금</span>
        </div>
      </Phone>
      <Phone label='variant="dot" · 글자 사이 점(bullet)'>
        <div className="flex items-center gap-6 text-caption text-neutral-subtle">
          <span>오늘 오전 8:42</span>
          <Divider variant="dot" />
          <span>체크카드</span>
          <Divider variant="dot" />
          <span>카페</span>
        </div>
      </Phone>
    </Grid>
  );
}

const faqs = [
  ["수수료가 있나요?", "한 달에 30번까지 무료예요. 그 뒤로는 한 번에 500원이에요."],
  ["이체 한도는 어떻게 바꾸나요?", "전체 > 보안 > 이체 한도에서 바꿀 수 있어요. 한도를 올리려면 본인 인증이 필요해요."],
  ["해지하면 이자는 어떻게 되나요?", "만기 전에 해지하면 약속한 금리보다 낮은 중도해지 금리로 계산해요."],
];

export function AccordionDemo() {
  return (
    <Grid>
      <Phone label='type="single" · 하나만 펼침(자주 묻는 질문)'>
        <Accordion type="single" collapsible defaultValue="0">
          {faqs.map(([q, a], i) => (
            <AccordionItem key={q} value={String(i)}>
              <AccordionTrigger>{q}</AccordionTrigger>
              <AccordionContent>{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Phone>
      <Phone label='type="multiple" · 여러 개 펼침(유의 사항)'>
        <Accordion type="multiple">
          {faqs.map(([q, a], i) => (
            <AccordionItem key={q} value={String(i)}>
              <AccordionTrigger>{q}</AccordionTrigger>
              <AccordionContent>{a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Phone>
    </Grid>
  );
}

const slides = [
  { title: "첫 송금하면 1,000원", tone: "bg-brand-weak text-brand-contrast" },
  { title: "적금 금리 연 3.5%", tone: "bg-informative-weak text-informative-contrast" },
  { title: "친구 초대하고 커피 받기", tone: "bg-positive-weak text-positive-contrast" },
];

export function CarouselDemo() {
  return (
    <Grid>
      <Phone label='indicator="dots" · 배너(아래 점)'>
        <Carousel label="이벤트 배너">
          {slides.map((s) => (
            <div key={s.title} className={`flex aspect-video items-end p-20 text-title-md ${s.tone}`}>
              {s.title}
            </div>
          ))}
        </Carousel>
      </Phone>
      <Phone label='indicator="count" · 상품 사진(오른쪽 아래 1 / 3)'>
        <Carousel label="상품 사진" indicator="count">
          {["사진 1", "사진 2", "사진 3"].map((t) => (
            <div key={t} className="flex aspect-square items-center justify-center bg-neutral-weak text-label-md text-neutral-subtle">
              {t}
            </div>
          ))}
        </Carousel>
      </Phone>
    </Grid>
  );
}

export function NotificationBadgeDemo() {
  return (
    <Board column>
      <Part title="점 · 숫자">
        <Example label="점(count 없음)">
          <NotificationBadge label="새 소식" />
        </Example>
        <Example label="count=3">
          <NotificationBadge count={3} label="새 알림 3개" />
        </Example>
        <Example label="count=120 · 99+">
          <NotificationBadge count={120} label="새 알림 120개" />
        </Example>
      </Part>
      <Part title="아이콘 위에 겹치기(children)">
        <Example label="알림 아이콘 · 숫자(IconButton 안 아이콘에)">
          <IconButton aria-label="알림, 새 알림 3개">
            <NotificationBadge count={3}>
              <Bell aria-hidden />
            </NotificationBadge>
          </IconButton>
        </Example>
        <Example label="탭 아이콘 · 점">
          <NotificationBadge label="새 소식">
            <House aria-hidden className="size-24 text-neutral" />
          </NotificationBadge>
        </Example>
        <Example label="알림 아이콘 · 점">
          <IconButton aria-label="알림, 새 소식 있음">
            <NotificationBadge>
              <Bell aria-hidden />
            </NotificationBadge>
          </IconButton>
        </Example>
        <Example label="count=0 · 숨김">
          <IconButton aria-label="알림">
            <NotificationBadge count={0}>
              <Bell aria-hidden />
            </NotificationBadge>
          </IconButton>
        </Example>
      </Part>
    </Board>
  );
}

export function BodyTitleDemo() {
  return (
    <Board>
      <Phone label='variant="page" · 진행하기 전 2줄 문장형' bare>
        <BodyTitle variant="page" title={"딸깍 월급 모으기 적금을\n해지할게요"} />
      </Phone>
      <Phone label='variant="page" · 설명과 함께' bare>
        <BodyTitle variant="page" title={"받는 분에게\n얼마를 보낼까요?"} description="하루에 1,000만 원까지 보낼 수 있어요" />
      </Phone>
      <Phone label='variant="section" · 영역 제목' bare>
        <BodyTitle variant="section" title="받을 계좌" className="pt-24" />
      </Phone>
    </Board>
  );
}
