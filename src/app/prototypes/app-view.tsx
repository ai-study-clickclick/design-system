"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

// 전체보기: 휴대폰에서 사이트 메뉴 · 위 막대를 숨기고 앱 화면만 꽉 차게 본다(ScreenFrame이 쓴다)
// 주소 끝의 ?app=1이 켜짐 표시라서 링크로 바로 열 수 있고, 휴대폰의 뒤로가기로도 나간다
// 주소창까지 숨기는 전체 화면은 지원하는 브라우저(안드로이드 Chrome 등)에서만 된다. iPhone은 "홈 화면에 추가"로 열면 주소창이 없다(prototypes/layout.tsx)
// 켜져 있는 동안 html에 data-app-view를 붙이고, 사이트 틀이 그것을 보고 숨는다(site-shell.tsx · compare-frame.tsx)
const PARAM = "app";
const CHANGE = "app-view-change";

// 이 페이지에서 버튼으로 켰는지. 그러면 나갈 때 뒤로가기로 되돌려 방문 기록이 쌓이지 않게 한다
let pushed = false;

const isOn = () => new URLSearchParams(window.location.search).get(PARAM) === "1";

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(CHANGE, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(CHANGE, onChange);
  };
}

export function enterAppView() {
  const url = new URL(window.location.href);
  url.searchParams.set(PARAM, "1");
  window.history.pushState(null, "", url);
  pushed = true;
  window.scrollTo(0, 0);
  window.dispatchEvent(new Event(CHANGE));
  document.documentElement.requestFullscreen?.().catch(() => {});
}

export function exitAppView() {
  if (!isOn()) return;
  if (pushed) {
    pushed = false;
    window.history.back();
    return;
  }
  const url = new URL(window.location.href);
  url.searchParams.delete(PARAM);
  window.history.replaceState(null, "", url);
  window.dispatchEvent(new Event(CHANGE));
}

export function useAppView() {
  const on = useSyncExternalStore(subscribe, isOn, () => false);

  useEffect(() => {
    if (!on) return;
    const root = document.documentElement;
    root.setAttribute("data-app-view", "");
    // 브라우저 전체 화면을 먼저 끝내면(안드로이드 뒤로가기 등) 전체보기도 함께 끝낸다
    const onFullscreen = () => !document.fullscreenElement && exitAppView();
    document.addEventListener("fullscreenchange", onFullscreen);
    return () => {
      root.removeAttribute("data-app-view");
      document.removeEventListener("fullscreenchange", onFullscreen);
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    };
  }, [on]);

  return on;
}

// 나가기 손잡이(임시): 접히는 버튼이 디자인 시스템에 없어 사이트에서만 쓴다. 화면 오른쪽 여백(16) 안에 얇게 붙어 앱 내용을 가리지 않는다
// 처음 3초와 손잡이를 눌렀을 때는 "나가기" 버튼으로 펼쳐지고, 가만히 두면 다시 접힌다. 접힌 채로 스쳐도 바로 나가지 않는다
export function AppViewExit() {
  const [open, setOpen] = useState(true);

  // 목록의 미리보기 그림(iframe) 안에서는 보이지 않는다
  const embedded = window.self !== window.top;

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => setOpen(false), 3000);
    return () => clearTimeout(timer);
  }, [open]);

  if (embedded) return null;
  // pointer-events-auto: 시트가 떠서 뒤를 못 누르게 막아도 나갈 수 있게 한다
  const place = "pointer-events-auto fixed top-1/2 z-[70] -translate-y-1/2";
  return open ? (
    <Button size="sm" variant="neutral" onClick={exitAppView} aria-label="전체보기 나가기" className={`${place} right-8`}>
      <LogOut size={16} aria-hidden />
      나가기
    </Button>
  ) : (
    <button type="button" aria-label="나가기 버튼 펼치기" onClick={() => setOpen(true)} className={`${place} right-0 flex h-64 w-24 items-center justify-end pr-4`}>
      <span aria-hidden className="h-48 w-4 rounded-full bg-neutral-solid opacity-50" />
    </button>
  );
}
