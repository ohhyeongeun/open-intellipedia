# Open Intellipedia — 공개정보 커뮤니티 위키
[한국어](README.md) | [English](README.en.md) | [简体中文](README.zh.md)

NSA/미 정보공동체의 Intellipedia 협업 모델에서 영감을 받아, **공개·OSINT 정보만** 전 세계 단위로 취합하는 커뮤니티 위키입니다. 기밀·비공개·개인정보는 게시 금지입니다.

## 기능
문서 열람/작성/편집, 분류, 검색, 출처 인용, 신뢰도 등급, 버전 기록, 토론, 검토·관리 대기열, JSON 내보내기/가져오기, KO/EN/ZH UI, XSS 이스케이프·URL 검증·CSP.

## 실행
정적 사이트입니다. `python3 -m http.server` 후 접속하거나 GitHub Pages에서 엽니다. 데이터는 localStorage에 저장되는 local-first 프로토타입이며, 다중 사용자 서버·계정·실시간 동기화는 후속 과제입니다.

## 테스트
`node --test`
