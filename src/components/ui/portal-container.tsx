"use client";

import { createContext, useContext } from "react";

// 화면 위에 뜨는 것(Modal · BottomSheet)을 붙일 자리. 없으면 문서(body)에 붙는다
// 프로토타입 틀(ScreenFrame)이 앱 화면 영역을 넘겨, 확인 요청 · 시트가 브라우저 창이 아니라 기기 화면 안에 뜨게 한다
const PortalContainerContext = createContext<HTMLElement | null>(null);

export const PortalContainerProvider = PortalContainerContext.Provider;

export const usePortalContainer = () => useContext(PortalContainerContext) ?? undefined;
