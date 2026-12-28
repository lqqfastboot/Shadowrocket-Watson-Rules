"""Offline structural checks; does not load Mihomo or download geodata."""
import json
from pathlib import Path
import subprocess
import shutil
import yaml

root = Path(__file__).resolve().parent
class UniqueLoader(yaml.SafeLoader):
    pass
def unique_mapping(loader, node, deep=False):
    loader.flatten_mapping(node)
    pairs = loader.construct_pairs(node, deep=deep)
    out = {}
    for key, value in pairs:
        if key in out:
            raise ValueError(f"duplicate YAML key: {key}")
        out[key] = value
    return out
UniqueLoader.add_constructor(yaml.resolver.BaseResolver.DEFAULT_MAPPING_TAG, unique_mapping)
cfg = yaml.load((root / "watson-clash-v1.0-pro.yaml").read_text(encoding="utf-8-sig"), Loader=UniqueLoader)
groups = {g["name"]: g for g in cfg["proxy-groups"]}
assert len(groups) == len(cfg["proxy-groups"])
assert all(isinstance(g.get("icon"), str) and g["icon"].startswith("https://") for g in groups.values()), "Missing HTTPS group icon"
builtin = {"DIRECT", "REJECT", "PASS"}
for name, group in groups.items():
    for target in group.get("proxies", []):
        assert target in groups or target in builtin, (name, target)
    if group.get("include-all"):
        assert group["empty-fallback"] == "REJECT"
def descend(name, path=()):
    if name not in groups:
        return
    assert name not in path, (name, path)
    for target in groups[name].get("proxies", []):
        descend(target, path + (name,))
for name in groups:
    descend(name)
rules = cfg["rules"]
assert len(rules) == len(set(rules))
for rule in rules:
    fields = rule.split(",")
    target = fields[-2] if fields[-1] == "no-resolve" else fields[-1]
    assert target in groups or target in builtin, (rule, target)
assert rules[-1] == "MATCH,W-Overseas"
assert [g["name"] for g in groups.values() if g["type"] != "select"] == ["W-Auto"]
assert groups["W-Fixed"]["proxies"][0] == "REJECT"
assert groups["W-Fixed"]["default-selected"] == "REJECT"
for g in ("W-X", "W-OpenAI", "W-Claude", "W-Gemini", "W-TikTok", "W-Meta"):
    assert groups[g]["proxies"][0] == "W-Fixed"
    assert "W-Auto" not in groups[g]["proxies"]
assert groups["W-AdBlock"]["proxies"] == ["PASS", "REJECT"]
assert groups["W-WebRTC"]["proxies"] == ["PASS", "REJECT"]
assert cfg["allow-lan"] is False
assert cfg["dns"]["listen"] == "127.0.0.1:1053"
def dns_urls(obj):
    if isinstance(obj, dict):
        for v in obj.values():
            yield from dns_urls(v)
    elif isinstance(obj, list):
        for v in obj:
            yield from dns_urls(v)
    elif isinstance(obj, str) and "#" in obj:
        yield obj
for url in dns_urls(cfg["dns"]):
    assert url.rsplit("#", 1)[1] in groups or url.rsplit("#", 1)[1] in builtin
def first_explicit(domain):
    for rule in rules:
        p = rule.split(",")
        if p[0] == "DOMAIN" and p[1] == domain:
            return p[2]
        if p[0] == "DOMAIN-SUFFIX" and (domain == p[1] or domain.endswith("." + p[1])):
            return p[2]
    return None
for domain, expected in {
    "chatgpt.com":"W-OpenAI", "challenges.cloudflare.com":"W-OpenAI",
    "claude.ai":"W-Claude", "generativelanguage.googleapis.com":"W-Gemini",
    "gemini.google.com":"W-Gemini", "x.com":"W-X", "twimg.com":"W-X",
    "tiktok.com":"W-TikTok", "douyin.com":"DIRECT", "www.jinritemai.com":"DIRECT",
    "studio.youtube.com":"W-YouTube", "googlevideo.com":"W-YouTube",
    "guzzoni.apple.com":"DIRECT", "mask.icloud.com":"W-Apple 智能与中文 Siri 分流",
    "download.windowsupdate.com":"W-Microsoft", "interactivebrokers.com":"W-IBKR",
    "wczhsw.com":"DIRECT", "www.bilibili.com":"DIRECT", "localhost":"DIRECT"
}.items():
    assert first_explicit(domain) == expected, (domain, first_explicit(domain), expected)
assert rules.index("GEOSITE,youtube,W-YouTube") < rules.index("GEOSITE,google,W-Google")
assert rules.index("GEOSITE,cn,DIRECT") < len(rules)-1
node = shutil.which("node")
if not node:
    raise RuntimeError("Node.js is required for script equivalence test")
js_test = """
const fs=require('fs'), vm=require('vm');
const s=fs.readFileSync(process.argv[1],'utf8');
const sandbox={};
vm.createContext(sandbox); vm.runInContext(s,sandbox);
const input={proxies:[{name:'fixture-US',type:'socks5',server:'192.0.2.1',port:1080}], 'proxy-providers':{}, 'proxy-groups':[{name:'original',type:'select',proxies:['fixture-US']}], profile:{'other':true}, rules:['MATCH,original']};
const snapshot=JSON.stringify(input);const out=sandbox.main(input);
if(JSON.stringify(input)!==snapshot) throw Error('input mutated');
if(JSON.stringify(out.proxies)!==JSON.stringify(input.proxies)) throw Error('nodes lost');
if(out['proxy-groups'].at(-1).name!=='original'||!out['proxy-groups'].at(-1).hidden) throw Error('original group lost');
if(out.profile.other!==true) throw Error('profile setting lost');
const again=sandbox.main(out);if(again['proxy-groups'].length!==out['proxy-groups'].length) throw Error('duplicate groups');
const providerOnly={'proxy-providers':{fixture:{type:'file',path:'./fixture.yaml'}}};
if(sandbox.main(providerOnly)['proxy-providers'].fixture.path!=='./fixture.yaml') throw Error('provider lost');
for (const invalid of [{},{proxies:[{name:'W-Fixed'}]}]) {let failed=false;try{sandbox.main(invalid)}catch(e){failed=true}if(!failed)throw Error('missing guard')}
out['proxy-groups']=out['proxy-groups'].slice(0,-1);delete out.proxies;delete out['proxy-providers'];delete out.profile.other;
console.log(JSON.stringify(out));
"""
actual = json.loads(subprocess.check_output([node, "-e", js_test, str(root / "watson-clash-v1.0-pro.js")], encoding="utf-8"))
assert actual == cfg, "YAML / JS mismatch"
print(f"PASS: {len(groups)} groups, {len(rules)} rules; references, cycles, explicit-domain routing, DNS targets, and JS/YAML fixture equivalence.")
