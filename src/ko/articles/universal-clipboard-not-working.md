---
canonicalUrl: 'https://cleanclip.cc/ko/articles/universal-clipboard-not-working'
discuss: false
metaTitle: "아이폰 맥 클립보드 공유 안 될 때 해결 방법"
description: "아이폰에서 복사했는데 맥에서 붙여넣기가 안 되나요? 공통 클립보드가 작동하지 않을 때 확인할 설정을 순서대로 정리했습니다."
updated: '2026-12-25'
images: ["/demo/shots/universal.ko.webp", "/demo/shots/handoff.ko.webp", "/demo/shots/keyboard.ko.webp"]
---

# 아이폰과 맥 클립보드 공유가 안 될 때

*2026년 12월 25일 업데이트*

한 기기에서 복사하고 다른 기기에서 붙여넣는 기능을 “공통 클립보드”(유니버설 클립보드)라고 합니다. 안 될 때는 대개 다음 네 가지 중 하나가 문제입니다. **두 기기 모두** 확인하세요.

<CcCheck><ul><li><span><b>같은 Apple 계정</b>으로 로그인했다.</span><div><label><input type="checkbox">Mac</label><label><input type="checkbox">iPhone</label></div></li><li><span><b>Wi-Fi와 Bluetooth</b>가 모두 켜져 있다.</span><div><label><input type="checkbox">Mac</label><label><input type="checkbox">iPhone</label></div></li><li><span><b>Handoff</b>가 켜져 있다.</span><div><label><input type="checkbox">Mac</label><label><input type="checkbox">iPhone</label></div></li><li><span>두 기기가 <b>10미터 이내</b>에 있다.</span><div><label><input type="checkbox">Mac ↔ iPhone</label></div></li></ul><p>모두 맞다면 두 기기를 재시동하고 짧은 글로 다시 해 보세요.</p></CcCheck>

<CcDemo name="universal" lang="ko" alt="공통 클립보드: 아이폰에서 복사한 주소를 맥에서 ⌘V로 붙여넣기" />

## Handoff 켜기

공통 클립보드에는 따로 스위치가 없습니다. Handoff 설정을 따릅니다.

**맥(macOS 13 이상):** **시스템 설정 → 일반 → AirDrop 및 연속성**(버전에 따라 **AirDrop 및 Handoff**)에서 **이 Mac과 iCloud 기기 간에 Handoff 허용**을 켭니다.

**아이폰, 아이패드:** **설정 → 일반 → AirPlay 및 연속성**(또는 **AirPlay 및 Handoff**)에서 **Handoff**를 켭니다.

<CcDemo name="handoff" lang="ko" alt="맥의 시스템 설정과 아이폰 설정에서 Handoff를 켠 화면" />

이미 켜져 있다면 두 기기에서 모두 껐다가 몇 초 뒤에 다시 켜세요.

## 그래도 안 되면 차례로 확인하기

1. **두 기기의 잠금을 풀고** 화면을 켜 둡니다.
2. **다시 복사하고 바로 붙여넣습니다.** 복사한 내용은 다른 기기에 잠깐만 남습니다. 어느 쪽에서든 다른 것을 복사하면 바뀝니다.
3. **짧은 글로 먼저 시험합니다.** 글은 되는데 큰 파일이 안 된다면 연결은 정상입니다. 파일은 AirDrop으로 보내세요.
4. **아이폰의 붙여넣기 권한을 확인합니다.** 예전에 “허용 안 함”을 눌렀다면 **설정**에서 붙여넣을 앱을 열고 **다른 앱에서 붙여넣기**를 확인하세요.
5. **두 기기를 재시동합니다.**
6. **두 기기의 시스템을 업데이트합니다.**
7. **회사나 학교 기기**라면 관리자가 Handoff를 꺼 두었는지 물어보세요.

## 복사와 붙여넣기 자체가 안 되나요?

맥의 한 앱 안에서 복사하고 붙여넣어 보세요. 그것도 안 되면 활성 상태 보기에서 `pboard`를 검색해 선택하고 종료하세요. macOS가 자동으로 다시 켭니다. 다른 방법은 [맥 클립보드 사용법](/ko/articles/mac-clipboard-guide-faq-tips-tricks.html)에 있습니다.

## 공통 클립보드로 할 수 없는 일

잘 작동하더라도 바로 한 번 붙여넣기 위한 기능입니다.

- 가장 최근 것 하나만 전달됩니다. 이전 것을 볼 목록이 없습니다.
- 잠시 뒤 사라집니다.
- 두 기기가 가까이 있어야 합니다.

아침에 맥에서 복사한 것을 오후에 아이폰에서 쓸 수는 없습니다. 그러려면 동기화되는 클립보드 기록이 필요합니다.

## 맥과 아이폰에서 같은 클립보드 기록 쓰기

[CleanClip](/ko/)은 복사한 내용을 보관하고 본인의 iCloud로 동기화합니다. 두 기기가 가까이 있거나 동시에 켜져 있을 필요가 없습니다.

1. 맥과 아이폰에 [CleanClip](/ko/download.html) ([iPhone](https://ios.cleanclip.cc/))을 설치합니다.
2. 두 기기에서 같은 Apple 계정으로 로그인하고, 각각 CleanClip 설정에서 iCloud 동기화를 켭니다.
3. 아이폰에 CleanClip 키보드를 추가하고 전체 접근을 허용합니다.

이제 맥에서 복사한 것이 아이폰 키보드에 나타나고, 탭하면 입력됩니다. 반대로 아이폰에서 복사한 뒤에는 CleanClip이나 그 키보드를 한 번 열어야 합니다. iOS는 앱이 백그라운드에서 클립보드를 읽지 못하게 하기 때문입니다.

<CcDemo name="keyboard" lang="ko" alt="아이폰 CleanClip 키보드에 보이는 클립보드 기록" note="화면은 곧 나올 CleanClip 3.0입니다" />

| | 공통 클립보드 | CleanClip으로 동기화한 기록 |
|---|---|---|
| 쓸 수 있는 것 | 가장 최근 하나 | 지금까지의 기록 |
| 남는 기간 | 잠깐 | 직접 정함 |
| 가까이 있어야 하나 | 예, 10미터 이내 | 아니요 |
| 속도 | 바로 | iCloud 동기화 속도에 따라 |
| 가격 | 기본 기능, 무료 | 무료로 써 볼 수 있음 |

둘은 함께 쓸 수 있습니다. 방금 복사한 것은 공통 클립보드로, 그 전의 것은 기록에서 꺼내 쓰세요.

## 자주 묻는 질문

### 두 기기가 같은 Wi-Fi에 연결되어야 하나요?

Apple이 밝힌 조건은 Wi-Fi와 Bluetooth가 켜져 있고 기기가 서로 가까이 있는 것입니다. 같은 네트워크여야 한다는 말은 없습니다.

### 공통 클립보드의 내용은 얼마나 남나요?

Apple은 일시적으로, 또는 어느 한 기기에서 다른 것을 복사할 때까지라고만 설명합니다. 복사한 뒤 바로 붙여넣으세요.

### 공통 클립보드를 끄려면 어떻게 하나요?

쓰고 싶지 않은 기기에서 Handoff를 끄세요. 다른 앱의 Handoff도 함께 꺼집니다.

### 왜 한쪽 방향만 되나요?

대개 한 기기의 Handoff나 Bluetooth가 꺼져 있거나, 아이폰의 앱에 붙여넣기가 허용되지 않은 경우입니다. 붙여넣는 쪽만 보지 말고 둘 다 확인하세요.

### 윈도우나 안드로이드에서도 되나요?

아니요. 공통 클립보드는 Apple 기기끼리만 됩니다.

---

**한꺼번에 복사하고, 필요할 때 바로 붙여넣으세요.** [CleanClip 다운로드](/ko/download.html)

**이어서 읽기**

- [아이폰 클립보드 기록 보는 법](/ko/articles/iphone-clipboard-history.html)
- [맥북에서 클립보드 히스토리 보는 법](/ko/articles/how-to-view-clipboard-history-on-mac.html)
- [맥 클립보드는 어디에 있나요?](/ko/articles/mac-clipboard-guide-faq-tips-tricks.html)
