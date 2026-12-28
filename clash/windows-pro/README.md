# Watson Clash V1.0 Pro — Windows

发布日期：2026-12-28  
适用：Windows Clash Verge Rev / 较新的 Mihomo 内核。独立目录，与原 Shadowrocket、iOS Clash 文件互不覆盖。

## 推荐安装（订阅扩展脚本）

1. 在 Clash Verge Rev 导入并启用你原来的 **完整 Mihomo/Clash 节点订阅**，确认原配置正常。备份原订阅与扩展设置。
2. 打开 [watson-clash-v1.0-pro.js](watson-clash-v1.0-pro.js) 的 Raw 页面，复制全部代码。
3. 在订阅页面对目标订阅使用「扩展脚本」（不同客户端版本菜单名称可能不同），粘贴并保存。优先使用订阅级扩展，避免影响其他订阅；不要同时应用本目录的 YAML 版本。
4. 将模式设为规则模式；打开代理组，在 **W-Fixed** 手动选择一个真实、稳定的节点。首次默认 REJECT，未选节点时关键服务会主动停止连接而不是回退直连。
5. 在 **W-Overseas** 选择瑞典、越南、固定出口或普通自动测速。默认瑞典；若地区组为空，请手动选择 W-Fixed 或其他有效组。再检查需要独立配置的服务组。
6. 检查连接日志及 DNS、出口 IP，确认后再用于日常业务。需要回退时关闭此订阅扩展脚本并重新应用原订阅。

官方操作参考：[扩展配置与脚本](https://www.clashverge.dev/guide/extend.html)、[自定义脚本](https://www.clashverge.dev/guide/script.html)。

## 文件

- [watson-clash-v1.0-pro.js](watson-clash-v1.0-pro.js) — 推荐的订阅扩展脚本；保留原始 proxies、proxy-providers、rule-providers 与非同名旧分组（隐藏），替换最终合成的规则、策略组及指定基础/DNS 参数。
- [watson-clash-v1.0-pro.yaml](watson-clash-v1.0-pro.yaml) — 等价的配置覆写模板，适合可覆盖完整 groups/rules/dns 的合并方式。**不是完整节点订阅，不能直接作为空白订阅启用**。若订阅的拨号代理或 provider 依赖原分组，推荐 JS。
- [validate.py](validate.py) — 离线静态校验（Python 3 + PyYAML；JS 等价检查需要 Node.js）。

Raw 地址（用于复制/下载，而不是直接导入无节点订阅）：

- JS: https://raw.githubusercontent.com/lqqfastboot/Shadowrocket-Watson-Rules/main/clash/windows-pro/watson-clash-v1.0-pro.js
- YAML: https://raw.githubusercontent.com/lqqfastboot/Shadowrocket-Watson-Rules/main/clash/windows-pro/watson-clash-v1.0-pro.yaml

## 分组图标

34 个策略组均设置 HTTPS `icon`，采用 Qure 彩色图标体系，辅以既有服务图标、国旗及通用图表图标。客户端需支持图标显示且能访问图标 CDN / GitHub Raw；部分 SVG 在旧版客户端可能无法显示，但不影响分流。更新脚本后需重新应用订阅。图标更新不改变分组名称或规则。

来源：[Qure](https://github.com/Koolson/Qure)、[Dashboard Icons](https://github.com/homarr-labs/dashboard-icons)、[kiki](https://github.com/kiki-rgb-00/kiki)、[country-flags](https://github.com/hampusborgos/country-flags)、[Simple Icons](https://github.com/simple-icons/simple-icons)、[Lucide](https://github.com/lucide-icons/lucide)。

## 策略设计

| 策略 | 默认 | 说明 |
|---|---|---|
| W-Fixed | REJECT，首次手动选实际节点 | 无测速自动切换；建议直接选具体节点，不选中间组。|
| W-OpenAI / W-Claude / W-Gemini | W-Fixed | 独立选择，默认共同固定出口。|
| W-X / W-TikTok / W-Meta | W-Fixed | 各自独立，避免走自动测速组。|
| W-Microsoft / W-Developer / W-Cindy | W-Fixed | 保留已有服务专属分流。|
| W-YouTube / W-Google / W-International-Media / W-Telegram | W-Overseas | 默认瑞典，越南或其他地区手动可选。YouTube 优先于 Google 泛规则。|
| W-Apple 智能与中文 Siri 分流 | W-Fixed | Siri 核心直连，Apple 智能指定服务单独选择。|
| W-Apple / W-Apple-Downloads | W-Fixed / DIRECT | Apple 泛服务及下载更新分开。|
| W-IBKR / W-PayPal | W-US | 手动美国地区组，不自动跨国。|
| W-Wise | W-Sweden | 手动回退其他地区。|
| W-Auto | url-test | 600 秒、80ms 容差，仅主动选择普通业务自动组时使用。|
| W-AdBlock / W-WebRTC | PASS | 默认关闭；需要时手动切换 REJECT，避免初装误伤。|

地区组按节点名称筛选（美国、坦帕、美国其他、瑞典、越南、香港、日本、台湾、新加坡）；名称不等于实际出口。空组设置 REJECT，固定组额外设置默认 REJECT；选中节点被订阅移除时其他 select 组仍可能重新选首项，运营前检查实际出口。相同名称的节点若其服务器地址被供应商更新，也可能改变公网 IP。配置不能保证住宅 IP、账号状态或平台可用性。

## DNS / 隐私

- Fake-IP、IPv4 优先；监听 127.0.0.1:1053、关闭 LAN 共享；客户端若覆写端口/设置，以最终运行配置为准。
- 国内及代理节点引导解析使用指定直连 DNS；海外默认 DoH 经 W-Overseas，部分 AI/X/TikTok 核心域名的 DoH 通过对应服务组。
- 引导 DNS 使用明确 IPv4 地址，初始默认 DNS 有明文引导查询，直连 DNS 也并不匿名；避免将 DNS 配置解释为零泄漏保证。
- TUN、系统代理、DNS 劫持、浏览器 Secure DNS 等由客户端/系统控制，本扩展不会强制开启 TUN 或覆盖端口、控制器密钥。
- 允许用户选择阻断部分 STUN 常用 UDP 端口（3478/19302/5349）；不是完整 WebRTC 防泄漏方案，可能影响语音视频通话。默认 PASS。
- GEOSITE/GEOIP 使用内核现有地理数据资源；需确保 geosite.dat/Country.mmdb 等可用且包含对应分类。广告分类默认 PASS，启用后可能误拦截。
- 国内抖音、电商、B 站、王者荣耀显式优先直连；共享域名仍可能产生跨应用重叠。语音、直播、登录、媒体 CDN 请实际核对。Google/YouTube 创作者登录等共享域名建议保持同一个稳定出口。

## 验收

```powershell
python -m pip install pyyaml
python validate.py
```

可在实际客户端生成的完整配置上测试（不是无节点模板）：

```powershell
mihomo -t -f "实际合成配置.yaml"
```

检查：ChatGPT、Claude、Gemini、X、TikTok、YouTube 登录及上传、国内抖音/微信/哔哩哔哩、DNS 与出口 IP、空组与节点失效场景。首次不要批量修改账号或同时打开其他 VPN。静态验证不代表运行时或网络连通性验证。

## 架构参考

- 本仓库 V3.1 轻量规则库与既有服务偏好。
- 墨鱼配置的国家分组、手动切换与自动测速设计思路：[ddgksf2013/Profile](https://github.com/ddgksf2013/Profile)。
- [Mihomo 文档](https://wiki.metacubex.one/config/)。
