---
canonicalUrl: 'https://cleanclip.cc/ko/articles/mac-clipboard-guide-faq-tips-tricks'
discuss: false
metaTitle: "맥 클립보드 위치는 어디? 열기, 붙여넣기, 지우기"
description: "맥 클립보드를 여는 법, 서식 없이 붙여넣기, 스크린샷을 클립보드로 바로 복사하기, 아이폰과 함께 쓰기, 지우는 방법과 단축키를 정리했습니다."
updated: '2026-12-25'
images: ["/demo/shots/finder.ko.webp", "/demo/shots/match.ko.webp", "/demo/shots/universal.ko.webp", "/demo/shots/spotlight.ko.webp"]
---

# 맥 클립보드는 어디에 있나요?

*2026년 12월 25일 업데이트*

클립보드에는 따로 앱이 없습니다. 뒤에서 작동하면서 마지막으로 복사한 하나만 기억합니다. 내용을 보려면 Finder에서 **편집 → 클립보드 보기**를 고르세요. macOS 26 이상에서는 <kbd>⌘</kbd><kbd>스페이스</kbd>를 누른 뒤 <kbd>⌘</kbd><kbd>4</kbd>를 누르면 최근에 복사한 것이 목록으로 나옵니다.

<CcDemo name="finder" lang="ko" alt="Finder의 ‘클립보드 보기’ 창에 마지막으로 복사한 글이 보이는 화면" />

## 맥 클립보드 단축키

| 하고 싶은 일 | 누를 키 |
|---|---|
| 복사 | <kbd>⌘</kbd><kbd>C</kbd> |
| 잘라내기 | <kbd>⌘</kbd><kbd>X</kbd> |
| 붙여넣기 | <kbd>⌘</kbd><kbd>V</kbd> |
| 서식 없이 붙여넣기 | 대부분의 앱에서 <kbd>⌥</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd> |
| Finder에서 파일 옮기기 | <kbd>⌘</kbd><kbd>C</kbd> 다음 <kbd>⌥</kbd><kbd>⌘</kbd><kbd>V</kbd> |
| 화면 일부를 클립보드로 | <kbd>⌃</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>4</kbd> |
| 전체 화면을 클립보드로 | <kbd>⌃</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>3</kbd> |
| 클립보드 기록 열기(macOS 26 이상) | <kbd>⌘</kbd><kbd>스페이스</kbd> 다음 <kbd>⌘</kbd><kbd>4</kbd> |

## 스크린샷을 클립보드로 바로 복사하기

<kbd>⇧</kbd><kbd>⌘</kbd><kbd>4</kbd>로 찍으면 데스크탑에 파일로 저장됩니다. <kbd>⌃</kbd>를 함께 누르면 클립보드로 들어갑니다. <kbd>⌃</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>4</kbd>를 누르고 영역을 선택한 다음, 채팅이나 메일, 문서에 <kbd>⌘</kbd><kbd>V</kbd>로 붙여넣으세요.

## 서식 없이 붙여넣기

웹에서 복사한 글에는 글꼴과 색상이 따라옵니다. <kbd>⌥</kbd><kbd>⇧</kbd><kbd>⌘</kbd><kbd>V</kbd>를 누르면 글자만 들어가고, 붙여넣는 곳의 스타일을 따릅니다. 메뉴에서는 **편집 → 붙여넣고 스타일 일치**입니다. 다른 단축키를 쓰는 앱도 있으니, 안 되면 편집 메뉴를 확인하세요. Word와 Excel 등 [앱별 서식 없이 붙여넣기 단축키](/ko/articles/mac-paste-without-formatting.html)도 정리해 두었습니다.

<CcDemo name="match" lang="ko" alt="같은 글을 ⌘V와 ⌥⇧⌘V로 붙여넣은 차이와 편집 메뉴의 ‘붙여넣고 스타일 일치’" />

## 클립보드 지우기

- **지금 들어 있는 하나:** 다른 것을 복사하면 바뀝니다. 완전히 비우려면 터미널에서 `pbcopy < /dev/null`을 실행하세요.
- **기록(macOS 26 이상):** **시스템 설정 → Spotlight**의 **클립보드 결과**에서 지웁니다.
- **클립보드 앱의 기록:** 앱에서 하나씩 지우거나 보관 기간을 정해 두세요.

## 아이폰에서 복사하고 맥에서 붙여넣기

공통 클립보드라는 기능입니다. 두 기기에서 같은 Apple 계정으로 로그인하고 Wi-Fi, Bluetooth, Handoff를 켠 다음 가까이 두세요. 한쪽에서 복사하고 바로 다른 쪽에서 붙여넣으면 됩니다. 가장 최근 하나만 넘어가고, 조금 지나면 사라집니다. 안 될 때는 [클립보드 공유가 안 될 때](/ko/articles/universal-clipboard-not-working.html)를 보세요.

<CcDemo name="universal" lang="ko" alt="공통 클립보드: 아이폰에서 복사한 주소를 맥에서 ⌘V로 붙여넣기" />

## 더 예전에 복사한 것 보기

macOS 26 이상에는 최대 7일의 기록이 있습니다. 자세한 순서는 [맥북에서 클립보드 히스토리 보는 법](/ko/articles/how-to-view-clipboard-history-on-mac.html)에 있습니다. 이전 버전의 맥이거나 더 오래 보관하고 싶다면 클립보드 앱을 쓰세요. [CleanClip](/ko/)은 커서 옆에 열리고 숫자만 누르면 붙여넣습니다. [주요 앱 비교](/ko/articles/best-clipboard-managers-mac-2024.html)도 있습니다.

<CcDemo name="spotlight" lang="ko" alt="macOS 26 Spotlight의 클립보드 기록: ⌘ Space 다음에 ⌘ 4" />

## 자주 묻는 질문

### 재시동하면 클립보드가 사라지나요?

네, 들어 있던 하나는 사라집니다. 클립보드 앱의 기록은 디스크에 저장되므로 재시동한 뒤에도 남아 있습니다.

### 복사 붙여넣기가 갑자기 안 돼요

먼저 다른 앱에서도 안 되는지 확인하세요. 그다음 활성 상태 보기에서 `pboard`를 검색해 선택하고 종료하세요. macOS가 알아서 다시 실행합니다. 그래도 안 되면 맥을 재시동하세요.

### 맥 클립보드에는 몇 개까지 저장되나요?

하나입니다. 복사할 때마다 바뀝니다. Spotlight 기록과 클립보드 앱은 그와 별도로 목록을 보관합니다.

---

**한꺼번에 복사하고, 필요할 때 바로 붙여넣으세요.** [CleanClip 다운로드](/ko/download.html)

**이어서 읽기**

- [맥북에서 클립보드 히스토리 보는 법](/ko/articles/how-to-view-clipboard-history-on-mac.html)
- [맥에서 서식 없이 붙여넣는 법](/ko/articles/mac-paste-without-formatting.html)
- [아이폰과 맥 클립보드 공유가 안 될 때](/ko/articles/universal-clipboard-not-working.html)
