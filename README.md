# todayplus.github.io

todayplus가 만든 웹앱을 한곳에 모아 보여주는 홈페이지입니다.
주소: https://todayplus.github.io/

## 파일 구성

| 파일 | 내용 |
|---|---|
| `index.html` | 페이지 화면과 동작 |
| `apps.js` | 앱 목록 (분류, 이름, 설명, 기능 태그, 아이콘, 링크) |
| `assets/icons/` | 앱 아이콘 (180~192px PNG) |
| `assets/og.png` | 카카오톡·SNS 공유 미리보기 이미지 (1200×630) |
| `assets/favicon.svg` 외 | 파비콘, 홈 화면 아이콘 |

## 새 앱 올리기

1. 앱 아이콘을 `assets/icons/저장소이름.png`로 넣습니다.
2. `apps.js`의 `APPS` 배열에 기존 앱 하나를 복사해 붙이고 내용을 바꿉니다.
3. 커밋·푸시하면 1~2분 뒤 홈페이지에 반영됩니다.

## 앱 내리기

`apps.js`에서 해당 앱 덩어리를 지우면 됩니다. 앱 저장소 자체는 그대로 남습니다.
