---
canonicalUrl: 'https://cleanclip.cc/ko/articles/copy-and-paste-multiple-items-on-mac'
discuss: false
metaTitle: "맥에서 여러 개 복사하고 순서대로 붙여넣는 법"
description: "맥 클립보드에는 한 번에 하나만 들어갑니다. 여러 개를 복사해 차례로 붙여넣는 방법을 기본 기능과 붙여넣기 큐로 나누어 설명합니다."
updated: '2026-12-25'
images: ["/demo/shots/select.ko.webp", "/demo/shots/queue.ko.webp", "/demo/shots/form.ko.webp", "/demo/shots/split.ko.webp", "/demo/shots/merge.ko.webp"]
---

# 맥에서 여러 개 복사하고 순서대로 붙여넣는 법

*2026년 12월 25일 업데이트*

맥 클립보드에는 **하나만** 들어갑니다. 다른 것을 복사하면 앞의 내용이 사라집니다. 여러 개를 붙여넣는 방법은 세 가지입니다.

- **한 문서 안에 있을 때:** <kbd>⌘</kbd>를 누른 채 각각 선택해서 한꺼번에 복사합니다.
- **macOS 26 이상:** 하나씩 복사한 뒤 Spotlight의 클립보드 기록에서 골라 씁니다.
- **여러 곳에서 모아 순서대로 붙여넣을 때:** 붙여넣기 큐가 있는 클립보드 앱을 씁니다. 먼저 모두 복사하고 <kbd>⌘</kbd><kbd>V</kbd>를 하나당 한 번씩 누르면 됩니다.

## 여러 부분을 선택해 한꺼번에 복사하기

필요한 내용이 모두 한 문서에 있을 때 좋습니다. 텍스트 편집기, Pages, Word에서 됩니다.

1. 첫 부분을 선택합니다.
2. <kbd>⌘</kbd>를 누른 채 다음 부분을 드래그합니다. 나머지도 똑같이 합니다.
3. <kbd>⌘</kbd><kbd>C</kbd>를 누르고, 쓸 곳에서 <kbd>⌘</kbd><kbd>V</kbd>를 누르면 모두 함께 들어갑니다.

<CcDemo name="select" lang="ko" alt="⌘ 키를 누른 채 한 문서에서 세 곳을 선택해 메일에 한꺼번에 붙여넣은 화면" />

파일도 마찬가지입니다. Finder에서 <kbd>⌘</kbd>를 누른 채 파일을 하나씩 클릭한 다음 한꺼번에 복사하고 붙여넣으세요. 웹 페이지에서는 대부분 이렇게 선택할 수 없습니다.

## Word에서 잘라낸 내용 모으기

맥용 Word에는 내용을 모아 두는 Spike라는 기능이 있습니다. 선택하고 <kbd>⌘</kbd><kbd>F3</kbd>을 누르면 문서에서 잘라내어 보관합니다. 여러 번 반복한 뒤 <kbd>⇧</kbd><kbd>⌘</kbd><kbd>F3</kbd>으로 한꺼번에 붙여넣습니다. 맥북에서는 <kbd>fn</kbd>도 함께 눌러야 할 수 있습니다. 복사가 아니라 잘라내기이고, Word 안에서만 됩니다.

## macOS 26의 클립보드 기록 쓰기

필요한 것을 차례로 복사한 뒤 <kbd>⌘</kbd><kbd>스페이스</kbd>, <kbd>⌘</kbd><kbd>4</kbd>를 누르면 목록이 나옵니다. 하나를 골라 <kbd>⌘</kbd><kbd>C</kbd>를 누르고 돌아가서 붙여넣습니다. 다음 것도 같은 방법입니다.

두세 개라면 괜찮지만, 열 개라면 Spotlight를 열 번 열어야 합니다. 켜는 방법은 [맥북에서 클립보드 히스토리 보는 법](/ko/articles/how-to-view-clipboard-history-on-mac.html)에 있습니다.

## 모두 복사해 두고 순서대로 붙여넣기

창을 오가는 일을 줄여 주는 것이 Paste Queue(붙여넣기 큐)입니다. [CleanClip](/ko/)에서는 이렇게 씁니다.

1. <kbd>⌘</kbd><kbd>'</kbd>를 눌러 Paste Queue를 엽니다.
2. 어느 앱에서든 필요한 것을 이어서 복사합니다. 복사할 때마다 줄에 들어갑니다.
3. 붙여넣을 곳에서 <kbd>⌘</kbd><kbd>V</kbd>를 누르면 첫 번째가 들어갑니다. 다시 누르면 두 번째가 들어가고, 계속 이어집니다.

<CcDemo name="queue" lang="ko" alt="CleanClip 붙여넣기 대기열: 여러 개를 복사한 뒤 ⌘V로 차례대로 붙여넣기" note="화면은 곧 나올 CleanClip 3.0입니다" />

몇 개든 한 번만 갔다 오면 됩니다. 텍스트, 이미지, 파일 모두 됩니다.

## 양식과 표 채우기

Paste Queue 옵션에서 붙여넣을 때마다 자동으로 누를 키를 고를 수 있습니다.

- **Tab:** 다음 칸으로 이동합니다. 웹 양식이나 표의 한 행에 씁니다.
- **Return:** 아래로 이동합니다. 표의 한 열에 씁니다.

<CcDemo name="form" lang="ko" alt="양식 채우기: ⌘V를 누를 때마다 하나씩 붙여넣고 다음 칸으로 이동" note="화면은 곧 나올 CleanClip 3.0입니다" />

<kbd>⌘</kbd><kbd>V</kbd>만 누르면 커서가 알아서 움직입니다.

## 목록을 한 줄씩 나누기

이름, 전화번호, 주소가 이미 세 줄로 적혀 있다면 세 번 복사할 필요가 없습니다. 모두 선택하고 <kbd>⇧</kbd><kbd>⌘</kbd><kbd>C</kbd>를 누르세요. 한 줄이 한 항목이 되어 [하나씩 붙여넣을 수 있습니다](/ko/docs/cleanclip/mac/features/pastestack-split.html).

<CcDemo name="split" lang="ko" alt="여러 줄의 글이 대기열에서 한 줄씩 나뉜 화면" note="화면은 곧 나올 CleanClip 3.0입니다" />

## 여러 항목을 하나로 합쳐 붙여넣기

반대로 인용문 열 개를 한 단락이나 목록으로 만들고 싶을 때도 있습니다. CleanClip 창에서 <kbd>⌘</kbd>를 누른 채 항목을 클릭한 뒤 합쳐서 붙여넣으세요. 사이에 줄바꿈을 넣을지 탭을 넣을지도 정할 수 있습니다.

<CcDemo name="merge" lang="ko" alt="CleanClip에서 여러 항목을 골라 하나로 합쳐 붙여넣기" note="화면은 곧 나올 CleanClip 3.0입니다" />

## 어떤 방법을 쓸까

| 하려는 일 | 방법 |
|---|---|
| 한 문서의 여러 부분 복사 | <kbd>⌘</kbd>를 누른 채 선택 |
| 전에 복사한 것 하나 찾기 | Spotlight(macOS 26 이상) |
| 많은 내용을 다른 앱으로 옮기기 | Paste Queue |
| 양식이나 표 채우기 | Paste Queue + Tab 또는 Return |
| 여러 복사본을 한 글로 만들기 | 합쳐서 붙여넣기 |

## 자주 묻는 질문

### 맥에서 두 개를 동시에 복사할 수 있나요?

기본 기능으로는 안 됩니다. 클립보드에는 하나만 들어가서 두 번째가 첫 번째를 덮어씁니다. 같은 문서라면 <kbd>⌘</kbd>를 누른 채 두 곳을 선택할 수 있고, 서로 다른 곳이라면 클립보드 기록이 있어야 둘 다 남습니다.

### 맥에 페이스트 스택이 있나요?

macOS에는 없습니다. 일부 클립보드 앱에 Paste Stack이나 Paste Queue라는 이름으로 있습니다. CleanClip에서는 먼저 복사한 것이 먼저 붙습니다.

### 단축키 하나로 여러 개를 붙여넣으려면?

Paste Queue를 열고 내용을 복사한 뒤 <kbd>⌘</kbd><kbd>V</kbd>를 항목 수만큼 누르세요. 한 번에 모두 붙여넣으려면 먼저 하나로 합치면 됩니다.

### 오래된 맥에서도 되나요?

<kbd>⌘</kbd>를 누른 채 선택하는 방법은 모든 맥에서 됩니다. Spotlight 기록은 macOS 26 이상이 필요합니다. [CleanClip](/ko/download.html)은 macOS 12 이상에서 쓸 수 있고 무료로 써 볼 수 있습니다.

---

**한꺼번에 복사하고, 필요할 때 바로 붙여넣으세요.** [CleanClip 다운로드](/ko/download.html)

**이어서 읽기**

- [맥북에서 클립보드 히스토리 보는 법](/ko/articles/how-to-view-clipboard-history-on-mac.html)
- [맥에서 서식 없이 붙여넣는 법](/ko/articles/mac-paste-without-formatting.html)
- [맥 클립보드 앱, 무엇이 좋을까요?](/ko/articles/best-clipboard-managers-mac-2024.html)
