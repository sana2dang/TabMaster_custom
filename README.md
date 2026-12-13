[![License Badge](https://img.shields.io/github/license/sana2dang/TabMaster_custom)](LICENSE)
![Version Badge](https://img.shields.io/github/v/release/sana2dang/TabMaster_custom?include_prereleases&label=version)

# TabMaster Custom

Steam Deck 라이브러리 탭을 **비밀번호로 잠가서** 추가·편집·삭제하고 숨기고 보이게 하는 Decky Loader 플러그인입니다.

[TabMaster](https://github.com/Tormak9970/TabMaster)를 개인용으로 수정한 포크이며, 원본 TabMaster와는 별개의 플러그인(`TabMasterCustom`)으로 설치됩니다.

# 주요 기능

- **비밀번호 보호** – 탭을 추가·편집·삭제하거나 숨기고 다시 보이게 할 때마다 비밀번호를 물어봅니다. 비밀번호가 틀리면 탭은 바뀌지 않습니다.
- **간단한 QAM 화면** – Quick Access Menu에는 **탭** 목록(탭마다 `숨기기` 버튼)과 **숨긴 탭** 목록(탭마다 `보이기` 버튼)만 표시됩니다.
- **탭 순서 변경** – QAM 탭 목록이나 라이브러리 탭 메뉴에서 순서를 바꿀 수 있습니다. (비밀번호 필요 없음)
- **라이브러리 탭 메뉴** – 라이브러리에서 탭 메뉴를 열면 아래 항목이 표시됩니다.
  - `탭 추가` – 필터를 직접 골라 새 탭을 만듭니다.
  - `빠른 탭` – 컬렉션, 설치 상태, Deck 호환성, 플랫폼, 모든 게임 등으로 탭을 바로 만듭니다.
  - `탭 순서 변경`, `숨긴 탭 다시 보이기`
  - `편집` – 직접 만든 탭은 이름·필터를, 기본 탭은 `정렬 그룹 묶기 끄기`를 바꿉니다. (컬렉션 탭 제외)
  - `숨기기`
  - `삭제` – 직접 만든 탭에만 표시됩니다. 확인 후 비밀번호를 넣으면 삭제됩니다.
- **한글 화면** – 버튼, 메뉴, 비밀번호 창, 알림 문구가 한글로 표시됩니다. (QAM 제목 `TabMaster Custom`은 영어 유지. Steam 기본 탭 이름과 `탭 추가`·`편집` 창은 Steam 언어가 한국어일 때 한글로 표시)
- **구형 Decky Loader 지원** – `findVar`가 없는 이전 버전 Decky Loader에서도 동작합니다.

원본 TabMaster에서 제거된 기능: QAM의 탭 추가 / Quick Tab 추가 / 공유 탭 보기 버튼, 설정 백업·복원, 탭 프로필 관리, 설정 화면 열기, 탭 복제(Duplicate) / 스냅샷(Snapshot).

# 예시 화면

> 아래 이미지는 화면 구성을 설명하기 위한 예시(목업)이며, 실제 Steam Deck 화면과 모양이 조금 다를 수 있습니다.

### Quick Access Menu

탭 목록에서 `숨기기`를 누르면 탭이 숨겨지고, 아래 **숨긴 탭**에서 `보이기`를 누르면 다시 보입니다.

<img src="./assets/custom/qam.png" alt="QAM 예시 화면" width="360" />

### 비밀번호 입력

`숨기기` / `보이기` / `탭 추가` / `빠른 탭` / `편집` / `삭제`를 누르면 비밀번호 입력 창이 뜹니다. 비밀번호가 틀리면 "비밀번호가 틀렸습니다" 알림이 뜨고 탭은 그대로입니다.

<img src="./assets/custom/password.png" alt="비밀번호 입력 예시 화면" width="560" />

### 라이브러리 탭 메뉴

라이브러리 화면에서 탭 메뉴를 열면 탭 추가, 빠른 탭, 순서 변경, 숨긴 탭 다시 보이기, 현재 탭 편집·숨기기·삭제를 할 수 있습니다. `삭제`는 직접 만든 탭을 골랐을 때만 보입니다.

<img src="./assets/custom/library.png" alt="라이브러리 탭 메뉴 예시 화면" width="560" />

# 비밀번호 설정

비밀번호는 플러그인 폴더의 `config.json`에 저장됩니다. 기본 비밀번호는 `deck`입니다.

```
~/homebrew/plugins/TabMasterCustom/config.json
```

```json
{
  "password": "deck"
}
```

- 파일이 없으면 플러그인이 시작될 때 기본 비밀번호로 자동 생성됩니다.
- 비밀번호를 확인할 때마다 파일을 새로 읽기 때문에, 파일을 수정하면 재시작 없이 바로 적용됩니다.
- 파일을 읽을 수 없거나 `password` 값이 문자열이 아니면 기본 비밀번호 `deck`을 사용합니다.

> 플러그인 폴더는 root 권한이므로, 데스크톱 모드에서 `sudo` 등으로 편집해야 할 수 있습니다.

# 설치 (ZIP 파일)

1. Steam Deck을 **데스크톱 모드**로 전환하고 브라우저를 엽니다.
2. https://github.com/sana2dang/TabMaster_custom/releases 에서 최신 `TabMasterCustom_vX.X.X-custom.N.zip`을 내려받습니다.
3. **게임 모드**로 돌아갑니다.
4. Decky 설정 → **General** 탭에서 **Developer mode**를 켭니다.
5. **Developer** 탭에서 **Install Plugin from ZIP File**을 누르고 내려받은 zip 파일을 선택합니다.
6. 설치 후 `config.json`에서 비밀번호를 원하는 값으로 바꿉니다.

> 원본 TabMaster와 함께 설치하면 두 플러그인이 같은 탭을 동시에 건드리므로, 원본 TabMaster는 끄거나 제거하는 것을 권장합니다.

# 빌드

```bash
npx -y pnpm@10 install --frozen-lockfile
npx -y pnpm@10 build
```

빌드 결과는 `dist/index.js`이며, 배포 zip에는 `TabMasterCustom/` 폴더 아래 `plugin.json`, `package.json`, `dist/index.js`, `main.py`, `config.json`, `README.md`, `LICENSE`가 들어갑니다.

# Credits

원본 [TabMaster](https://github.com/Tormak9970/TabMaster)는 Travis Lane (Tormak)와 Jessebofill이 만들었습니다. 이 포크는 원본 코드를 바탕으로 기능을 줄이고 비밀번호 보호를 추가한 것입니다.

**수정 고지:** 이 프로그램은 원본 TabMaster v3.1.1을 2026-12-11부터 sana2dang이 수정한 버전입니다. 변경 내역은 이 저장소의 커밋 기록에서 확인할 수 있습니다.

# Licensing

- This program is licensed under the [GNU General Public License Version 3](https://www.gnu.org/licenses/#GPL) and [BSD 3-Clause License](https://opensource.org/license/bsd-3-clause/) <br/>
- Additionally, please provide appropriate credit for code usage

Copyright Travis Lane (Tormak) and Jessebofill
