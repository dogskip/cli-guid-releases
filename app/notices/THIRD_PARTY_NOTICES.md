# Third-Party Notices

이 문서는 공식 배포 준비 시점에 확인한 **직접 의존성**의 라이선스 메타데이터를 요약합니다.

- 프로젝트 자체 라이선스: **Apache-2.0** (`LICENSE`)
- 직접 의존성 기준 확인 시점: **2026-11-15**
- 확인 근거:
  - JavaScript: `package.json` + 설치된 `node_modules/*/package.json`
  - Rust: `src-tauri/Cargo.toml` + `cargo metadata`
- 범위:
  - 배포물에 직접 영향을 주는 runtime/build direct dependency
  - transitive dependency의 정확한 최종 목록은 `pnpm-lock.yaml` 및 Cargo lock/metadata를 기준으로 별도 점검

## JavaScript runtime dependencies

| Package | Installed | License |
| --- | --- | --- |
| `@mdx-js/mdx` | `3.1.1` | `MIT` |
| `@mdx-js/react` | `3.1.1` | `MIT` |
| `@mdx-js/rollup` | `3.1.1` | `MIT` |
| `@tanstack/react-virtual` | `3.13.23` | `MIT` |
| `@tauri-apps/api` | `2.12.4` | `Apache-2.0 OR MIT` |
| `@tauri-apps/plugin-opener` | `2.5.3` | `MIT OR Apache-2.0` |
| `@xterm/addon-fit` | `0.11.0` | `MIT` |
| `@xterm/xterm` | `6.0.0` | `MIT` |
| `clsx` | `2.1.1` | `MIT` |
| `lucide-react` | `1.7.0` | `ISC` |
| `mermaid` | `12.2.0` | `MIT` |
| `react` | `19.2.4` | `MIT` |
| `react-dom` | `19.2.4` | `MIT` |
| `rehype-autolink-headings` | `7.1.0` | `MIT` |
| `rehype-slug` | `6.0.0` | `MIT` |
| `remark-frontmatter` | `5.0.0` | `MIT` |
| `remark-gfm` | `4.0.1` | `MIT` |
| `shiki` | `4.0.2` | `MIT` |
| `tailwind-merge` | `3.5.0` | `MIT` |
| `zustand` | `5.0.12` | `MIT` |

## Mobile web version (PWA) bundled runtime

`vite-plugin-pwa`(개발 의존성)가 빌드 때 생성하는 서비스 워커(`sw.js`, `workbox-*.js`)에 아래 런타임이 포함되어 `https://dogskip.github.io/cli-guid-releases/app/`으로 배포됩니다.

| Package | Installed | License |
| --- | --- | --- |
| `workbox-core` | `7.4.1` | `MIT` |
| `workbox-precaching` | `7.4.1` | `MIT` |
| `workbox-routing` | `7.4.1` | `MIT` |

## Rust direct dependencies

| Crate | Kind | Resolved | License |
| --- | --- | --- | --- |
| `tauri-build` | `build` | `2.7.4` | `Apache-2.0 OR MIT` |
| `tauri` | `runtime` | `2.12.5` | `Apache-2.0 OR MIT` |
| `tauri-plugin-opener` | `runtime` | `2.5.4` | `Apache-2.0 OR MIT` |
| `tauri-plugin-updater` | `runtime` | `2.14.1` | `Apache-2.0 OR MIT` |
| `serde` | `runtime` | `1.0.228` | `MIT OR Apache-2.0` |
| `serde_json` | `runtime` | `1.0.154` | `MIT OR Apache-2.0` |
| `serde_norway` | `runtime` | `0.9.42` | `MIT OR Apache-2.0` |
| `thiserror` | `runtime` | `2.0.21` | `MIT OR Apache-2.0` |
| `portable-pty` | `runtime` | `0.8.1` | `MIT` |
| `chrono` | `runtime` | `0.4.44` | `MIT OR Apache-2.0` |
| `uuid` | `runtime` | `1.23.1` | `Apache-2.0 OR MIT` |
| `rusqlite` | `runtime` | `0.41.1` | `MIT` |
| `sha2` | `runtime` | `0.10.9` | `MIT OR Apache-2.0` |
| `regex` | `runtime` | `1.12.3` | `MIT OR Apache-2.0` |
| `tracing` | `runtime` | `0.1.44` | `MIT` |
| `tracing-subscriber` | `runtime` | `0.3.23` | `MIT` |

## Unknown license review result

위 표에 기재한 직접 의존성과 Workbox 세 패키지의 설치된 메타데이터에서 라이선스 누락은 확인되지 않았습니다.

## Redistribution notes

- 각 제3자 패키지는 자체 라이선스 조건을 유지합니다.
- 파생 배포물은 `LICENSE`, `NOTICE`, 이 파일을 함께 보존하는 것을 기본 정책으로 합니다.
- 추가 폰트, 이미지, 예제 콘텐츠, 벤더링된 바이너리를 포함할 경우 해당 자산의 별도 고지를 이 파일에 추가해야 합니다.
