# Watson Clash V1.0 Pro — iOS 图标兼容版

发布日期：2026-12-28。独立目录，不修改 Windows Pro、Shadowrocket 及既有 iOS 配置。

## 选择一个版本

- [watson-clash-v1.0-pro-ios.yaml](watson-clash-v1.0-pro-ios.yaml)：标准图标版，原 W- 策略组名称不变，使用分块 YAML 与 HTTPS 图标；Qure 资源优先走 jsDelivr CDN，瑞典与越南使用 PNG 旗帜。
- [watson-clash-v1.0-pro-ios-emoji.yaml](watson-clash-v1.0-pro-ios-emoji.yaml)：图标兼容版，在同样的 icon 字段之外，为所有组名称加入 Emoji 或文本符号，避免仅依赖远程图标渲染。如果客户端忽略 icon 字段或下载失败，名称仍有视觉区分。由于组名变化，需要重新选择节点；已同步修改全部策略组引用与规则目标。

两个版本均是 **策略组与规则覆写模板**，必须与现有 Mihomo 订阅合并，不含节点、凭据、DNS、TUN 或 Windows 端口配置。不要同时启用两个版本，不要覆盖完整节点订阅。首次 W-Fixed 默认 REJECT，请选实际节点。旧版内核如不支持 PASS、GEOSITE 或 include-all 等配置，需根据具体客户端另行适配。

## 在 iPhone 上应用

1. 保留现有正常的节点订阅并备份配置。
2. 在支持规则覆写/合并的客户端中添加其中一个 Raw 链接。
3. 更新覆写，重新应用当前订阅，打开代理分组页检查。
4. 若标准图标版仍显示默认图标，使用 Emoji 兼容版；它不依赖图标资源下载就能显示名称符号。
5. Emoji 版需重新手动选择 W-Fixed 和其他策略；不要理解为自动固定真实公网 IP。
6. 若仍异常，请提供客户端的完整名称、版本以及真实代理组页面截图（不要展示订阅 token 或节点凭据）。

## Raw 链接

- 标准图标：https://raw.githubusercontent.com/lqqfastboot/Shadowrocket-Watson-Rules/main/clash/ios-pro/watson-clash-v1.0-pro-ios.yaml
- Emoji 兼容：https://raw.githubusercontent.com/lqqfastboot/Shadowrocket-Watson-Rules/main/clash/ios-pro/watson-clash-v1.0-pro-ios-emoji.yaml

## 验证与来源

34 个组、355 条规则与 Windows Pro 保持路由等价；无 DNS、TUN、系统代理修改。每组均有 icon 字段。实际图标加载依赖客户端支持及网络，Emoji 字形依赖系统字体。未经 iPhone 实机验证。

图标来源：Qure、Dashboard Icons、kiki、Flagcdn、Simple Icons、Lucide。原图标链接仍需客户端可达。
