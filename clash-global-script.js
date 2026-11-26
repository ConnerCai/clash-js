// Clash Verge Rev — Global Extend Script
// 修正 OK Cloud 节点地址，替换代理组和路由规则，合并规则提供者。
function main(config) {
  for (const node of config.proxies || []) {
    if (node.server === "sub.cmcuct.com") {
      node.server = "gtm-sg-aerc7haef.gtm123.net";
    }
  }

  const FilterPP = "(?i)(Expire|到期|剩余|Traffic|网址|官网|过期|地址|支持|客服)";
  const FilterHK = "(?i)(🇭🇰|香港|港|hk|hkg|hong ?kong)";
  const FilterTW = "(?i)(🇹🇼|台湾|台|TW|TWN|taiwan|taipei)";
  const FilterSG = "(?i)(🇸🇬|新加坡|狮城|新|SG|SGP|singapore)";
  const FilterJP = "(?i)(🇯🇵|日本|日|JP|JPN|japan|tokyo|osaka)";
  const FilterKR = "(?i)(🇰🇷|韩国|韩|KR|KOR|korea|seoul)";
  const FilterUS = "(?i)(🇺🇸|美国|美|加拿大|US|USA|united ?states|america|los angeles|san jose|silicon valley)";
  const FilterAU = "(?i)(🇦🇺|澳大利亚|澳洲|澳|AU|AUS|australia|sydney|melbourne)";
  const FilterEU = "(?i)(🇪🇺|🇬🇧|英国|英|GBR|UK|united ?kingdom|london|欧洲|欧盟|EU|europe|德国|DE|GER|germany|法兰克福|frankfurt|法国|france|巴黎|paris|荷兰|netherlands|阿姆斯特丹|amsterdam|瑞士|switzerland|苏黎世|zurich|瑞典|sweden|芬兰|finland|挪威|norway|丹麦|denmark|波兰|poland|西班牙|spain|意大利|italy|奥地利|austria|爱尔兰|ireland)";
  const FilterSEA = "(?i)(🇲🇾|马来西亚|马来|MY|MYS|malaysia|吉隆坡|kuala ?lumpur|🇹🇭|泰国|泰|TH|THA|thailand|曼谷|bangkok|🇻🇳|越南|越|VN|VNM|vietnam|胡志明|河内|hanoi|ho ?chi ?minh|🇮🇩|印度尼西亚|印尼|ID|IDN|indonesia|雅加达|jakarta|🇵🇭|菲律宾|菲|PH|PHL|philippines|马尼拉|manila)";
  const BaseUT = {
    "interval": 600,
    "url": "https://www.gstatic.com/generate_204",
    "hidden": false,
    "include-all": true,
    "type": "url-test"
  };
  const SelectUL = {
    "type": "select",
    "include-all": true,
    "exclude-filter": FilterPP,
    "proxies": [
      "狮城自动",
      "台湾自动",
      "香港自动",
      "日本自动",
      "韩国自动",
      "美国自动",
      "澳洲自动",
      "欧洲自动",
      "东南亚自动",
      "DIRECT",
      "REJECT"
    ]
  };
  const SelectSG = {
    "type": "select",
    "include-all": true,
    "exclude-filter": FilterPP,
    "proxies": [
      "狮城自动",
      "默认代理",
      "香港自动",
      "台湾自动",
      "日本自动",
      "韩国自动",
      "美国自动",
      "澳洲自动",
      "欧洲自动",
      "东南亚自动",
      "DIRECT",
      "REJECT"
    ]
  };
  const SelectSL = {
    "type": "select",
    "include-all": true,
    "exclude-filter": FilterPP,
    "proxies": [
      "默认代理",
      "香港自动",
      "台湾自动",
      "狮城自动",
      "日本自动",
      "韩国自动",
      "美国自动",
      "澳洲自动",
      "欧洲自动",
      "东南亚自动",
      "DIRECT",
      "REJECT"
    ]
  };
  const SelectDR = {
    "type": "select",
    "include-all": true,
    "exclude-filter": FilterPP,
    "proxies": [
      "DIRECT",
      "默认代理",
      "香港自动",
      "台湾自动",
      "狮城自动",
      "日本自动",
      "韩国自动",
      "美国自动",
      "澳洲自动",
      "欧洲自动",
      "东南亚自动",
      "REJECT"
    ]
  };
  const BehaviorDN = {
    "type": "http",
    "interval": 86400,
    "proxy": "DIRECT",
    "format": "mrs",
    "behavior": "domain"
  };
  const BehaviorIP = {
    "type": "http",
    "interval": 86400,
    "proxy": "DIRECT",
    "format": "mrs",
    "behavior": "ipcidr"
  };
  const BehaviorCL = {
    "type": "http",
    "interval": 86400,
    "proxy": "DIRECT",
    "format": "yaml",
    "behavior": "classical"
  };
  const groups = [
    { ...SelectUL, "name": "默认代理", "icon": "https://gh-proxy.org/https://raw.githubusercontent.com/0xWans/Qure/master/IconSet/Color/Rocket.png" },
    { ...SelectSL, "name": "GLOBAL", "icon": "https://gh-proxy.org/https://raw.githubusercontent.com/0xWans/Qure/master/IconSet/Color/Global.png" },
    { ...SelectSG, "name": "Claude", "icon": "https://gh-proxy.org/https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/claude-color.png" },
    { ...SelectSG, "name": "Gemini", "icon": "https://gh-proxy.org/https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/gemini-color.png", "url": "https://www.google.com/generate_204" },
    { ...SelectSG, "name": "OpenAI", "icon": "https://gh-proxy.org/https://raw.githubusercontent.com/lobehub/lobe-icons/master/packages/static-png/light/openai.png" },
    { ...SelectDR, "name": "Apple", "icon": "https://gh-proxy.org/https://raw.githubusercontent.com/0xWans/Qure/master/IconSet/Color/Apple.png", "url": "https://www.apple.com/library/test/success.html" },
    { ...SelectSL, "name": "YouTube", "icon": "https://gh-proxy.org/https://raw.githubusercontent.com/0xWans/Qure/master/IconSet/Color/YouTube.png", "url": "https://www.youtube.com/generate_204" },
    { ...SelectSL, "name": "Github", "icon": "https://gh-proxy.org/https://raw.githubusercontent.com/0xWans/Qure/master/IconSet/Color/GitHub.png" },
    { ...SelectSL, "name": "Google", "icon": "https://gh-proxy.org/https://raw.githubusercontent.com/0xWans/Qure/master/IconSet/Color/Google_Search.png", "url": "https://www.google.com/generate_204" },
    { ...SelectDR, "name": "Microsoft", "icon": "https://gh-proxy.org/https://raw.githubusercontent.com/0xWans/Qure/master/IconSet/Color/Microsoft.png", "url": "http://www.msftconnecttest.com/connecttest.txt" },
    { ...SelectDR, "name": "OneDrive", "icon": "https://gh-proxy.org/https://raw.githubusercontent.com/0xWans/Qure/master/IconSet/Color/OneDrive.png" },
    { ...SelectUL, "name": "Steam", "icon": "https://gh-proxy.org/https://raw.githubusercontent.com/0xWans/Qure/master/IconSet/Color/Steam.png" },
    { ...BaseUT, "name": "香港自动", "filter": FilterHK, "exclude-filter": FilterPP, "icon": "https://gh-proxy.org/https://raw.githubusercontent.com/0xWans/Qure/master/IconSet/Color/Hong_Kong.png" },
    { ...BaseUT, "name": "台湾自动", "filter": FilterTW, "exclude-filter": FilterPP, "icon": "https://gh-proxy.org/https://raw.githubusercontent.com/0xWans/Qure/master/IconSet/Color/Taiwan.png" },
    { ...BaseUT, "name": "狮城自动", "filter": FilterSG, "exclude-filter": FilterPP, "icon": "https://gh-proxy.org/https://raw.githubusercontent.com/0xWans/Qure/master/IconSet/Color/Singapore.png" },
    { ...BaseUT, "name": "日本自动", "filter": FilterJP, "exclude-filter": FilterPP, "icon": "https://gh-proxy.org/https://raw.githubusercontent.com/0xWans/Qure/master/IconSet/Color/Japan.png" },
    { ...BaseUT, "name": "韩国自动", "filter": FilterKR, "exclude-filter": FilterPP, "icon": "https://gh-proxy.org/https://raw.githubusercontent.com/0xWans/Qure/master/IconSet/Color/Korea.png" },
    { ...BaseUT, "name": "美国自动", "filter": FilterUS, "exclude-filter": FilterPP, "icon": "https://gh-proxy.org/https://raw.githubusercontent.com/0xWans/Qure/master/IconSet/Color/United_States.png" },
    { ...BaseUT, "name": "澳洲自动", "filter": FilterAU, "exclude-filter": FilterPP, "icon": "https://gh-proxy.org/https://raw.githubusercontent.com/0xWans/Qure/master/IconSet/Color/Australia.png" },
    { ...BaseUT, "name": "欧洲自动", "filter": FilterEU, "exclude-filter": FilterPP, "icon": "https://gh-proxy.org/https://raw.githubusercontent.com/0xWans/Qure/master/IconSet/Color/European_Union.png" },
    { ...BaseUT, "name": "东南亚自动", "filter": FilterSEA, "exclude-filter": FilterPP, "icon": "https://gh-proxy.org/https://raw.githubusercontent.com/0xWans/Qure/master/IconSet/Color/Thailand.png" },
  ];
  const providers = {
    "category-ads-all": { ...BehaviorDN, "url": "https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/category-ads-all.mrs" },
    "Apple": { ...BehaviorDN, "url": "https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/apple@cn.mrs" },
    "China": { ...BehaviorDN, "url": "https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/cn.mrs" },
    "Claude": { ...BehaviorDN, "url": "https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/anthropic.mrs" },
    "Disney": { ...BehaviorDN, "url": "https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/disney.mrs" },
    "Emby": { ...BehaviorDN, "url": "https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/category-emby.mrs" },
    "Gemini": { ...BehaviorDN, "url": "https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/google-gemini.mrs" },
    "Github": { ...BehaviorDN, "url": "https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/github.mrs" },
    "Google": { ...BehaviorDN, "url": "https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/google.mrs" },
    "Lan": { ...BehaviorDN, "url": "https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/private.mrs" },
    "Microsoft": { ...BehaviorDN, "url": "https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/microsoft.mrs" },
    "Netflix": { ...BehaviorDN, "url": "https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/netflix.mrs" },
    "OpenAI": { ...BehaviorDN, "url": "https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/openai.mrs" },
    "OneDrive": { ...BehaviorDN, "url": "https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/onedrive.mrs" },
    "Steam": { ...BehaviorDN, "url": "https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/steam.mrs" },
    "Spotify": { ...BehaviorDN, "url": "https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/spotify.mrs" },
    "TikTok": { ...BehaviorDN, "url": "https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/tiktok.mrs" },
    "WhatsApp": { ...BehaviorDN, "url": "https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/whatsapp.mrs" },
    "Twitter": { ...BehaviorDN, "url": "https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/x.mrs" },
    "Telegram": { ...BehaviorDN, "url": "https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/telegram.mrs" },
    "YouTube": { ...BehaviorDN, "url": "https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geosite/youtube.mrs" },
    "DNSLeak": { ...BehaviorDN, "url": "https://cdn.jsdelivr.net/gh/0xWans/my-backup@main/clash/rules/DNSLeak.mrs" },
    "ChinaIP": { ...BehaviorIP, "url": "https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geoip/cn.mrs" },
    "GoogleIP": { ...BehaviorIP, "url": "https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geoip/google.mrs" },
    "LanIP": { ...BehaviorIP, "url": "https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geoip/private.mrs" },
    "NetflixIP": { ...BehaviorIP, "url": "https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geoip/netflix.mrs" },
    "TwitterIP": { ...BehaviorIP, "url": "https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geoip/twitter.mrs" },
    "TelegramIP": { ...BehaviorIP, "url": "https://cdn.jsdelivr.net/gh/MetaCubeX/meta-rules-dat@meta/geo/geoip/telegram.mrs" },
    "ChinaAPP": { ...BehaviorCL, "url": "https://cdn.jsdelivr.net/gh/0xWans/my-backup@main/clash/rules/Process/ChinaAPP.yaml" },
    "Direct": { ...BehaviorDN, "url": "https://cdn.jsdelivr.net/gh/0xWans/my-backup@main/clash/rules/Direct.mrs" },
    "anti-ad": { "type": "http", "behavior": "domain", "url": "https://anti-ad.net/clash.yaml", "path": "./ruleset/anti-ad.yaml", "interval": 86400 },
  };
  const rules = [
    "RULE-SET,anti-ad,REJECT",
    "RULE-SET,Direct,DIRECT",
    "AND,((DST-PORT,443),(NETWORK,UDP),(NOT,((RULE-SET,ChinaIP))),(NOT,((RULE-SET,China)))),REJECT",
    "DOMAIN-SUFFIX,store.steampowered.com,默认代理",
    "DOMAIN-SUFFIX,microsoftedge.microsoft.com,默认代理",
    "DOMAIN-SUFFIX,spglobal.com,默认代理",
    "DOMAIN-SUFFIX,connerccc.top,DIRECT",
    "DOMAIN-SUFFIX,connercai.top,DIRECT",
    "DOMAIN-SUFFIX,1steam.one,DIRECT",
    "DOMAIN-SUFFIX,macked.app,DIRECT",
    "DOMAIN-SUFFIX,macked.site,DIRECT",
    "DOMAIN-SUFFIX,opencode.ai,DIRECT",
    "DOMAIN-SUFFIX,cmcuct.com,DIRECT",
    "DOMAIN-SUFFIX,2666777.xyz,DIRECT",
    "DOMAIN-SUFFIX,gh-proxy.com,DIRECT",
    "DOMAIN-SUFFIX,gh-proxy.org,DIRECT",
    "DOMAIN-SUFFIX,ghfast.top,DIRECT",
    "DOMAIN-SUFFIX,ghfile.geekertao.top,DIRECT",
    "DOMAIN-SUFFIX,gh.china.com,DIRECT",
    "DOMAIN-SUFFIX,gh.monlor.com,DIRECT",
    "DOMAIN-SUFFIX,gh.jasonzeng.dev,DIRECT",
    "DOMAIN-SUFFIX,ghproxy.monkeyray.net,DIRECT",
    "DOMAIN-SUFFIX,github.ednovas.xyz,DIRECT",
    "DOMAIN-SUFFIX,gh.nxnow.top,DIRECT",
    "DOMAIN-SUFFIX,ghproxy.cxkpro.top,DIRECT",
    "DOMAIN-SUFFIX,fastgit.cc,DIRECT",
    "DOMAIN-SUFFIX,gh.zwy.one,DIRECT",
    "DOMAIN-SUFFIX,gitproxy.mrhjx.cn,DIRECT",
    "DOMAIN-SUFFIX,github.boki.moe,DIRECT",
    "DOMAIN-SUFFIX,gh.xxooo.cf,DIRECT",
    "DOMAIN-SUFFIX,gh.lkk.cc,DIRECT",
    "DOMAIN-SUFFIX,wget.la,DIRECT",
    "DOMAIN-SUFFIX,gh.ddlc.top,DIRECT",
    "IP-CIDR,100.64.0.0/10,DIRECT,no-resolve",
    "DOMAIN-SUFFIX,tailscale.com,DIRECT",
    "DOMAIN-SUFFIX,ts.net,DIRECT",
    "IP-CIDR,127.0.0.0/8,DIRECT,no-resolve",
    "IP-CIDR,192.168.0.0/16,DIRECT,no-resolve",
    "IP-CIDR,10.0.0.0/8,DIRECT,no-resolve",
    "RULE-SET,ChinaAPP,DIRECT",
    "RULE-SET,category-ads-all,REJECT",
    "RULE-SET,YouTube,YouTube",
    "RULE-SET,Github,Github",
    "RULE-SET,OpenAI,OpenAI",
    "RULE-SET,Gemini,Gemini",
    "RULE-SET,Google,Google",
    "RULE-SET,Apple,Apple",
    "RULE-SET,Claude,Claude",
    "RULE-SET,OneDrive,OneDrive",
    "RULE-SET,Microsoft,Microsoft",
    "RULE-SET,Steam,Steam",
    "RULE-SET,Lan,DIRECT",
    "RULE-SET,China,DIRECT",
    "RULE-SET,LanIP,DIRECT,no-resolve",
    "RULE-SET,ChinaIP,DIRECT",
    "RULE-SET,GoogleIP,Google,no-resolve",
    "MATCH,默认代理",
  ];
  config["proxy-groups"] = groups;
  config["rule-providers"] = { ...(config["rule-providers"] || {}), ...providers };
  config.rules = rules;
  return config;
}
