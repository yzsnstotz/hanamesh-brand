# Brand 静态资产公开入口（B17 I1）

本页是 Brand 静态资产的正式公开说明。它与 README 的三个原生品牌槽一起构成 H 的消费入口；不存在额外资产服务或预主进程回调。正常 `npm pack` 同时携带本页、以下文件和素材归属说明。

|公开包路径|格式与尺寸|字节|SHA-256|
|---|---|---:|---|
|`@hanamesh/brand/assets/favicon.svg`|`image/svg+xml`，512×512|23516|`c01be043cca205cfad55eb219c2b6ba6ba90ab14413ff198cffd27dc6084a29d`|
|`@hanamesh/brand/assets/welcome-brand.svg`|`image/svg+xml`，472×40|21621|`2b7efe24c867629329ced8a4ed0f7bd9cffec453829b486bc5eafddc6f6fe239`|

`@hanamesh/brand/assets/manifest.json` 登记来源、许可状态、尺寸、字节数、SHA-256 和 SHA-512 SRI。`@hanamesh/brand/assets/source-license.txt` 随包提供素材归属说明。上述路径和本页均为静态 package exports，可用 `createRequire(import.meta.url).resolve()` 定位。

七彩标志采用 HanaMesh 网站 `v0.2.0-rc.261` 的 `web/src/pages/home-redesign.css` 首页设计。锥形渐变从 200° 开始，圆角为边长的 11/40。WCD1 Round 2 采用重叠 SVG 扇形和圆角裁切制成矢量稿。欢迎图保留 HanaMesh 字标和原明暗配色，字体由消费环境提供。

七彩标志是 HanaMesh 自有素材。包代码的 MIT 许可和图形使用权各自按其声明处理。旧黑白方框的未知许可和 DeepSeek 图标的来源见仓库内 [2026-12-04 旧标志归档](archive/2026-12-04-bw-mark/README.md)，归档随仓库保留。

这些文件仅提供静态复用输入。当前客户端仍使用既有 `HanaMeshMark` / `HanaMeshName` 组件，注册 `sidebar.brand.mark`、`sidebar.brand.name`、`conversation.hero.brand.mark`；优先级、冲突处理、卸载恢复、局部颜色及字典规则沿 README / COMPATIBILITY。静态文件不会自动挂入槽、覆盖原生 welcome、全局 favicon、会话标题、全局 locale 或宿主布局。

兼容范围沿 [COMPATIBILITY.md](COMPATIBILITY.md)：五个客户端 peer 仅 `0.2.1-alpha.2 || 0.2.1-rc.2`，Cordis `4.0.5-alpha.1 || 4.0.5`，React `18.3.1`。资产包门验证解析、正常归档、新消费者字节与摘要；真实官方 rc.2 / 自有 alpha.2 槽位激活、禁用和卸载恢复需各自 UI 证据，文件存在或 Host Running 不代替此证据。插件前 welcome / 静态发行输入分别沿已批 PKG-BRAND / PKG-SEEDS；Brand 不提供 PRE 入口。

正常复现使用 Node 24、锁定开发闭包：`npm ci --strict-peer-deps`（执行 prepare）、`npm run preflight`、`npm pack --pack-destination <artifact-dir>`。prepack 正常构建客户端闭包；不用 verification 变体、不跳 prepare、不复制 Desktop compiled 依赖。归档版本以 package.json 为准，精确候选提交与归档 SHA-256 / SHA512 SRI 由该次交付记录固定，不能用移动 main 代替。
