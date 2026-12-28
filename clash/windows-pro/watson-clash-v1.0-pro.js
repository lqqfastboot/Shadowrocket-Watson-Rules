// Watson Clash V1.0 Pro | Clash Verge Rev 订阅扩展脚本
// 本脚本只在客户端本地合成配置，不联网、不读取或上传订阅凭据。
function main(config) {
  const watson = {
  "mode": "rule",
  "log-level": "info",
  "ipv6": false,
  "allow-lan": false,
  "bind-address": "127.0.0.1",
  "unified-delay": true,
  "tcp-concurrent": true,
  "profile": {
    "store-selected": true,
    "store-fake-ip": true
  },
  "dns": {
    "enable": true,
    "ipv6": false,
    "listen": "127.0.0.1:1053",
    "enhanced-mode": "fake-ip",
    "fake-ip-range": "198.18.0.1/16",
    "fake-ip-filter": [
      "*.lan",
      "*.local",
      "localhost",
      "+.home.arpa",
      "localhost.ptlogin2.qq.com",
      "+.msftconnecttest.com",
      "+.msftncsi.com",
      "+.stun.playstation.net",
      "+.srv.nintendo.net",
      "+.xboxlive.com",
      "+.battlenet.com.cn",
      "+.battle.net"
    ],
    "default-nameserver": [
      "223.5.5.5",
      "119.29.29.29"
    ],
    "proxy-server-nameserver": [
      "https://223.5.5.5/dns-query#DIRECT",
      "https://1.12.12.12/dns-query#DIRECT"
    ],
    "direct-nameserver": [
      "https://223.5.5.5/dns-query#DIRECT",
      "https://1.12.12.12/dns-query#DIRECT"
    ],
    "nameserver-policy": {
      "geosite:cn,private": [
        "https://223.5.5.5/dns-query#DIRECT",
        "https://1.12.12.12/dns-query#DIRECT"
      ],
      "+.openai.com": [
        "https://1.1.1.1/dns-query#W-OpenAI"
      ],
      "+.chatgpt.com": [
        "https://1.1.1.1/dns-query#W-OpenAI"
      ],
      "+.anthropic.com": [
        "https://1.1.1.1/dns-query#W-Claude"
      ],
      "+.claude.ai": [
        "https://1.1.1.1/dns-query#W-Claude"
      ],
      "+.x.com": [
        "https://1.1.1.1/dns-query#W-X"
      ],
      "+.twitter.com": [
        "https://1.1.1.1/dns-query#W-X"
      ],
      "+.tiktok.com": [
        "https://1.1.1.1/dns-query#W-TikTok"
      ]
    },
    "nameserver": [
      "https://1.1.1.1/dns-query#W-Overseas",
      "https://8.8.8.8/dns-query#W-Overseas"
    ]
  },
  "proxy-groups": [
    {
      "name": "W-Fixed",
      "type": "select",
      "proxies": [
        "REJECT",
        "W-Tampa",
        "W-US",
        "W-Sweden",
        "W-Vietnam",
        "W-HongKong",
        "W-Japan",
        "W-Taiwan",
        "W-Singapore"
      ],
      "include-all": true,
      "empty-fallback": "REJECT",
      "exclude-filter": "(?i)(剩余流量|到期时间|套餐|官网|流量使用|订阅更新)",
      "default-selected": "REJECT",
      "icon": "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Lock.png"
    },
    {
      "name": "W-Overseas",
      "type": "select",
      "proxies": [
        "W-Sweden",
        "W-Vietnam",
        "W-Fixed",
        "W-Auto",
        "W-All",
        "W-Tampa",
        "W-HongKong",
        "W-Japan",
        "W-Taiwan",
        "W-Singapore",
        "W-US"
      ],
      "icon": "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Global.png"
    },
    {
      "name": "W-OpenAI",
      "type": "select",
      "proxies": [
        "W-Fixed",
        "W-US",
        "W-Sweden",
        "W-Vietnam",
        "W-All"
      ],
      "icon": "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/ChatGPT.png"
    },
    {
      "name": "W-Claude",
      "type": "select",
      "proxies": [
        "W-Fixed",
        "W-US",
        "W-Sweden",
        "W-Vietnam",
        "W-All"
      ],
      "icon": "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Claude.png"
    },
    {
      "name": "W-Gemini",
      "type": "select",
      "proxies": [
        "W-Fixed",
        "W-US",
        "W-Sweden",
        "W-Vietnam",
        "W-All"
      ],
      "icon": "https://cdn.jsdelivr.net/gh/homarr-labs/dashboard-icons/png/google-gemini.png"
    },
    {
      "name": "W-X",
      "type": "select",
      "proxies": [
        "W-Fixed",
        "W-US",
        "W-Sweden",
        "W-Vietnam",
        "W-All"
      ],
      "icon": "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/X.png"
    },
    {
      "name": "W-TikTok",
      "type": "select",
      "proxies": [
        "W-Fixed",
        "W-US",
        "W-Sweden",
        "W-Vietnam",
        "W-All"
      ],
      "icon": "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/TikTok.png"
    },
    {
      "name": "W-Meta",
      "type": "select",
      "proxies": [
        "W-Fixed",
        "W-US",
        "W-Sweden",
        "W-Vietnam",
        "W-All"
      ],
      "icon": "https://raw.githubusercontent.com/kiki-rgb-00/kiki/refs/heads/main/Ti/Meta.png"
    },
    {
      "name": "W-Cindy",
      "type": "select",
      "proxies": [
        "W-Fixed",
        "W-US",
        "W-Sweden",
        "W-Vietnam",
        "W-All"
      ],
      "icon": "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Bot.png"
    },
    {
      "name": "W-Developer",
      "type": "select",
      "proxies": [
        "W-Fixed",
        "W-US",
        "W-Sweden",
        "W-Vietnam",
        "W-All"
      ],
      "icon": "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/GitHub.png"
    },
    {
      "name": "W-Microsoft",
      "type": "select",
      "proxies": [
        "W-Fixed",
        "W-US",
        "W-Sweden",
        "W-Vietnam",
        "W-All"
      ],
      "icon": "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Microsoft.png"
    },
    {
      "name": "W-Apple",
      "type": "select",
      "proxies": [
        "W-Fixed",
        "W-US",
        "W-Sweden",
        "W-Vietnam",
        "W-All"
      ],
      "icon": "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Apple_2.png"
    },
    {
      "name": "W-Apple 智能与中文 Siri 分流",
      "type": "select",
      "proxies": [
        "W-Fixed",
        "W-US",
        "W-Sweden",
        "W-Vietnam",
        "W-All"
      ],
      "icon": "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Apple_Intelligence.png"
    },
    {
      "name": "W-YouTube",
      "type": "select",
      "proxies": [
        "W-Overseas",
        "W-Fixed",
        "W-Sweden",
        "W-Vietnam",
        "W-Auto",
        "W-All"
      ],
      "icon": "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/YouTube.png"
    },
    {
      "name": "W-Google",
      "type": "select",
      "proxies": [
        "W-Overseas",
        "W-Fixed",
        "W-Sweden",
        "W-Vietnam",
        "W-All"
      ],
      "icon": "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Google.png"
    },
    {
      "name": "W-International-Media",
      "type": "select",
      "proxies": [
        "W-Overseas",
        "W-Auto",
        "W-Fixed",
        "W-Sweden",
        "W-Vietnam",
        "W-All"
      ],
      "icon": "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/ForeignMedia.png"
    },
    {
      "name": "W-Telegram",
      "type": "select",
      "proxies": [
        "W-Overseas",
        "W-Fixed",
        "W-Sweden",
        "W-Vietnam",
        "W-All"
      ],
      "icon": "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Telegram.png"
    },
    {
      "name": "W-Wise",
      "type": "select",
      "proxies": [
        "W-Sweden",
        "W-Fixed",
        "W-Vietnam",
        "W-US"
      ],
      "icon": "https://raw.githubusercontent.com/simple-icons/simple-icons/develop/icons/wise.svg"
    },
    {
      "name": "W-IBKR",
      "type": "select",
      "proxies": [
        "W-US",
        "W-US-Other"
      ],
      "icon": "https://raw.githubusercontent.com/lucide-icons/lucide/main/icons/chart-candlestick.svg"
    },
    {
      "name": "W-PayPal",
      "type": "select",
      "proxies": [
        "W-US",
        "W-US-Other"
      ],
      "icon": "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/PayPal.png"
    },
    {
      "name": "W-Apple-Downloads",
      "type": "select",
      "proxies": [
        "DIRECT",
        "W-Apple"
      ],
      "icon": "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Apple_Update.png"
    },
    {
      "name": "W-AdBlock",
      "type": "select",
      "proxies": [
        "PASS",
        "REJECT"
      ],
      "icon": "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Reject.png"
    },
    {
      "name": "W-WebRTC",
      "type": "select",
      "proxies": [
        "PASS",
        "REJECT"
      ],
      "icon": "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Filter.png"
    },
    {
      "name": "W-US",
      "type": "select",
      "include-all": true,
      "filter": "(?i)(美国|United States|USA|\\bUS\\b|🇺🇸|Tampa|Florida|Los Angeles|New York|Seattle|San Jose|坦帕|洛杉矶|纽约)",
      "empty-fallback": "REJECT",
      "icon": "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/United_States.png"
    },
    {
      "name": "W-US-Other",
      "type": "select",
      "include-all": true,
      "filter": "(?i)(美国|United States|USA|\\bUS\\b|🇺🇸|Florida|Los Angeles|New York|Seattle|San Jose|洛杉矶|纽约)",
      "empty-fallback": "REJECT",
      "exclude-filter": "(?i)(Tampa|坦帕)",
      "icon": "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/United_States_Map.png"
    },
    {
      "name": "W-Tampa",
      "type": "select",
      "include-all": true,
      "filter": "(?i)(Tampa|坦帕)",
      "empty-fallback": "REJECT",
      "icon": "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/US.png"
    },
    {
      "name": "W-Sweden",
      "type": "select",
      "include-all": true,
      "filter": "(?i)(瑞典|Sweden|Stockholm|斯德哥尔摩|🇸🇪)",
      "empty-fallback": "REJECT",
      "icon": "https://raw.githubusercontent.com/hampusborgos/country-flags/main/svg/se.svg"
    },
    {
      "name": "W-Vietnam",
      "type": "select",
      "include-all": true,
      "filter": "(?i)(越南|Vietnam|Ho Chi Minh|HCM|\\bVN\\b|🇻🇳)",
      "empty-fallback": "REJECT",
      "icon": "https://raw.githubusercontent.com/hampusborgos/country-flags/main/svg/vn.svg"
    },
    {
      "name": "W-HongKong",
      "type": "select",
      "include-all": true,
      "filter": "(?i)(香港|Hong Kong|HongKong|\\bHK\\b|🇭🇰)",
      "empty-fallback": "REJECT",
      "icon": "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Hong_Kong.png"
    },
    {
      "name": "W-Japan",
      "type": "select",
      "include-all": true,
      "filter": "(?i)(日本|Japan|Tokyo|东京|\\bJP\\b|🇯🇵)",
      "empty-fallback": "REJECT",
      "icon": "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Japan.png"
    },
    {
      "name": "W-Taiwan",
      "type": "select",
      "include-all": true,
      "filter": "(?i)(台湾|臺灣|Taiwan|\\bTW\\b|🇹🇼)",
      "empty-fallback": "REJECT",
      "icon": "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Taiwan.png"
    },
    {
      "name": "W-Singapore",
      "type": "select",
      "include-all": true,
      "filter": "(?i)(新加坡|狮城|Singapore|\\bSG\\b|🇸🇬)",
      "empty-fallback": "REJECT",
      "icon": "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Singapore.png"
    },
    {
      "name": "W-All",
      "type": "select",
      "include-all": true,
      "empty-fallback": "REJECT",
      "exclude-filter": "(?i)(剩余流量|到期时间|套餐|官网|流量使用|订阅更新)",
      "icon": "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Server.png"
    },
    {
      "name": "W-Auto",
      "type": "url-test",
      "include-all": true,
      "empty-fallback": "REJECT",
      "exclude-filter": "(?i)(剩余流量|到期时间|套餐|官网|流量使用|订阅更新)",
      "url": "https://www.gstatic.com/generate_204",
      "interval": 600,
      "tolerance": 80,
      "lazy": true,
      "icon": "https://raw.githubusercontent.com/Koolson/Qure/master/IconSet/Color/Auto.png"
    }
  ],
  "rules": [
    "IP-CIDR,100.64.0.0/10,DIRECT,no-resolve",
    "DOMAIN,localhost,DIRECT",
    "DOMAIN-SUFFIX,lan,DIRECT",
    "DOMAIN-SUFFIX,home.arpa,DIRECT",
    "IP-CIDR,192.168.0.0/16,DIRECT,no-resolve",
    "IP-CIDR,10.0.0.0/8,DIRECT,no-resolve",
    "IP-CIDR,172.16.0.0/12,DIRECT,no-resolve",
    "IP-CIDR,127.0.0.0/8,DIRECT,no-resolve",
    "IP-CIDR,169.254.0.0/16,DIRECT,no-resolve",
    "IP-CIDR,224.0.0.0/4,DIRECT,no-resolve",
    "IP-CIDR6,::1/128,DIRECT,no-resolve",
    "IP-CIDR6,fc00::/7,DIRECT,no-resolve",
    "IP-CIDR6,fe80::/10,DIRECT,no-resolve",
    "IP-CIDR6,ff02::/16,DIRECT,no-resolve",
    "DOMAIN-SUFFIX,local,DIRECT",
    "AND,((NETWORK,UDP),(DST-PORT,3478)),W-WebRTC",
    "AND,((NETWORK,UDP),(DST-PORT,19302)),W-WebRTC",
    "AND,((NETWORK,UDP),(DST-PORT,5349)),W-WebRTC",
    "DOMAIN-SUFFIX,wczhsw.com,DIRECT",
    "DOMAIN-SUFFIX,game.qq.com,DIRECT",
    "DOMAIN-SUFFIX,qqgame.qq.com,DIRECT",
    "DOMAIN-SUFFIX,ieg.com,DIRECT",
    "DOMAIN-SUFFIX,gtimg.cn,DIRECT",
    "DOMAIN-SUFFIX,gtimg.com,DIRECT",
    "DOMAIN-SUFFIX,idqqimg.com,DIRECT",
    "DOMAIN-SUFFIX,bilibili.com,DIRECT",
    "DOMAIN-SUFFIX,bilivideo.com,DIRECT",
    "DOMAIN-SUFFIX,biliapi.net,DIRECT",
    "DOMAIN-SUFFIX,hdslb.com,DIRECT",
    "DOMAIN-SUFFIX,biliapi.com,DIRECT",
    "DOMAIN-SUFFIX,appldnld.apple.com,W-Apple-Downloads",
    "DOMAIN-SUFFIX,push.apple.com,DIRECT",
    "DOMAIN-SUFFIX,guzzoni.apple.com,DIRECT",
    "DOMAIN-SUFFIX,siri.apple.com,DIRECT",
    "DOMAIN,dejavu.apple.com,DIRECT",
    "DOMAIN,sequoia.apple.com,DIRECT",
    "DOMAIN-SUFFIX,smoot.apple.com,DIRECT",
    "DOMAIN,gspe1-ssl.ls.apple.com,W-Apple 智能与中文 Siri 分流",
    "DOMAIN,api-siri-prod.apple.com,W-Apple 智能与中文 Siri 分流",
    "DOMAIN-SUFFIX,smp-device-content.apple.com,W-Apple 智能与中文 Siri 分流",
    "DOMAIN-SUFFIX,issuer.apple.com,W-Apple 智能与中文 Siri 分流",
    "DOMAIN-SUFFIX,ropes.apple.com,W-Apple 智能与中文 Siri 分流",
    "DOMAIN,mask-api.icloud.com,W-Apple 智能与中文 Siri 分流",
    "DOMAIN,mask-api.fe2.apple-dns.net,W-Apple 智能与中文 Siri 分流",
    "DOMAIN,mask.icloud.com,W-Apple 智能与中文 Siri 分流",
    "DOMAIN,mask-h2.icloud.com,W-Apple 智能与中文 Siri 分流",
    "DOMAIN,ss-cleanup-proxy-prod.us-east-1m.app.apple.com,W-Apple 智能与中文 Siri 分流",
    "DOMAIN-SUFFIX,app.apple.com,W-Apple 智能与中文 Siri 分流",
    "DOMAIN-SUFFIX,apple-relay.apple.com,W-Apple 智能与中文 Siri 分流",
    "DOMAIN,apple-relay.mask.apple-dns.net,W-Apple 智能与中文 Siri 分流",
    "DOMAIN-SUFFIX,apple-relay.cloudflare.com,W-Apple 智能与中文 Siri 分流",
    "DOMAIN,apple-carry-relay.cloudflare.com,W-Apple 智能与中文 Siri 分流",
    "DOMAIN-SUFFIX,apple-relay.fastly-edge.com,W-Apple 智能与中文 Siri 分流",
    "DOMAIN-SUFFIX,apple-relay.akamaized.net,W-Apple 智能与中文 Siri 分流",
    "DOMAIN-SUFFIX,cp4.cloudflare.com,W-Apple 智能与中文 Siri 分流",
    "DOMAIN-SUFFIX,chat.com,W-OpenAI",
    "DOMAIN-SUFFIX,sora.com,W-OpenAI",
    "DOMAIN-SUFFIX,openai.com.cdn.cloudflare.net,W-OpenAI",
    "DOMAIN,openai-api.arkoselabs.com,W-OpenAI",
    "DOMAIN-SUFFIX,chatgpt.livekit.cloud,W-OpenAI",
    "DOMAIN-SUFFIX,host.livekit.cloud,W-OpenAI",
    "DOMAIN-SUFFIX,turn.livekit.cloud,W-OpenAI",
    "DOMAIN,lens.google.com,W-Gemini",
    "DOMAIN-SUFFIX,gemini.google.com,W-Gemini",
    "DOMAIN,gemini.gstatic.com,W-Gemini",
    "DOMAIN,proactivebackend-pa.googleapis.com,W-Gemini",
    "DOMAIN,robinfrontend-pa.googleapis.com,W-Gemini",
    "DOMAIN-SUFFIX,deepmind.google,W-Gemini",
    "DOMAIN-SUFFIX,claudeusercontent.com,W-Claude",
    "DOMAIN-SUFFIX,douyin.com,DIRECT",
    "DOMAIN-SUFFIX,douyin.cn,DIRECT",
    "DOMAIN-SUFFIX,iesdouyin.com,DIRECT",
    "DOMAIN-SUFFIX,douyinvod.com,DIRECT",
    "DOMAIN-SUFFIX,douyinpic.com,DIRECT",
    "DOMAIN-SUFFIX,douyinstatic.com,DIRECT",
    "DOMAIN-SUFFIX,douyinliving.com,DIRECT",
    "DOMAIN-SUFFIX,douyincdn.com,DIRECT",
    "DOMAIN-SUFFIX,douyinvideo.net,DIRECT",
    "DOMAIN-SUFFIX,amemv.com,DIRECT",
    "DOMAIN-SUFFIX,douyinec.com,DIRECT",
    "DOMAIN-SUFFIX,jinritemai.com,DIRECT",
    "DOMAIN-SUFFIX,temaiapi.com,DIRECT",
    "DOMAIN-SUFFIX,ecombdapi.com,DIRECT",
    "DOMAIN-SUFFIX,ecombdimg.com,DIRECT",
    "DOMAIN-SUFFIX,ecombdstatic.com,DIRECT",
    "DOMAIN-SUFFIX,ecombdvod.com,DIRECT",
    "DOMAIN-SUFFIX,snssdk.com,DIRECT",
    "DOMAIN-SUFFIX,byteimg.com,DIRECT",
    "DOMAIN-SUFFIX,bytegoofy.com,DIRECT",
    "DOMAIN-SUFFIX,pstatp.com,DIRECT",
    "DOMAIN-SUFFIX,bytedns.net,DIRECT",
    "DOMAIN-SUFFIX,bytednsdoc.com,DIRECT",
    "DOMAIN-SUFFIX,bytecdn.cn,DIRECT",
    "DOMAIN-SUFFIX,bytegecko.com,DIRECT",
    "DOMAIN-SUFFIX,chatgptusercontent.com,W-OpenAI",
    "DOMAIN-SUFFIX,openaiapi-site.azureedge.net,W-OpenAI",
    "DOMAIN-SUFFIX,openai.com,W-OpenAI",
    "DOMAIN-SUFFIX,chatgpt.com,W-OpenAI",
    "DOMAIN-SUFFIX,oaistatic.com,W-OpenAI",
    "DOMAIN-SUFFIX,oaiusercontent.com,W-OpenAI",
    "DOMAIN-SUFFIX,ct.sendgrid.net,W-OpenAI",
    "DOMAIN-SUFFIX,intercom.io,W-OpenAI",
    "DOMAIN-SUFFIX,intercomcdn.com,W-OpenAI",
    "DOMAIN-SUFFIX,oaistatsig.com,W-OpenAI",
    "DOMAIN,cdn.openaimerge.com,W-OpenAI",
    "DOMAIN,cdn.workos.com,W-OpenAI",
    "DOMAIN,challenges.cloudflare.com,W-OpenAI",
    "DOMAIN,forwarder.workos.com,W-OpenAI",
    "DOMAIN,frontend-apps-multi-region.workos.com,W-OpenAI",
    "DOMAIN,humb.apple.com,W-OpenAI",
    "DOMAIN,images.workoscdn.com,W-OpenAI",
    "DOMAIN,js.stripe.com,W-OpenAI",
    "DOMAIN,o207216.ingest.sentry.io,W-OpenAI",
    "DOMAIN,o33249.ingest.sentry.io,W-OpenAI",
    "DOMAIN,rum.browser-intake-datadoghq.com,W-OpenAI",
    "DOMAIN,setup.workos.com,W-OpenAI",
    "DOMAIN,workos.imgix.net,W-OpenAI",
    "DOMAIN-SUFFIX,interactivebrokers.com,W-IBKR",
    "DOMAIN-SUFFIX,interactivebrokers.ca,W-IBKR",
    "DOMAIN-SUFFIX,interactivebrokers.ie,W-IBKR",
    "DOMAIN-SUFFIX,interactivebrokers.co.uk,W-IBKR",
    "DOMAIN-SUFFIX,interactivebrokers.co.in,W-IBKR",
    "DOMAIN-SUFFIX,interactivebrokers.co.jp,W-IBKR",
    "DOMAIN-SUFFIX,interactivebrokers.com.hk,W-IBKR",
    "DOMAIN-SUFFIX,interactivebrokers.com.sg,W-IBKR",
    "DOMAIN-SUFFIX,interactivebrokers.com.au,W-IBKR",
    "DOMAIN-SUFFIX,ibkr.com,W-IBKR",
    "DOMAIN-SUFFIX,ibkr.com.cn,W-IBKR",
    "DOMAIN-SUFFIX,ibllc.com,W-IBKR",
    "DOMAIN-SUFFIX,ibllc.com.cn,W-IBKR",
    "DOMAIN,auth.cindy.app,W-Cindy",
    "DOMAIN,chat.cindy.app,W-Cindy",
    "DOMAIN,device-link.cindy.app,W-Cindy",
    "DOMAIN,agent-net.cindy.app,W-Cindy",
    "DOMAIN,oauth-broker.cindy.app,W-Cindy",
    "DOMAIN,oss.cindy.app,W-Cindy",
    "DOMAIN,heartbeat.cindy.app,W-Cindy",
    "DOMAIN,webhook.cindy.app,W-Cindy",
    "DOMAIN,model-access.cindy.app,W-Cindy",
    "DOMAIN,llm-api.cindy.app,W-Cindy",
    "DOMAIN,voice.cindy.app,W-Cindy",
    "DOMAIN,github.cindy.app,W-Cindy",
    "DOMAIN,xd-skillhub.cindy.app,W-Cindy",
    "DOMAIN,cindy-skill-hub.cindy.app,W-Cindy",
    "DOMAIN,plugin.cindy.app,W-Cindy",
    "DOMAIN,hotfix.cindy.app,W-Cindy",
    "DOMAIN,mobile-update.cindy.app,W-Cindy",
    "DOMAIN,share.cindy.app,W-Cindy",
    "DOMAIN,telegram-hook.cindy.app,W-Cindy",
    "DOMAIN,x-hook.cindy.app,W-Cindy",
    "DOMAIN,feishu-hook.cindy.app,W-Cindy",
    "DOMAIN,slack-hook.cindy.app,W-Cindy",
    "DOMAIN,gemini.google.com,W-Gemini",
    "DOMAIN,aistudio.google.com,W-Gemini",
    "DOMAIN,ai.google.dev,W-Gemini",
    "DOMAIN,makersuite.google.com,W-Gemini",
    "DOMAIN,alkalimakersuite-pa.clients6.google.com,W-Gemini",
    "DOMAIN,generativelanguage.googleapis.com,W-Gemini",
    "DOMAIN-SUFFIX,claude.ai,W-Claude",
    "DOMAIN-SUFFIX,anthropic.com,W-Claude",
    "DOMAIN-SUFFIX,claude.com,W-Claude",
    "DOMAIN-SUFFIX,npmjs.org,W-Developer",
    "DOMAIN-SUFFIX,pypi.org,W-Developer",
    "DOMAIN-SUFFIX,pythonhosted.org,W-Developer",
    "DOMAIN-SUFFIX,github.com,W-Developer",
    "DOMAIN-SUFFIX,cloudflare.com,W-Developer",
    "DOMAIN-SUFFIX,jsdelivr.net,W-Developer",
    "DOMAIN-SUFFIX,unpkg.com,W-Developer",
    "DOMAIN-SUFFIX,tailwindcss.com,W-Developer",
    "DOMAIN-SUFFIX,jquery.com,W-Developer",
    "DOMAIN-SUFFIX,meta.com,W-Meta",
    "DOMAIN-SUFFIX,facebook.com,W-Meta",
    "DOMAIN-SUFFIX,facebook.net,W-Meta",
    "DOMAIN-SUFFIX,fb.com,W-Meta",
    "DOMAIN-SUFFIX,fb.me,W-Meta",
    "DOMAIN-SUFFIX,fbcdn.net,W-Meta",
    "DOMAIN-SUFFIX,fbcdn.com,W-Meta",
    "DOMAIN-SUFFIX,fbsbx.com,W-Meta",
    "DOMAIN-SUFFIX,messenger.com,W-Meta",
    "DOMAIN-SUFFIX,m.me,W-Meta",
    "DOMAIN-SUFFIX,instagram.com,W-Meta",
    "DOMAIN-SUFFIX,instagram.net,W-Meta",
    "DOMAIN-SUFFIX,cdninstagram.com,W-Meta",
    "DOMAIN-SUFFIX,ig.me,W-Meta",
    "DOMAIN-SUFFIX,threads.com,W-Meta",
    "DOMAIN-SUFFIX,threads.net,W-Meta",
    "DOMAIN-SUFFIX,threadsusercontent.com,W-Meta",
    "DOMAIN-SUFFIX,whatsapp.com,W-Meta",
    "DOMAIN-SUFFIX,whatsapp.net,W-Meta",
    "DOMAIN-SUFFIX,wa.me,W-Meta",
    "DOMAIN-SUFFIX,oculus.com,W-Meta",
    "DOMAIN-SUFFIX,oculuscdn.com,W-Meta",
    "DOMAIN-SUFFIX,meta.ai,W-Meta",
    "DOMAIN-SUFFIX,musemuse.dev,W-Meta",
    "DOMAIN-SUFFIX,paypal.com,W-PayPal",
    "DOMAIN-SUFFIX,paypalobjects.com,W-PayPal",
    "DOMAIN-SUFFIX,tiktok.com,W-TikTok",
    "DOMAIN-SUFFIX,tiktokv.com,W-TikTok",
    "DOMAIN-SUFFIX,tiktokcdn.com,W-TikTok",
    "DOMAIN-SUFFIX,musical.ly,W-TikTok",
    "DOMAIN-SUFFIX,x.com,W-X",
    "DOMAIN-SUFFIX,twitter.com,W-X",
    "DOMAIN-SUFFIX,twimg.com,W-X",
    "DOMAIN-SUFFIX,t.co,W-X",
    "DOMAIN-SUFFIX,tweetdeck.com,W-X",
    "DOMAIN-SUFFIX,twitter.net,W-X",
    "DOMAIN-SUFFIX,twtrdns.net,W-X",
    "DOMAIN-SUFFIX,pscp.tv,W-X",
    "DOMAIN-SUFFIX,periscope.tv,W-X",
    "DOMAIN-SUFFIX,youtube.com,W-YouTube",
    "DOMAIN-SUFFIX,youtu.be,W-YouTube",
    "DOMAIN-SUFFIX,googlevideo.com,W-YouTube",
    "DOMAIN-SUFFIX,ytimg.com,W-YouTube",
    "DOMAIN-SUFFIX,youtube-nocookie.com,W-YouTube",
    "DOMAIN-SUFFIX,netflix.com,W-International-Media",
    "DOMAIN-SUFFIX,nflxvideo.net,W-International-Media",
    "DOMAIN-SUFFIX,nflximg.net,W-International-Media",
    "DOMAIN-SUFFIX,nflxso.net,W-International-Media",
    "DOMAIN-SUFFIX,disneyplus.com,W-International-Media",
    "DOMAIN-SUFFIX,disney-plus.net,W-International-Media",
    "DOMAIN-SUFFIX,bamgrid.com,W-International-Media",
    "DOMAIN-SUFFIX,max.com,W-International-Media",
    "DOMAIN-SUFFIX,hulu.com,W-International-Media",
    "DOMAIN-SUFFIX,spotify.com,W-International-Media",
    "DOMAIN-SUFFIX,wise.com,W-Wise",
    "DOMAIN-SUFFIX,transferwise.com,W-Wise",
    "DOMAIN-SUFFIX,googleapis.com,W-Google",
    "DOMAIN-SUFFIX,gstatic.com,W-Google",
    "DOMAIN-SUFFIX,copilot.microsoft.com,W-OpenAI",
    "DOMAIN-SUFFIX,githubcopilot.com,W-OpenAI",
    "DOMAIN-SUFFIX,microsoft.com,W-Microsoft",
    "DOMAIN-SUFFIX,microsoftonline.com,W-Microsoft",
    "DOMAIN-SUFFIX,microsoft365.com,W-Microsoft",
    "DOMAIN-SUFFIX,office.com,W-Microsoft",
    "DOMAIN-SUFFIX,office365.com,W-Microsoft",
    "DOMAIN-SUFFIX,office.net,W-Microsoft",
    "DOMAIN-SUFFIX,officeapps.live.com,W-Microsoft",
    "DOMAIN-SUFFIX,outlook.com,W-Microsoft",
    "DOMAIN-SUFFIX,outlook.live.com,W-Microsoft",
    "DOMAIN-SUFFIX,hotmail.com,W-Microsoft",
    "DOMAIN-SUFFIX,live.com,W-Microsoft",
    "DOMAIN-SUFFIX,live.net,W-Microsoft",
    "DOMAIN-SUFFIX,onedrive.com,W-Microsoft",
    "DOMAIN-SUFFIX,1drv.com,W-Microsoft",
    "DOMAIN-SUFFIX,sharepoint.com,W-Microsoft",
    "DOMAIN-SUFFIX,sharepointonline.com,W-Microsoft",
    "DOMAIN-SUFFIX,skype.com,W-Microsoft",
    "DOMAIN-SUFFIX,skypeassets.com,W-Microsoft",
    "DOMAIN-SUFFIX,windows.com,W-Microsoft",
    "DOMAIN-SUFFIX,windows.net,W-Microsoft",
    "DOMAIN-SUFFIX,windowsupdate.com,W-Microsoft",
    "DOMAIN-SUFFIX,msftconnecttest.com,W-Microsoft",
    "DOMAIN-SUFFIX,msftncsi.com,W-Microsoft",
    "DOMAIN-SUFFIX,microsoftedge.com,W-Microsoft",
    "DOMAIN-SUFFIX,microsoftusercontent.com,W-Microsoft",
    "DOMAIN-SUFFIX,bing.com,W-Microsoft",
    "DOMAIN-SUFFIX,bing.net,W-Microsoft",
    "DOMAIN-SUFFIX,msn.com,W-Microsoft",
    "DOMAIN-SUFFIX,azure.com,W-Microsoft",
    "DOMAIN-SUFFIX,azure.net,W-Microsoft",
    "DOMAIN-SUFFIX,azureedge.net,W-Microsoft",
    "DOMAIN-SUFFIX,azurewebsites.net,W-Microsoft",
    "DOMAIN-SUFFIX,azurefd.net,W-Microsoft",
    "DOMAIN-SUFFIX,azurestaticapps.net,W-Microsoft",
    "DOMAIN-SUFFIX,visualstudio.com,W-Microsoft",
    "DOMAIN-SUFFIX,vscode.dev,W-Microsoft",
    "DOMAIN-SUFFIX,vscode-cdn.net,W-Microsoft",
    "DOMAIN-SUFFIX,xbox.com,W-Microsoft",
    "DOMAIN-SUFFIX,xboxlive.com,W-Microsoft",
    "DOMAIN-SUFFIX,xboxservices.com,W-Microsoft",
    "DOMAIN-SUFFIX,gamepass.com,W-Microsoft",
    "DOMAIN-SUFFIX,microsoftstore.com,W-Microsoft",
    "DOMAIN-SUFFIX,s-microsoft.com,W-Microsoft",
    "DOMAIN-SUFFIX,msauth.net,W-Microsoft",
    "DOMAIN-SUFFIX,msauthimages.net,W-Microsoft",
    "DOMAIN-SUFFIX,msftauth.net,W-Microsoft",
    "DOMAIN-SUFFIX,msftidentity.com,W-Microsoft",
    "DOMAIN-SUFFIX,microsoftgraph.com,W-Microsoft",
    "DOMAIN-SUFFIX,doubleclick.net,W-AdBlock",
    "DOMAIN-SUFFIX,googleadservices.com,W-AdBlock",
    "DOMAIN-SUFFIX,googlesyndication.com,W-AdBlock",
    "DOMAIN-SUFFIX,app-measurement.com,W-AdBlock",
    "GEOSITE,category-ads-all,W-AdBlock",
    "GEOSITE,tencent,DIRECT",
    "DOMAIN-SUFFIX,alipay.com,DIRECT",
    "DOMAIN-SUFFIX,alipayobjects.com,DIRECT",
    "DOMAIN-SUFFIX,boc.cn,DIRECT",
    "DOMAIN-SUFFIX,bankofchina.com,DIRECT",
    "DOMAIN-SUFFIX,icbc.com.cn,DIRECT",
    "DOMAIN-SUFFIX,ccb.com,DIRECT",
    "DOMAIN-SUFFIX,abchina.com,DIRECT",
    "DOMAIN-SUFFIX,bankcomm.com,DIRECT",
    "DOMAIN-SUFFIX,psbc.com,DIRECT",
    "DOMAIN-SUFFIX,cmbchina.com,DIRECT",
    "DOMAIN-SUFFIX,spdb.com.cn,DIRECT",
    "DOMAIN-SUFFIX,citicbank.com,DIRECT",
    "DOMAIN-SUFFIX,cmbc.com.cn,DIRECT",
    "DOMAIN-SUFFIX,cib.com.cn,DIRECT",
    "DOMAIN-SUFFIX,cebbank.com,DIRECT",
    "DOMAIN-SUFFIX,hxb.com.cn,DIRECT",
    "DOMAIN-SUFFIX,pingan.com,DIRECT",
    "DOMAIN-SUFFIX,pinganbank.com.cn,DIRECT",
    "DOMAIN-SUFFIX,cgbchina.com.cn,DIRECT",
    "DOMAIN-SUFFIX,95516.com,DIRECT",
    "DOMAIN-SUFFIX,unionpay.com,DIRECT",
    "DOMAIN-SUFFIX,unionpayintl.com,DIRECT",
    "DOMAIN-SUFFIX,chinapay.com,DIRECT",
    "DOMAIN-SUFFIX,qianjiapp.com,DIRECT",
    "DOMAIN-SUFFIX,xxoojoke.com,DIRECT",
    "DOMAIN-SUFFIX,litangkj.com,DIRECT",
    "DOMAIN-SUFFIX,qianjibillimage.kodo-accelerate.cn-south-1.qiniucs.com,DIRECT",
    "DOMAIN-SUFFIX,coolapk.com,DIRECT",
    "DOMAIN-SUFFIX,coolapkmarket.com,DIRECT",
    "DOMAIN-SUFFIX,baidu.com,DIRECT",
    "DOMAIN-SUFFIX,baidupcs.com,DIRECT",
    "DOMAIN-SUFFIX,bdstatic.com,DIRECT",
    "DOMAIN-SUFFIX,bcebos.com,DIRECT",
    "DOMAIN-SUFFIX,baidustatic.com,DIRECT",
    "DOMAIN-SUFFIX,baiducontent.com,DIRECT",
    "DOMAIN-SUFFIX,bdimg.com,DIRECT",
    "DOMAIN-SUFFIX,bdydns.com,DIRECT",
    "DOMAIN-SUFFIX,meituan.com,DIRECT",
    "DOMAIN-SUFFIX,meituan.net,DIRECT",
    "DOMAIN-SUFFIX,sankuai.com,DIRECT",
    "DOMAIN-SUFFIX,mtyun.com,DIRECT",
    "DOMAIN-SUFFIX,dianping.com,DIRECT",
    "DOMAIN-SUFFIX,maoyan.com,DIRECT",
    "DOMAIN-SUFFIX,neixin.cn,DIRECT",
    "DOMAIN-SUFFIX,swcdn.apple.com,W-Apple-Downloads",
    "DOMAIN-SUFFIX,swdownload.apple.com,W-Apple-Downloads",
    "DOMAIN-SUFFIX,swscan.apple.com,W-Apple-Downloads",
    "DOMAIN-SUFFIX,updates.cdn-apple.com,W-Apple-Downloads",
    "DOMAIN-SUFFIX,mesu.apple.com,W-Apple-Downloads",
    "DOMAIN-SUFFIX,icloud.com,W-Apple",
    "DOMAIN-SUFFIX,icloud-content.com,W-Apple",
    "GEOSITE,apple,W-Apple",
    "IP-CIDR,17.0.0.0/8,W-Apple,no-resolve",
    "DOMAIN-SUFFIX,perplexity.ai,W-OpenAI",
    "DOMAIN-SUFFIX,llama.com,W-OpenAI",
    "DOMAIN-SUFFIX,grok.com,W-OpenAI",
    "DOMAIN-SUFFIX,x.ai,W-OpenAI",
    "DOMAIN-SUFFIX,cursor.com,W-OpenAI",
    "DOMAIN-SUFFIX,cursor.sh,W-OpenAI",
    "DOMAIN-SUFFIX,poe.com,W-OpenAI",
    "DOMAIN-SUFFIX,character.ai,W-OpenAI",
    "DOMAIN-SUFFIX,manus.im,W-OpenAI",
    "GEOSITE,tiktok,W-TikTok",
    "GEOSITE,youtube,W-YouTube",
    "GEOSITE,google,W-Google",
    "GEOSITE,github,W-Developer",
    "GEOSITE,telegram,W-Telegram",
    "DOMAIN-SUFFIX,cn,DIRECT",
    "GEOSITE,cn,DIRECT",
    "GEOIP,CN,DIRECT,no-resolve",
    "MATCH,W-Overseas"
  ]
};
  const nodes = Array.isArray(config.proxies) ? config.proxies : [];
  const providers = config["proxy-providers"] || {};
  if (!nodes.length && !Object.keys(providers).length) {
    throw new Error("Watson Pro: 请先导入含节点或 proxy-providers 的完整 Mihomo 订阅。");
  }
  const names = new Set(watson["proxy-groups"].map(g=>g.name));
  if (nodes.some(n => names.has(n.name))) {
    throw new Error("Watson Pro: 原订阅存在与 Watson 分组同名的节点，请先重命名。");
  }
  // 原有分组保留为隐藏辅助组，兼容 dialer-proxy / provider 对旧组的引用。
  // 同名 W- 组以本版本为准；原始订阅文件和节点对象不变。
  const previous = (config["proxy-groups"] || []).filter(g => !names.has(g.name)).map(g => ({...g, hidden:true}));
  return {...config, ...watson, profile: {...(config.profile || {}), ...watson.profile}, "proxy-groups": [...watson["proxy-groups"],...previous]};
}
