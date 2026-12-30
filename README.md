# 个人分流规则

> 本仓库暂时只为我自己的设备、订阅和使用习惯优化维护。

Shadowrocket（小火箭）、Clash Party 和 Clash Verge Rev 共用六份通用分流规则（其中 BOOTH 固定直连），各设备独立选择节点。Shadowrocket 专用服务另放在 `shadowrocket/rules/`，不由 Mihomo 加载。

| 策略组名称（两端一致） | 服务 | Clash 自动测速和手选地区 | Clash 首次应用默认选择 |
| --- | --- | --- | --- |
| `影音社交` | X / Twitter、Instagram | 香港、台湾、美国 | 香港自动测速 |
| `GitHub` | GitHub | 香港、台湾、美国 | 香港自动测速 |
| `Google` | Antigravity、Gemini（网页、移动端和桌面端）、YouTube、Google 通用服务、Google One、Google Payments 和其他 Google AI | 台湾、美国 | 台湾自动测速 |
| `TikTok` | TikTok | 台湾 | 台湾自动测速 |
| `GPT` | GPT / ChatGPT 和 OpenAI API | 台湾、美国 | 台湾自动测速 |

Clash 各组独立选择地区自动测速或固定节点。小火箭使用同名策略组，沿用设备上已有的候选节点和选点方式。

维护与新增规则时请先阅读 [AGENTS.md](AGENTS.md)（目录约定、隐私红线、测试及发布流程）；历史变更请查看 Git 提交记录。

## 文件

```text
rules/
  booth.list
  github.list
  google.list
  gpt.list
  instagram-x.list
  tiktok.list
licenses/
  LICENSE-MIT
  LICENSE-GPL-2.0
  LICENSE-v2fly-MIT
shadowrocket/
  routing.sgmodule
  rules/
    clashofclans.list
mihomo/override.js
AGENTS.md
README.md
```

`.list` 使用三个客户端共同支持的 `DOMAIN`、`DOMAIN-SUFFIX`、`DOMAIN-KEYWORD`、`IP-CIDR` 和 `IP-CIDR6`。客户端配置负责把每份清单指向相应的业务组。仓库只存公开规则和配置逻辑，节点、订阅地址、密码和 Token 留在客户端。

## 覆盖范围与来源

### BOOTH（直连）

`booth.list` 由三个客户端共同使用，固定走 `DIRECT`，排在其他项目规则之前。BOOTH 店铺、购物车、账户、商品资源及下载，pixiv 账号登录、账号门户、pixivcoban 和 CDN 均覆盖。支付依赖包括 PayPal、楽天ペイ、PayPay、atone、econtext（银行及便利店支付）、みんなの銀行、ゆうちょ银行和已知验证码专用域。共享支付域访问其他商家时也走直连。[BOOTH 官方支付方式](https://booth.pm/payment) · [购物指南](https://booth.pm/customer_guide) · [3D Secure 2.0](https://booth.pm/announcements/792)

信用卡发卡行的 3D Secure 页面因卡而异；无法预知所有银行域名，不泛化到全部云服务。建议用 pixiv 自有账号或邮件登录；Google、X、Apple 等第三方 OAuth 保留原有独立分流，避免影响 GPT、Gemini 或社交服务。需要全程直连的第三方登录／银行验证可在结账时临时使用直连模式（注意其他流量也会直连），或根据实际连接日志补充精确域名。不会停用验证码、TLS 或支付认证。

首次添加：Shadowrocket 更新模块并刷新 `booth.list`；Clash Verge Rev / Clash Party 更新 `override.js` 后重新应用订阅及刷新规则集。现有五个代理组保持不变。

### GitHub

`github.list` 单独指向 `GitHub`。覆盖 GitHub 网站、Git 的 HTTPS 和 SSH 主机、API、Raw、Release、LFS、Actions、Packages、容器镜像、Pages、Codespaces 和 GitHub Copilot。GitHub 使用的共享云和第三方服务按各自的域名匹配。GitHub 规则排在社交和 GPT 的域名关键词前。 [GitHub 网络域名说明](https://docs.github.com/en/actions/reference/runners/self-hosted-runners) · [GitHub Copilot 域名说明](https://docs.github.com/en/copilot/reference/copilot-allowlist-reference)

### Google、Gemini、Antigravity 和 YouTube

Gemini 网页、iOS App、macOS 和 Windows 官方桌面版的已知登录、对话、上传及开发者 API 走 `Google`。iOS 日志中报告的 WebChannel 主机命中 `googleapis.com`。官方桌面下载入口 `gemini.google` 和安装包主机 `dl.google.com` 已匹配该组。AI Studio、NotebookLM、Flow、Flow Music、Vertex AI，以及搜索、Gmail、Drive、Google Play、Google One 和 Meet 也走该组。 [Gemini 防火墙说明](https://knowledge.workspace.google.com/admin/generative-ai/gemini-app/gemini-app-firewall-settings) · [Gemini 桌面下载](https://gemini.google/desktop/) · [MetaCubeX 的 iOS 请求记录](https://github.com/MetaCubeX/meta-rules-dat/issues/170)

Firebase Analytics 的 `app-analytics-services.com`、`app-analytics-services-att.com`、`app-measurement` 的已知变体和 Crashlytics 的两个设置及更新主机走 `Google`。使用这些共享 SDK 主机的其他 App 也会命中。 [Firebase iOS SDK 端点记录](https://github.com/firebase/firebase-ios-sdk/issues/16728) · [Firebase ATT 域名说明](https://github.com/firebase/firebase-ios-sdk/issues/12735) · [v2fly Firebase 清单](https://github.com/v2fly/domain-list-community/blob/master/data/firebase) · [blackmatrix7 Google 清单](https://github.com/blackmatrix7/ios_rule_script/blob/master/rule/Shadowrocket/Google/Google.list)

Antigravity 的网站、Google OAuth、模型 API（如 `businessaicode.googleapis.com`、`cloudcode-pa.googleapis.com`）及 macOS、Windows 安装包匹配 `Google`。当前桌面 App、CLI、独立 IDE 和旧版桌面更新服务使用完整主机名规则。App 安装包采用 `storage.googleapis.com`，独立 IDE 的安装包采用 `gvt1.com` 下的下载主机。IDE 插件市场及第三方集成按各自域名匹配。 [Antigravity 下载](https://antigravity.google/download) · [官方网络端点](https://antigravity.google/docs/enterprise/#network-allowlists-and-mtls-endpoints) · [旧版 Windows 更新记录](https://github.com/ScoopInstaller/Extras/issues/17094)

YouTube 网页、App、嵌入播放器、视频 CDN、图片及 API 域名统一走 `Google`。Gemini 与 YouTube 共用的 `i.ytimg.com`、`yt3.ggpht.com` 和 `www.youtube.com` 使用同一策略组。Google 共用登录、字体和存储也匹配该组，Meet 的实时媒体另有官方 IP 规则。 [Google Gemini 防火墙说明](https://knowledge.workspace.google.com/admin/generative-ai/gemini-app/gemini-app-firewall-settings) · [Meet 媒体网络要求](https://knowledge.workspace.google.com/admin/meet/prepare-your-network-for-meet-meetings-and-live-streams)

### 社交规则集改名

Instagram 和 X 共用 `instagram-x.list`，Mihomo 规则集名为 `prr-instagram-x`，策略组仍为 `影音社交`。旧版引用的文件已移除，需先更新模块或脚本，再刷新规则集。手动配置请同步替换旧文件名和规则集名。

| 客户端 | 本次升级位置 |
| --- | --- |
| Shadowrocket | 「配置 → 模块」更新 `routing.sgmodule`，启用后重新应用当前配置，再到「规则集 URL」刷新 `instagram-x.list`。 |
| Clash Verge Rev | 「订阅 → 右键当前订阅 → 扩展脚本」替换 `override.js` 并保存。重新激活订阅，在「规则 → 规则集合」更新全部。 |
| Clash Party | 在「覆写」点击远程 `override.js` 条目的刷新按钮，或编辑本地覆写替换全文。确认覆写绑定当前订阅，重新应用后刷新规则集。 |

### Gemini 订阅付款

- Gemini 网页的升级入口及转到 Google One 或 Google Payments 的结账请求均走 `Google`。付款页引入的第三方域名各按自身规则匹配。 [Google 的 Gemini 订阅说明](https://support.google.com/gemini/answer/14517446?co=GENIE.Platform%3DiOS)
- iOS 显示 Apple 内购确认时，Apple 商店和扣款请求沿用设备原有的 Apple 分流。若 App 打开 Google 网页结账，则采用上一条的域名分流。已有 Google One 订阅通常由最初的购买渠道管理。 [Google One 的 iOS 升级说明](https://support.google.com/googleone/answer/16476811?co=GENIE.Platform%3DiOS) · [Apple 账户付款方式](https://support.apple.com/111741)
- 代理改变请求的出口 IP。Google 付款资料的国家或地区以及 Apple 商店地区由各自的账户资料决定。Google 可能对异常登录或付款要求额外验证，使用与实际账单地区相符的付款方式。 [Google 付款资料](https://support.google.com/paymentscenter/answer/9028746) · [Google 付款验证说明](https://support.google.com/paymentscenter/answer/7644078)

### ChatGPT 与社交服务

以下为保留服务在 2026-11-17 的扩充记录。合并 blackmatrix7 和 v2fly/domain-list-community 的对应服务清单，并补充 OpenAI 官方网络说明及语音 IP。

| 服务 | 起步 → 2026-11-17 扩充 | 当时补充重点 |
| --- | --- | --- |
| GPT | 6 → 463 | 图片/文件存储、异步任务、验证登录、支付、语音；含官方 411 条语音 IP |
| Instagram | 3 → 74 | 图片 CDN、私信短链、视频及相关服务域名 |
| X / Twitter | 6 → 33 | 图片/视频 CDN、直播、登录、短链和 IP |
| TikTok | 11 → 52 | `ibyteimg.com` 图片、私信贴纸、直播、上传、区域 CDN、Shop |

扩充时使用了以下来源快照。

- [blackmatrix7/ios_rule_script](https://github.com/blackmatrix7/ios_rule_script/tree/0b6897dc17e0c513d25449c935a9694818e32f0c/rule/Shadowrocket)，提交 `0b6897dc17e0c513d25449c935a9694818e32f0c`。
- [v2fly/domain-list-community](https://github.com/v2fly/domain-list-community/tree/41504eae2a11f305fe88cfc605cf6c105a80bf5a/data)，提交 `41504eae2a11f305fe88cfc605cf6c105a80bf5a`。
- [OpenAI 官方网络说明](https://help.openai.com/en/articles/9247338-network-recommendations-for-chatgpt-errors-on-web-and-apps)与[语音 IP 数据](https://openai.com/chatgpt-voice.json)，后者的源数据时间为 `2026-11-16T01:33:53.175979+00:00`。

去重时保留域名后缀覆盖范围，移除已被同一集合后缀完整覆盖的重复域名。GPT 的异步任务主机正则转为两个客户端都支持的 `chatgpt-async-webps-prod-` 关键词匹配，未加入整个 Azure 域名。

## 覆盖优先的取舍

- GPT 保留 Auth0、Stripe、Sentry、WorkOS、Cloudflare 验证等共享依赖。这些域名被其他软件使用时也会命中 `GPT`。GPT 的图片和文件域名包含 `oaiusercontent.com`、`oaistatic.com` 及 Azure 存储和异步处理地址。字节系的 `ibyteimg.com` 由 TikTok 清单匹配。
- 未采用 OpenAI 上游的 `IP-ASN,20473`：它覆盖 [Vultr 的网络](https://docs.vultr.com/vultr-ip-space)，会把无关云服务器一起划入 GPT。改用 OpenAI 官方发布的语音 IP 明细，并保留上游两条单 IP 规则。
- TikTok 排除 CapCut、Trae、MarsCode、TikTok Music 的独立域名；X 排除独立的 `grok.com`；GPT 排除独立的 `sora.com`、`crixet.com`。保留完成目标软件功能所用的共享依赖，因此这些其他软件访问共享域名时仍可能命中。
- 共享文件按网络规则分流。TikTok 使用域名和关键词匹配。广告与统计条目和其他条目一样，由各自的策略组接管。
- 已移除 Facebook / Messenger 规则，包括共享的 Meta CDN、IP 和 AS32934。Instagram 使用这些共享资源时，将按后续规则分流。

这些是已知依赖的扩充清单，无法保证未来所有功能或所有客户端版本永远不遗漏。此仓库保存的是上述来源的快照，**客户端刷新本仓库不等于实时合并上游变化**；上游新增域名、语音 IP 变更后仍需更新本仓库。

## 可复制的实施计划

```text
1. 使用 JIAQI23333/proxy-routing-rules 公开仓库的 main 分支。
2. 维护六份 rules/*.list，供三个客户端共用。
3. Shadowrocket 按表建立或重命名五个组，核对候选节点地区，再更新并启用 routing.sgmodule。
4. Clash Party 导入 override.js 为 JavaScript 覆写，绑定当前订阅并重新应用。
5. Clash Verge Rev 将同一份 override.js 全文粘贴到当前订阅的扩展脚本并保存。
6. 按表核对 Clash 五个组的首次应用默认选择及已下载的规则集，从连接日志确认实际出口。
7. 更新服务域名时修改对应的 .list，客户端刷新涉及的规则集。
```

## Shadowrocket 专用规则集维护

- `rules/`：三端共用清单；仅 Shadowrocket 使用的新服务规则统一放入 `shadowrocket/rules/<service>.list`，并在 `shadowrocket/routing.sgmodule` 添加相应 RULE-SET。不要在 Mihomo 覆写中引用这些专用清单。
- 部落冲突国际服使用已有的 `部落冲突` 策略组。必须先在小火箭中建立该组并选择节点，再更新模块和规则集。清单覆盖游戏域名、收件箱、Supercell ID、社交资源、营销初始化与诊断服务；共享 Supercell 端点也可能被其他 Supercell 游戏使用。
- 保留两个游戏启动时观察到的精确第三方诊断/同意管理主机（Sentry 和 Usercentrics），其他使用相同主机的 App 也会命中；不扩展到第三方服务的全部域名，也不改 Apple/Game Center 路由。规则根据连接记录及公开来源维护，新的依赖需继续用实际日志核对。
- 首次升级：更新 `routing.sgmodule` 后刷新新建的 [clashofclans.list](shadowrocket/rules/clashofclans.list)，重新应用配置并重新启动游戏。后续仅增删该清单内容时，刷新对应规则集即可。

## Shadowrocket

1. 备份当前配置。在「配置 → 当前配置的 ⓘ → 代理分组」重命名下表中的现有组，沿用各组的候选节点和选点方式。新配置可直接按表建立五个组，手选用 `select`，自动测速用 `url-test`。若配置、自定义规则或其他模块引用了旧组名，同步更新引用。

   | 旧组名 | 新组名 |
   | --- | --- |
   | `香港-影音社交` | `影音社交` |
   | `香港-GitHub` | `GitHub` |
   | `台湾-Google` | `Google` |
   | `台湾-TikTok` | `TikTok` |
   | `美国-GPT` | `GPT` |

2. 完成重命名后，在「配置 → 模块」刷新已安装的分流模块。首次安装时点「+」导入以下地址并启用。曾下载精简版模块的设备可先停用精简版。

   ```text
   https://raw.githubusercontent.com/JIAQI23333/proxy-routing-rules/main/shadowrocket/routing.sgmodule
   ```

3. 使用或编译当前配置，确认六份通用规则及部落冲突专用规则集均已下载。将全局路由设为「配置」，检查各组当前节点后重新连接。
4. 其他模块如引用旧影音社交清单，请同步更新。已有多个模块匹配相同域名时，按连接日志核对模块顺序。

增删域名或 IP 后，在「规则集 URL」刷新资源，再使用或编译当前配置。模块有改动时，更新模块后重新应用配置。

## Clash Verge Rev / Clash Party

两款客户端使用同一份 [override.js](mihomo/override.js)。两端都能在 `main(config)` 中写入 Mihomo 路由规则，包含可选的进程规则。共用脚本使用两端兼容的 JavaScript 和 Mihomo 配置字段。本项目当前按域名和 IP 分流。 [Verge 自定义脚本](https://www.clashverge.dev/guide/script.html) · [Party 脚本入口](https://github.com/mihomo-party-org/clash-party/blob/main/src/main/core/factory.ts)

```text
https://raw.githubusercontent.com/JIAQI23333/proxy-routing-rules/main/mihomo/override.js
```

### Clash Verge Rev 导入或升级

1. 打开新版 `override.js` 并复制全文。升级前记下各组已固定的节点。
2. 在「订阅」中右键当前订阅，打开「扩展脚本」，粘贴脚本全文并保存。若扩展中还有其他自定义逻辑，先备份，再将新版项目逻辑与这些自定义逻辑合并到同一个 `main(config)`。
3. 切换到「规则」模式，在「代理」页确认五个业务组。如果界面未刷新，回到「订阅」点「重新激活订阅」。改名后，在对应的新组里重新选择之前固定的节点。 [Verge 扩展文档](https://www.clashverge.dev/guide/extend.html) · [保存与重新应用](https://github.com/clash-verge-rev/clash-verge-rev/blob/v2.5.10/src/pages/profiles.tsx)
4. 在「规则 → 规则集合」核对六个以 `prr-` 开头的规则集。Mihomo 每 `86400` 秒刷新六份 `.list`。增删清单中的域名或 IP 后，可点「更新全部」立即拉取。策略组、默认地区或规则顺序改动时，重复第 2 步更新本地脚本。 [Verge 规则集合界面](https://github.com/clash-verge-rev/clash-verge-rev/blob/v2.5.10/src/components/rule/provider-button.tsx)

### Clash Party 导入或升级

在「覆写」导入远程 JS，或新建 JavaScript 覆写并粘贴全文。将覆写关联到当前订阅，保存后重新应用。升级时刷新已导入的远程覆写，或用新版脚本替换粘贴的内容。

### 选择地区自动测速或手选节点

在「代理」页展开业务组。选择「香港自动测速」「台湾自动测速」或「美国自动测速」，由相应地区自动组选择节点。各业务组共享地区测速结果，仍可独立选不同地区。Verge 隐藏地区测速组的独立卡片。表中所列地区的具体节点也显示在业务组中，可先测速再点选节点固定。重新选择地区自动测速即可恢复自动。 [Mihomo 自动测速组](https://wiki.metacubex.one/config/proxy-groups/url-test/) · [Verge 代理页实现](https://github.com/clash-verge-rev/clash-verge-rev/blob/v2.5.10/src/components/proxy/use-render-list.ts)

手动和自动候选都按节点名称中的地区名、英文缩写或旗帜筛选。使用 `proxy-providers` 时，由各提供者执行健康检查。地区自动组没有候选节点时使用 `REJECT`，可以在业务组内改选有可用节点的选项。

脚本把本项目的六条 `RULE-SET` 放到原规则前面，其中 `prr-booth` 固定为 `DIRECT` 并优先匹配，不创建新代理组。`prr-instagram-x` 对应 `影音社交`，`prr-github` 对应 `GitHub`。自定义规则或组若引用了旧组名或旧的独立社交规则集，请同步更新。其他覆写若在之后重写规则或代理组，需核对执行顺序。Verge 可在「订阅」点「查看运行时订阅」，核对最终生成的规则和策略组。订阅中声明的组或节点若与项目组同名，脚本会保留原配置，并在脚本日志中列出冲突名称。

## 验收与维护

访问 `github.com`、`gemini.google.com`、`aistudio.google.com`、`chatgpt.com`、`instagram.com`、`x.com` 和 `tiktok.com`，在连接日志中确认命中的组及选中的节点。测试前断开旧连接，确保客户端接管被测流量。

除首页外，按实际使用功能逐项验收：

| 服务 | 建议测试 |
| --- | --- |
| Gemini iOS、macOS、Windows 与网页 | 逐端在连接日志检查登录、对话、上传、当前客户端支持的 Live 或屏幕共享及升级。桌面端另检查下载安装包和应用内更新 |
| Antigravity macOS 与 Windows | 在桌面 App 和常用的独立 IDE 检查 OAuth 登录、模型调用和应用内检查更新，确认业务和更新连接命中 `Google` |
| Google 与 YouTube | 检查 AI Studio、Flow、NotebookLM、Google One，以及 YouTube 播放、缩略图和 Gemini 的共享媒体是否匹配 `Google` |
| GPT | 登录、文字对话、上传图片/文件、生成并下载图片、语音对话 |
| GitHub | 打开仓库、拉取代码、下载 Raw 和 Release 文件，核对 `GitHub` 组的节点 |
| Instagram | 动态图片、Reels、Story、私信附件、上传 |
| X | 登录、图片、视频、发帖附件、私信、Spaces |
| TikTok | 视频播放、图片帖、私信贴纸、上传、直播、Shop（账号可用时） |

语音、直播和通话还要求所选节点及客户端能承载相应流量。IP 条目使用 `no-resolve`，在目的 IP 已知时参与匹配。必要时检查节点的 UDP 支持。

TikTok 的出口由 `TikTok` 选择，账号地区、SIM 和定位由客户端和设备各自管理。

增删域名时编辑对应的 `.list`。修改分流映射时同步更新 Shadowrocket 模块和 Clash 脚本。停用时在客户端关闭模块或取消覆写关联，再重新应用原配置。

## 格式与域名参考

- [Mihomo 规则集合格式](https://wiki.metacubex.one/config/rule-providers/)与[代理组配置](https://wiki.metacubex.one/config/proxy-groups/)：`classical` + `text`、`select`、`include-all`、`filter`。
- [Clash Party 官方脚本执行实现](https://github.com/mihomo-party-org/clash-party/blob/main/src/main/core/factory.ts)与[Clash Verge Rev 自定义脚本](https://www.clashverge.dev/guide/script.html)：共用 `main(config)` 入口。
- [Shadowrocket 社区维护手册](https://github.com/LOWERTOP/Shadowrocket/wiki)：策略组、模块、规则资源更新。
- [OpenAI 网络域名说明](https://help.openai.com/en/articles/9247338-network-recommendations-for-chatgpt-errors-on-web-and-apps)：GPT 依赖和语音连接要求。
- [blackmatrix7 服务规则](https://github.com/blackmatrix7/ios_rule_script/tree/master/rule/Clash)及 [v2fly 服务域名](https://github.com/v2fly/domain-list-community/tree/master/data)：扩充来源，精确版本见上文和文件头。

原创客户端配置、说明、Google 和 GitHub 清单采用 MIT。改编的第三方规则按 GPL v2 提供，v2fly 内容保留其 MIT 版权和许可声明。许可文件集中在 `licenses/`，规则来源见各清单文件头。 [MIT License](licenses/LICENSE-MIT) · [GPL v2](licenses/LICENSE-GPL-2.0) · [v2fly MIT 许可](licenses/LICENSE-v2fly-MIT)
