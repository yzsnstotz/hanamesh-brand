# 旧标志归档（2026-12-04）

这里存放换成七彩标志之前在用的全部旧图：黑白方框标志、紫色 H 的说明，以及 tauri 仓里残留的 DeepSeek 图标。按原仓、原路径逐字节取自对应提交，清单和摘要见 INDEX.tsv。

## 归档位置
- 在 hanamesh-brand 仓：`archive/2026-12-04-bw-mark/<原仓名>/<原路径>`，连同本 README 和 INDEX.tsv 一起提交。
- 紫色 H 不是图片文件，是 hanamesh-brand `src/client/Brand.ts` 里的 `HanaMeshMark` 组件（#7059e8 底、白色 H）；可用 `git show 958bb3f8b8c3bf4af95d4a5c565a6554dfacd128:src/client/Brand.ts` 取回。

## 怎么取回
1. 从归档目录取：`cp archive/2026-12-04-bw-mark/<仓>/<路径> <仓>/<路径>`。
2. 或者直接从原仓历史取，不依赖归档目录：`git -C <仓> show <INDEX.tsv 里的 ref>:<路径> > <路径>`。
3. 取回后按 INDEX.tsv 核对 sha256 前 16 位。如果文件登记在 manifest 里（hanamesh-brand `assets/manifest.json`、hanamesh-desktop-electron `packaging/rebrand-manifest.json`），manifest 里的摘要要一起改回。

注意：黑白方框 PNG 的作者和授权一直没查明（hanamesh-brand ASSETS.md 写的是“资产许可状态 unknown”）。tauri 的 `macos-tray.png` 是 DeepSeek 鲸鱼。这两样取回再用之前都要先确认授权。
