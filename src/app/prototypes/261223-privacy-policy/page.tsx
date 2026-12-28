"use client";

// 브리프: briefs/261223-privacy-policy.md · 화면 성격: 고정 내용
// 상태 장면: 정상(처리방침 전체 글)

import { BodyTitle } from "@/components/ui/body-title";
import { TopBar, TopBarBackButton } from "@/components/ui/top-bar";
import ScreenFrame from "../screen-frame";

type Section = { id: string; title: string; body: string; items?: string[] };

// 회사 이름 · 담당자 · 연락처는 모두 지어낸 값이다
const EFFECTIVE_DATE = "2025년 7월 1일";
const INTRO = "딸깍뱅크는 이용자의 개인정보를 소중히 다룹니다. 이 처리방침은 어떤 정보를 수집하고 어떻게 쓰는지 알립니다.";

const SECTIONS: Section[] = [
  {
    id: "collect",
    title: "수집하는 정보",
    body: "서비스에 필요한 정보만 수집합니다",
    items: [
      "가입할 때: 이름, 생년월일, 휴대폰 번호, 이메일",
      "계좌를 만들 때: 신분증 정보, 주소, 직업",
      "앱을 쓰는 동안: 거래 내역, 접속 기록, 기기 정보",
    ],
  },
  {
    id: "purpose",
    title: "쓰는 목적",
    body: "수집한 정보는 아래 목적에만 씁니다. 목적이 바뀌면 먼저 동의를 받습니다.",
    items: [
      "본인인지 확인하고 계좌를 관리합니다",
      "송금, 결제 같은 금융 거래를 처리합니다",
      "이상한 거래를 찾아 사고를 막습니다",
      "문의에 답하고 중요한 소식을 알립니다",
    ],
  },
  {
    id: "retention",
    title: "보관 기간",
    body: "탈퇴하면 개인정보를 바로 지웁니다. 법에 따라 보관해야 하는 정보는 정해진 기간이 지난 뒤 지웁니다.",
    items: ["금융 거래 기록: 5년", "문의와 분쟁 처리 기록: 3년", "접속 기록: 3개월"],
  },
  {
    id: "share",
    title: "제공과 위탁",
    body: "이용자가 동의했거나 법에 정해진 경우에만 다른 곳에 정보를 제공합니다. 아래 업무는 다른 회사에 맡기며, 맡긴 회사가 정보를 안전하게 다루는지 살핍니다.",
    items: ["본인 확인: 딸깍인증", "고객 상담: 딸깍상담센터", "알림 보내기: 딸깍메시지"],
  },
  {
    id: "rights",
    title: "이용자의 권리",
    body: "이용자는 언제든지 아래 내용을 요청할 수 있습니다. 앱 설정이나 고객센터에서 요청하면 10일 안에 결과를 알립니다.",
    items: ["내 개인정보 보기", "틀린 정보 고치기", "개인정보 지우기", "개인정보 이용 멈추기", "동의 취소하기"],
  },
  {
    id: "security",
    title: "안전하게 지키는 방법",
    body: "개인정보를 잃어버리거나 밖으로 새지 않도록 아래와 같이 관리합니다",
    items: [
      "비밀번호와 계좌번호를 암호로 바꾸어 저장합니다",
      "꼭 필요한 직원만 개인정보를 볼 수 있습니다",
      "개인정보를 본 기록을 남기고 정기적으로 점검합니다",
    ],
  },
  {
    id: "contact",
    title: "문의할 곳",
    body: "개인정보에 대해 궁금한 점이나 불편한 점은 아래로 문의할 수 있습니다",
    items: ["개인정보 보호책임자: 김딸깍", "전화: 02-000-0000", "이메일: privacy@example.com"],
  },
  {
    id: "change",
    title: "내용이 바뀔 때",
    body: "처리방침이 바뀌면 시행 7일 전부터 앱 공지로 알립니다. 이용자의 권리에 큰 영향을 주는 내용은 30일 전부터 알립니다.",
  },
];

export default function PrivacyPolicyScreen() {
  return (
    <ScreenFrame>
      <TopBar title="개인정보 처리방침" left={<TopBarBackButton />} />
      <main className="flex flex-1 flex-col gap-32 pt-20 pb-32">
        <div className="flex flex-col gap-8 px-screen-margin">
          <p className="text-body-md text-neutral-muted">시행일 {EFFECTIVE_DATE}</p>
          <p className="break-keep text-body-lg text-neutral">{INTRO}</p>
        </div>

        {SECTIONS.map((section) => (
          <section key={section.id} aria-labelledby={`section-${section.id}`}>
            <BodyTitle variant="section" as="h2" title={section.title} id={`section-${section.id}`} />
            <div className="flex flex-col gap-8 px-screen-margin text-body-lg text-neutral">
              <p className="break-keep">{section.body}</p>
              {section.items && (
                <ul className="flex flex-col gap-8">
                  {section.items.map((item) => (
                    // 점 4 · 점 ~ 글자 8. 점은 글자 첫 줄 높이 가운데에 둔다
                    <li key={item} className="flex gap-8">
                      <span aria-hidden className="flex h-(--typography-body-lg-line-height) shrink-0 items-center">
                        <span className="size-4 rounded-full bg-current" />
                      </span>
                      <span className="min-w-0 break-keep wrap-anywhere">{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}
      </main>
    </ScreenFrame>
  );
}
