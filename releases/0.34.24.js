(()=>{const guide = "文中氣泡 · CSS 主題製作指南\n把下面整段交給 AI，最後加上你想要的風格。\n\n請為 SillyTavern 文中氣泡製作一份 UTF-8 JSON 檔，只輸出合法 JSON，不要 Markdown、HTML 或 JavaScript。格式如下，css 是一個 JSON 字串。檔案小於 64 KiB，CSS 最多 48000 字元。沿用這個 format。\n{\"format\":\"bubble-v1\",\"css\":\".msg{background:#fff4eb;color:#38251f;border:1px solid #c9997d;border-radius:18px 18px 18px 4px}.right .msg{background:#49352e;color:#fff5db;border-radius:18px 18px 4px 18px}.msg::after{content:'✦';color:#c39353;margin-left:5px}\"}\n\n每條 CSS 選擇器必須以 . 開頭。腳本會自動限定在 Custom 的 Shadow DOM。每個訊息的結構是 .line > .avatar 和 .line > .msg，右側為 .line.right，連續發言有 .same。頭像可能隱藏。氣泡內可用 .name、time、time b、blockquote、.voice、.wave span、.trans、.media。系統行用 .day。可用 .msg.kind-location a、.map-tile、.kind-contact、.kind-image、.kind-sticker、.kind-deleted、.kind-missed_call、.kind-call、.kind-video_call、.kind-reply、.kind-transfer、.kind-file、.kind-voice。\n支援漸層、多重陰影、文字陰影、邊框、圓角、:before、:after、Unicode 花紋、系統字型及 clamp()。覆蓋既有顏色可用 !important。請同時設計左右兩側，保留時間、語音按鈕和長文換行，兼容手機。使用百分比和 max-width，避免遮擋正文。禁止外部資源、url、image、@ 規則、CSS 註解、反斜線、巢狀規則、:host、fixed 或 sticky。勿使用不受信任的主題。\n可選欄位 incoming、out、leftInk、rightInk、edge 為六位 HEX，size 12–24、gap 和 curve 0–24、stroke 0–4 均為整數，font 可用 sans、serif、script、kai、oldsong、yuanti、pixel、shaohua、abbrfes。可選 base 為 0–7，依序代表 WhatsApp、iMessage、WeChat、Instagram、Novel、Custom、西方奇幻、古風。使用 CSS 時請在 CSS 直接指定文字色、邊框和字型。\n匯入方式為外觀 → 匯入自訂氣泡 → 儲存設定。每次匯入會新增一款獨立主題，名稱使用 JSON 的 name 欄位或檔案名稱。\r\n\r\n\r\n\n角色對白框：在「自訂氣泡」選「角色對白框」後匯入。短信 CSS 的 .msg、.name、.avatar 會分別對應對白框、名字及頭像。對白框採用左側頭像，短信專用的 .right 選擇器不會生效。\r\n"; // Artwork is hosted separately so updates do not embed image data.
const dialogueArtworkRoot = "https://raw.githubusercontent.com/konggirljin/sillytavern-ws-textbeautifier/main/assets/dialogue-v1/";
const dialogueAssets = {
    "ocean-frame": dialogueArtworkRoot + "ocean-frame-screen.png",
    "ocean-name": dialogueArtworkRoot + "ocean-name.png",
    "ocean-portrait": dialogueArtworkRoot + "ocean-portrait.png",
    "sky-frame": dialogueArtworkRoot + "sky-frame.png",
    "sky-name": dialogueArtworkRoot + "sky-name.png",
    "sky-portrait": dialogueArtworkRoot + "sky-portrait.png",
    "swordsman-frame": dialogueArtworkRoot + "swordsman-frame.png",
    "swordsman-name": dialogueArtworkRoot + "swordsman-name.png",
    "swordsman-portrait": dialogueArtworkRoot + "swordsman-portrait.png",
    "pear-letter-frame": dialogueArtworkRoot + "pear-letter-frame.png",
    "pear-letter-name": dialogueArtworkRoot + "pear-letter-name.png",
    "pear-letter-portrait": dialogueArtworkRoot + "pear-letter-portrait.png",
    "pear-letter-ornament": dialogueArtworkRoot + "pear-letter-ornament.png",
    "music-frame": dialogueArtworkRoot + "music-frame.png",
    "music-name": dialogueArtworkRoot + "music-name.png",
    "music-portrait": dialogueArtworkRoot + "music-portrait.png",
    "yakuza-frame": dialogueArtworkRoot + "yakuza-frame.png",
    "yakuza-name": dialogueArtworkRoot + "yakuza-name.png",
    "yakuza-portrait": dialogueArtworkRoot + "yakuza-portrait.png",
    "frame": dialogueArtworkRoot + "fantasy-frame.png",
    "paper": dialogueArtworkRoot + "fantasy-paper.png",
    "name": dialogueArtworkRoot + "fantasy-name.png",
    "portrait": dialogueArtworkRoot + "fantasy-portrait.png",
    "daylightFrame": dialogueArtworkRoot + "daylight-paper-frame.png",
    "crimson-top": dialogueArtworkRoot + "crimson-top-alpha.png",
    "crimson-bottom": dialogueArtworkRoot + "crimson-bottom-alpha.png",
    "crimson-frame-clean": dialogueArtworkRoot + "crimson-frame-clean.png",
    "ivory-sapphire-top": dialogueArtworkRoot + "ivory-sapphire-top-alpha.png",
    "ivory-sapphire-bottom": dialogueArtworkRoot + "ivory-sapphire-bottom-alpha.png",
    "ivory-sapphire-frame-clean": dialogueArtworkRoot + "ivory-sapphire-frame-clean.png",
    "chariot-frame-release": dialogueArtworkRoot + "chariot-frame-release.png",
};
function parseManifest(x) {
    if (!x || typeof x.version !== 'string' || !/^\d+\.\d+\.\d+$/.test(x.version) || typeof x.presetVersion !== 'string' || !x.presetVersion.trim() || x.presetVersion.length > 100 || typeof x.sha256 !== 'string' || !/^\w{64}$/.test(x.sha256) || !/^[a-f0-9]{64}$/.test(x.sha256))
        throw Error('版本信息无效');
    return { version: x.version, presetVersion: x.presetVersion, sha256: x.sha256 };
}
function isNewer(a, b) { const x = a.split('.').map(Number), y = b.split('.').map(Number); for (let i = 0; i < 3; i++) {
    if (x[i] !== y[i])
        return x[i] > y[i];
} return false; }
function replaceScriptContent(trees, id, content) {
    let count = 0;
    const visit = (nodes) => nodes.map(node => { if (node.type === 'folder' && Array.isArray(node.scripts))
        return { ...node, scripts: visit(node.scripts) }; if (node.type === 'script' && node.id === id) {
        count++;
        return { ...node, content };
    } return node; });
    const result = visit(trees);
    if (count !== 1)
        throw Error('无法唯一定位当前脚本，未更新');
    return result;
}
function createUpdateChecker(load, now = Date.now, ttl = 300000) {
    let cached = null, checkedAt = 0, pending = null;
    return (force = false) => {
        if (pending)
            return pending;
        if (!force && cached && now() - checkedAt < ttl)
            return Promise.resolve(cached);
        pending = Promise.resolve().then(load).then(raw => { const value = parseManifest(raw); cached = value; checkedAt = now(); return value; }).finally(() => { pending = null; });
        return pending;
    };
}
// SHA-256 fallback for non-secure LAN origins where Web Crypto is unavailable.
const SHA256_K = new Uint32Array([0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5, 0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174, 0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da, 0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967, 0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85, 0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070, 0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3, 0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2]);
function sha256Fallback(input) {
    const size = Math.ceil((input.length + 9) / 64) * 64, bytes = new Uint8Array(size);
    bytes.set(input);
    bytes[input.length] = 0x80;
    const view = new DataView(bytes.buffer), bits = input.length * 8;
    view.setUint32(size - 8, Math.floor(bits / 0x100000000));
    view.setUint32(size - 4, bits >>> 0);
    const h = new Uint32Array([0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19]), w = new Uint32Array(64);
    const rotr = (v, n) => (v >>> n) | (v << (32 - n));
    for (let offset = 0; offset < size; offset += 64) {
        for (let i = 0; i < 16; i++)
            w[i] = view.getUint32(offset + i * 4);
        for (let i = 16; i < 64; i++) {
            const a = w[i - 15], b = w[i - 2], s0 = rotr(a, 7) ^ rotr(a, 18) ^ (a >>> 3), s1 = rotr(b, 17) ^ rotr(b, 19) ^ (b >>> 10);
            w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
        }
        let [a, b, c, d, e, f, g, x] = h;
        for (let i = 0; i < 64; i++) {
            const s1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25), choice = (e & f) ^ (~e & g), t1 = (x + s1 + choice + SHA256_K[i] + w[i]) >>> 0, s0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22), majority = (a & b) ^ (a & c) ^ (b & c), t2 = (s0 + majority) >>> 0;
            x = g;
            g = f;
            f = e;
            e = (d + t1) >>> 0;
            d = c;
            c = b;
            b = a;
            a = (t1 + t2) >>> 0;
        }
        for (const [i, v] of [a, b, c, d, e, f, g, x].entries())
            h[i] = (h[i] + v) >>> 0;
    }
    return Array.from(h, x => x.toString(16).padStart(8, '0')).join('');
}
async function sha256Hex(content, subtle = globalThis.crypto?.subtle ?? null) {
    const bytes = new TextEncoder().encode(content);
    if (!subtle)
        return sha256Fallback(bytes);
    const digest = await subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(digest), x => x.toString(16).padStart(2, '0')).join('');
}
;
const css = "* {\r\n  box-sizing: border-box;\r\n}\r\n:host {\r\n  display: block;\r\n  margin: 0;\r\n  color: #24372f;\r\n  font:\r\n    15px 'Segoe UI',\r\n    'Microsoft JhengHei',\r\n    sans-serif;\r\n  --green: #08765e;\r\n  --line: #e6eae6;\r\n  --r: 16px;\r\n}\r\nmain {\r\n  max-width: 1100px;\r\n  margin: auto;\r\n  display: grid;\r\n  grid-template-columns: 1.45fr 1fr;\r\n  gap: 5%;\r\n  align-items: center;\r\n  padding: 36px;\r\n}\r\narticle,\r\naside {\r\n  min-width: 0;\r\n}\r\nbutton,\r\ninput,\r\nselect {\r\n  font: inherit;\r\n  color: inherit;\r\n  accent-color: var(--green);\r\n}\r\nbutton,\r\nselect {\r\n  cursor: pointer;\r\n  border: 0;\r\n  background: none;\r\n  border-radius: 9px;\r\n  padding: 8px 12px;\r\n}\r\nbutton:hover {\r\n  background: #e1ebe5;\r\n}\r\nbutton:active {\r\n  transform: scale(0.97);\r\n}\r\nbutton.on,\r\n.primary {\r\n  color: white;\r\n  background: var(--green);\r\n}\r\n.primary:hover {\r\n  background: #065744;\r\n}\r\nheader,\r\nfooter,\r\n.row,\r\nnav,\r\n.line,\r\n.voice {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 8px;\r\n}\r\nheader {\r\n  font-weight: 600;\r\n}\r\n.header-title {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  white-space: nowrap;\r\n}\r\n.header-title small {\r\n  padding: 0;\r\n}\r\n.header-prompt-toggle {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  margin: 0 0 0 2px;\r\n  color: #48635a;\r\n  font-size: 12px;\r\n  font-weight: 500;\r\n}\r\n.header-prompt-toggle input[type='checkbox'] {\r\n  width: 32px;\r\n  height: 19px;\r\n  padding: 2px;\r\n}\r\n.header-prompt-toggle input[type='checkbox']:before {\r\n  width: 15px;\r\n  height: 15px;\r\n}\r\narticle header {\r\n  font-size: 13px;\r\n  color: #627269;\r\n}\r\np {\r\n  font:\r\n    17px/2 Georgia,\r\n    'PMingLiU',\r\n    serif;\r\n  letter-spacing: 0.04em;\r\n  margin: 20px 0;\r\n}\r\nnav {\r\n  background: #e7eae4;\r\n  border-radius: 11px;\r\n  padding: 3px;\r\n  font-size: 14px;\r\n  gap: 1px;\r\n}\r\nnav button {\r\n  flex: 1;\r\n  white-space: nowrap;\r\n}\r\nnav .on {\r\n  background: white;\r\n  color: var(--green);\r\n  box-shadow: 0 1px 4px #142f2114;\r\n}\r\naside {\r\n  background: white;\r\n  border: 1px solid #ffffff;\r\n  border-radius: 22px;\r\n  padding: 24px;\r\n  box-shadow:\r\n    0 14px 48px #344d4014,\r\n    0 2px 6px #344d4008;\r\n}\r\naside header {\r\n  font-size: 19px;\r\n  margin-bottom: 19px;\r\n}\r\naside nav {\r\n  background: #f1f4f1;\r\n}\r\naside footer {\r\n  border-top: 1px solid var(--line);\r\n  padding-top: 16px;\r\n  margin-top: 15px;\r\n  font-size: 14px;\r\n}\r\nfooter .primary {\r\n  padding: 10px 25px;\r\n}\r\nh4 {\r\n  font-size: 13px;\r\n  color: #697670;\r\n  margin: 22px 0 12px;\r\n  font-weight: 500;\r\n}\r\n.row {\r\n  min-height: 53px;\r\n  border-bottom: 1px solid var(--line);\r\n  font-size: 14px;\r\n}\r\n.row:last-child {\r\n  border: 0;\r\n}\r\n.grid {\r\n  display: grid;\r\n  grid-template-columns: repeat(3, 1fr);\r\n  gap: 9px;\r\n  margin-bottom: 14px;\r\n}\r\n.grid button {\r\n  border: 1px solid #dfe4df;\r\n  font-size: 13px;\r\n  padding: 13px 0 9px;\r\n}\r\n.grid .on {\r\n  border-color: var(--green);\r\n  background: #f1faf5;\r\n  color: var(--green);\r\n  font-weight: 600;\r\n  box-shadow: inset 0 0 0 0.5px;\r\n}\r\ni {\r\n  display: block;\r\n  width: 45px;\r\n  margin: 0 auto 10px;\r\n}\r\ni:before,\r\ni:after {\r\n  display: block;\r\n  content: '';\r\n  width: 31px;\r\n  height: 11px;\r\n  background: var(--a);\r\n  border-radius: 6px 6px 6px 1px;\r\n}\r\ni:after {\r\n  margin: 3px 0 0 auto;\r\n  background: var(--b);\r\n  border-radius: 6px 6px 1px 6px;\r\n}\r\ninput[type='checkbox'] {\r\n  appearance: none;\r\n  width: 38px;\r\n  height: 23px;\r\n  border-radius: 20px;\r\n  background: #ced5d0;\r\n  padding: 3px;\r\n  cursor: pointer;\r\n}\r\ninput:checked {\r\n  background: var(--green);\r\n}\r\ninput[type='checkbox']:before {\r\n  content: '';\r\n  display: block;\r\n  width: 17px;\r\n  height: 17px;\r\n  border-radius: 50%;\r\n  background: white;\r\n}\r\ninput:checked:before {\r\n  margin-left: auto;\r\n}\r\ninput[type='text'],\r\nselect {\r\n  border: 1px solid var(--line);\r\n  padding: 7px;\r\n  border-radius: 7px;\r\n  max-width: 60%;\r\n}\r\ninput[type='color'] {\r\n  border: none;\r\n  background: none;\r\n}\r\ninput[type='range'] {\r\n  max-width: 38%;\r\n}\r\n.help {\r\n  border: 1px solid #a9b5af;\r\n  font: 12px Georgia;\r\n  width: 17px;\r\n  height: 17px;\r\n  padding: 0;\r\n  color: #758079;\r\n  margin-left: 5px;\r\n}\r\n.tip {\r\n  font-size: 13px;\r\n  line-height: 1.7;\r\n  color: #48635a;\r\n  padding: 10px;\r\n  background: #f3f6f4;\r\n}\r\narticle.chat {\r\n  position: relative;\r\n  isolation: isolate;\r\n  background: var(--bg);\r\n  border-radius: var(--r);\r\n  padding: 18px 14px;\r\n  font:\r\n    var(--size)/1.45 'Segoe UI',\r\n    'Microsoft JhengHei',\r\n    sans-serif;\r\n  color: #171e1b;\r\n  overflow: hidden;\r\n}\r\narticle.chat > svg {\r\n  position: absolute;\r\n  inset: 0;\r\n  z-index: -1;\r\n  width: 100%;\r\n  height: 100%;\r\n}\r\n.day {\r\n  width: fit-content;\r\n  background: #fffc;\r\n  border-radius: 8px;\r\n  padding: 5px 12px;\r\n  margin: 0 auto 14px;\r\n  color: #526260;\r\n  font-size: 12px;\r\n  box-shadow: 0 1px 2px #0001;\r\n}\r\n.line {\r\n  justify-content: flex-start;\r\n  align-items: flex-start;\r\n  margin-top: 11px;\r\n}\r\n.right {\r\n  flex-direction: row-reverse;\r\n}\r\n.same {\r\n  margin-top: 4px;\r\n}\r\nimg {\r\n  flex-shrink: 0;\r\n  width: 34px;\r\n  height: 34px;\r\n  border-radius: 50%;\r\n  object-fit: cover;\r\n}\r\n.same img {\r\n  visibility: hidden;\r\n}\r\n.msg {\r\n  background: var(--in);\r\n  border-radius: var(--curve);\r\n  padding: 7px 10px;\r\n  max-width: 81%;\r\n  overflow-wrap: anywhere;\r\n  position: relative;\r\n  box-shadow: 0 1px 1px #0002;\r\n}\r\n.right .msg {\r\n  background: var(--out);\r\n  color: var(--ink);\r\n}\r\n.wa .line:not(.same) .msg:before {\r\n  content: '';\r\n  position: absolute;\r\n  top: 0;\r\n  left: -6px;\r\n  border-top: 12px solid var(--in);\r\n  border-left: 14px solid transparent;\r\n}\r\n.wa .right:not(.same) .msg:before {\r\n  right: -6px;\r\n  left: auto;\r\n  border-left: 0;\r\n  border-top-color: var(--out);\r\n  border-right: 14px solid transparent;\r\n}\r\ntime {\r\n  float: right;\r\n  margin: 6px 0 -3px 13px;\r\n  font: 11px/16px 'Segoe UI';\r\n  opacity: 0.73;\r\n}\r\ntime b {\r\n  color: #009de7;\r\n  letter-spacing: -4px;\r\n  margin-right: 4px;\r\n  font-size: 14px;\r\n}\r\n.name {\r\n  font-weight: 600;\r\n  font-size: 13px;\r\n  color: #08765e;\r\n  margin-bottom: 2px;\r\n}\r\n.voice {\r\n  max-width: 100%;\r\n  width: 207px;\r\n  color: #637575;\r\n}\r\n.voice button {\r\n  padding: 2px 6px;\r\n  font-size: 19px;\r\n}\r\n.wave {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 2px;\r\n  flex: 1;\r\n}\r\n.wave span {\r\n  flex: 1;\r\n  background: currentColor;\r\n  border-radius: 2px;\r\n  opacity: 0.55;\r\n}\r\n.wave span:first-child {\r\n  background: #17afe7;\r\n  opacity: 1;\r\n}\r\n.trans {\r\n  font-size: 14px;\r\n  margin-top: 5px;\r\n}\r\n[hidden] {\r\n  display: none !important;\r\n}\r\n:host {\r\n  font-family: 'Segoe UI', 'Microsoft JhengHei', sans-serif;\r\n}\r\narticle.chat {\r\n  padding: 0;\r\n  background: transparent;\r\n  border-radius: 0;\r\n  overflow: visible;\r\n  margin: 9px 0;\r\n  text-align: left;\r\n}\r\n.day {\r\n  text-align: center;\r\n}\r\ndialog {\r\n  width: min(440px, 94vw);\r\n  max-height: 90dvh;\r\n  padding: 0;\r\n  border: 0;\r\n  border-radius: 22px;\r\n  background: white;\r\n  color: #24372f;\r\n  overscroll-behavior: contain;\r\n}\r\ndialog::backdrop {\r\n  background: #18271f66;\r\n}\r\naside {\r\n  padding: 20px;\r\n  box-shadow: none;\r\n}\r\n.line {\r\n  gap: 9px;\r\n}\r\n.msg {\r\n  max-width: min(80%, 38em);\r\n  white-space: pre-wrap;\r\n}\r\n.avatar {\r\n  width: 34px;\r\n  height: 34px;\r\n  border-radius: 100%;\r\n  background: #d1e8e0;\r\n  color: #175943;\r\n  display: grid;\r\n  place-items: center;\r\n  flex: none;\r\n}\r\n.same .avatar {\r\n  visibility: hidden;\r\n}\r\n.same {\r\n  margin-top: 0;\r\n}\r\n.media {\r\n  width: 100%;\r\n  height: auto;\r\n  border-radius: 8px;\r\n  display: block;\r\n  max-width: 280px;\r\n}\r\nblockquote {\r\n  margin: 0 0 4px;\r\n  border-left: 3px solid #289c85;\r\n  padding: 4px 8px;\r\n  background: #0001;\r\n  white-space: pre-wrap;\r\n}\r\na {\r\n  color: inherit;\r\n}\r\n.voice {\r\n  color: inherit;\r\n  max-width: 100%;\r\n}\r\n.voice button {\r\n  color: inherit;\r\n}\r\n.row input:not([type='checkbox']) {\r\n  min-width: 0;\r\n}\r\n.row input[type='file'] {\r\n  max-width: 60%;\r\n}\r\ntextarea {\r\n  width: 100%;\r\n  height: 100px;\r\n}\r\n@media (max-width: 500px) {\r\n  aside {\r\n    padding: 15px;\r\n  }\r\n  nav button {\r\n    padding: 8px;\r\n  }\r\n  .msg {\r\n    max-width: calc(100% - 44px);\r\n  }\r\n}\r\n:host(.inline-bubbles-host) {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 0;\r\n  white-space: normal;\r\n  margin: 6px 0;\r\n}\r\narticle.chat {\r\n  margin: 0;\r\n  padding: 0;\r\n  display: block;\r\n}\r\narticle.chat + article.chat {\r\n  margin-top: var(--gap);\r\n}\r\narticle.chat .line,\r\n.day {\r\n  margin: 0;\r\n}\r\n.day {\r\n  margin-inline: auto;\r\n}\r\n.chat .same .avatar {\r\n  height: 0;\r\n}\r\n.column {\r\n  max-width: 80%;\r\n  display: flex;\r\n  align-items: flex-start;\r\n  flex-direction: column;\r\n  gap: 3px;\r\n}\r\n.right .column {\r\n  align-items: flex-end;\r\n}\r\n.wc .msg {\r\n  max-width: 100%;\r\n  border-radius: 6px;\r\n  box-shadow: none;\r\n  padding: 8px 11px;\r\n}\r\n.wc .caption {\r\n  font:\r\n    12px/1.3 'Segoe UI',\r\n    sans-serif;\r\n  color: #838383;\r\n}\r\n.wc .avatar,\r\n.wc img:not(.media) {\r\n  border-radius: 3px;\r\n  width: 38px;\r\n  height: 38px;\r\n}\r\n.wc .line {\r\n  gap: 12px;\r\n}\r\n.wc .msg:before {\r\n  content: '';\r\n  position: absolute;\r\n  top: 12px;\r\n  left: -5px;\r\n  width: 10px;\r\n  height: 10px;\r\n  background: inherit;\r\n  transform: rotate(45deg);\r\n}\r\n.wc .right .msg:before {\r\n  left: auto;\r\n  right: -5px;\r\n}\r\n.wc time,\r\n.ig time,\r\n.ig .name {\r\n  display: none;\r\n}\r\n.ig .line {\r\n  align-items: flex-end;\r\n  gap: 6px;\r\n}\r\n.ig .msg {\r\n  background: var(--in);\r\n  color: white;\r\n  padding: 9px 14px;\r\n  box-shadow: none;\r\n  border-radius: 21px;\r\n}\r\n.ig .right .msg {\r\n  background: var(--out);\r\n}\r\n.ig .avatar,\r\n.ig img:not(.media) {\r\n  width: 26px;\r\n  height: 26px;\r\n}\r\n.book {\r\n  width: 100%;\r\n  max-width: 100%;\r\n  background: #f4f7f5;\r\n  padding: 12px;\r\n}\r\n.people {\r\n  display: grid;\r\n  grid-template-columns: repeat(3, minmax(0, 1fr));\r\n  gap: 8px;\r\n  margin: 18px 0;\r\n}\r\n.people button {\r\n  display: flex;\r\n  align-items: center;\r\n  flex-direction: column;\r\n  gap: 7px;\r\n  font-size: 13px;\r\n  overflow-wrap: anywhere;\r\n}\r\n.people img,\r\n.people .avatar {\r\n  width: 46px;\r\n  height: 46px;\r\n  font-size: 19px;\r\n}\r\n.row label {\r\n  cursor: pointer;\r\n}\r\n.row {\r\n  overflow-wrap: anywhere;\r\n}\r\n.custom .name {\r\n  color: inherit !important;\r\n}\r\n.fantasy .msg,\r\n.gufeng .msg {\r\n  padding: 12px 21px;\r\n  border-radius: 3px;\r\n  line-height: 1.55;\r\n}\r\n.fantasy .msg {\r\n  color: #492907;\r\n  background-image:\r\n    radial-gradient(ellipse at 50% 40%, #fffcda77, transparent 73%),\r\n    repeating-linear-gradient(112deg, #7e49120a 0 1px, transparent 1px 4px);\r\n  border: 1px solid #95642f;\r\n  outline: 1px solid #96612199;\r\n  outline-offset: -5px;\r\n  box-shadow:\r\n    inset 0 0 17px #994b1d6b,\r\n    0 2px 3px #4d2f1626;\r\n  font:\r\n    italic 1.2em/1.45 'Monotype Corsiva',\r\n    'Apple Chancery',\r\n    'Segoe Script',\r\n    Georgia,\r\n    serif;\r\n}\r\n.fantasy .msg:before,\r\n.fantasy .msg:after {\r\n  content: '✥';\r\n  position: absolute;\r\n  font: 15px Georgia;\r\n  color: #805023;\r\n  top: -4px;\r\n  left: -3px;\r\n}\r\n.fantasy .msg:after {\r\n  inset: auto -3px -4px auto;\r\n}\r\n.fantasy .name {\r\n  color: #804419 !important;\r\n  font: small-caps 15px Georgia;\r\n  letter-spacing: 0.07em;\r\n}\r\n.fantasy .avatar,\r\n.fantasy img {\r\n  outline: 2px solid #a6783e;\r\n  outline-offset: 1px;\r\n}\r\n.gufeng .msg {\r\n  color: #233a36;\r\n  font:\r\n    1.09em/1.7 DFKai-SB,\r\n    KaiTi,\r\n    STKaiti,\r\n    'Songti TC',\r\n    serif;\r\n  border: 1px solid #849487;\r\n  border-inline: 4px double #658076;\r\n  background-image: linear-gradient(165deg, #ffffff54, transparent 48%, #466d5b14);\r\n  box-shadow: 0 2px 4px #36443713;\r\n}\r\n.gufeng .name {\r\n  color: #93382d !important;\r\n  font: inherit;\r\n  letter-spacing: 0.15em;\r\n}\r\n.gufeng .avatar,\r\n.gufeng img {\r\n  outline: 1px solid #758977;\r\n  outline-offset: 2px;\r\n}\r\n.gufeng time b,\r\n.fantasy time b {\r\n  color: inherit;\r\n}\r\nheader small,\r\nheader [data-update] {\r\n  font-size: 12px;\r\n  color: #08765e;\r\n  padding: 3px;\r\n}\r\n.kind-location a {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 7px;\r\n  text-decoration: none;\r\n  font-weight: bold;\r\n}\r\n.kind-location br {\r\n  display: none;\r\n}\r\n.map-tile {\r\n  display: grid;\r\n  place-items: center;\r\n  width: min(200px, 42vw);\r\n  height: 86px;\r\n  border-radius: 6px;\r\n  font-size: 23px;\r\n  background:\r\n    linear-gradient(26deg, transparent 36%, #fff 37% 42%, transparent 43%),\r\n    linear-gradient(113deg, transparent 51%, #fff 52% 57%, transparent 58%),\r\n    linear-gradient(145deg, #c1dcbc 25%, #ece8d6 25% 74%, #a6d7ed 74%);\r\n}\r\n.wc .kind-location a {\r\n  flex-direction: column-reverse;\r\n}\r\n.wc .kind-location,\r\n.wc .kind-contact,\r\n.wc .kind-file {\r\n  background: white;\r\n}\r\n.wc .kind-transfer {\r\n  background: #ef983d;\r\n  color: white;\r\n}\r\n.wa .kind-contact b,\r\n.wa .kind-location a {\r\n  color: #07604d;\r\n}\r\n.wc .kind-contact b,\r\n.wc .kind-file {\r\n  border-bottom: 1px solid #ddd;\r\n  padding-bottom: 4px;\r\n}\r\n.ig .map-tile,\r\n.im .map-tile {\r\n  border-radius: 15px;\r\n}\r\n.fantasy .map-tile,\r\n.gufeng .map-tile {\r\n  filter: sepia(0.6);\r\n}\r\n.ig .wave span,\r\n.im .wave span {\r\n  border-radius: 20px;\r\n}\r\n.wa .kind-missed_call {\r\n  color: #b12c36;\r\n}\r\n.wc .wave {\r\n  transform: scaleX(-1);\r\n}\r\n\r\n/* Shared card structure keeps long filenames and contact names readable. */\r\n.kind-contact,\r\n.kind-file,\r\n.kind-transfer,\r\n.kind-call,\r\n.kind-video_call,\r\n.kind-missed_call {\r\n  min-width: min(200px, 55vw);\r\n}\r\n.card-icon {\r\n  display: inline-grid;\r\n  place-items: center;\r\n  vertical-align: middle;\r\n  width: 38px;\r\n  height: 38px;\r\n  border-radius: 50%;\r\n  background: #0001;\r\n  font: 20px sans-serif;\r\n  margin-inline-end: 9px;\r\n}\r\n.card-detail {\r\n  display: inline-flex;\r\n  vertical-align: middle;\r\n  flex-direction: column;\r\n  max-width: calc(100% - 52px);\r\n  overflow-wrap: anywhere;\r\n  line-height: 1.35;\r\n}\r\n.card-detail small {\r\n  opacity: 0.7;\r\n  font-size: 0.8em;\r\n}\r\n.kind-deleted em {\r\n  opacity: 0.7;\r\n}\r\n.kind-reply blockquote {\r\n  border-radius: 5px;\r\n  font-size: 0.9em;\r\n}\r\n.kind-image button,\r\n.kind-sticker button {\r\n  border: 1px solid currentColor;\r\n  opacity: 0.85;\r\n}\r\n.wa .kind-contact,\r\n.wa .kind-file {\r\n  background: #f3f5ef;\r\n  border-radius: 8px;\r\n}\r\n.wa .card-icon {\r\n  background: #d5ede4;\r\n  color: #087d62;\r\n}\r\n.wa .kind-transfer {\r\n  background: #dff5e9;\r\n  border: 1px solid #a9d6c4;\r\n}\r\n.wa .kind-reply blockquote {\r\n  background: #0000000d;\r\n  border-color: #00a884;\r\n}\r\n.wa .kind-voice .wave {\r\n  color: #738d88;\r\n}\r\n.im .kind-contact,\r\n.im .kind-file,\r\n.im .kind-transfer {\r\n  border-radius: 18px;\r\n  padding: 12px 15px;\r\n}\r\n.im .card-icon {\r\n  background: #ffffff55;\r\n  color: inherit;\r\n}\r\n.im .kind-reply blockquote {\r\n  border: 0;\r\n  background: #0002;\r\n  border-radius: 12px;\r\n}\r\n.im .kind-deleted {\r\n  font-style: italic;\r\n  opacity: 0.72;\r\n}\r\n.im .kind-call,\r\n.im .kind-video_call,\r\n.im .kind-missed_call {\r\n  border-radius: 18px;\r\n}\r\n.wc .card-icon {\r\n  border-radius: 4px;\r\n  background: #e3e9e4;\r\n  color: #5b7f6f;\r\n}\r\n.wc .kind-transfer .card-icon {\r\n  background: #ffffff44;\r\n  color: white;\r\n}\r\n.wc .kind-call,\r\n.wc .kind-video_call,\r\n.wc .kind-missed_call {\r\n  border-radius: 5px;\r\n}\r\n.wc .kind-reply blockquote {\r\n  border: 0;\r\n  background: #0000000d;\r\n  border-radius: 3px;\r\n}\r\n.wc .kind-sticker {\r\n  background: transparent !important;\r\n  box-shadow: none;\r\n}\r\n.wc .kind-deleted {\r\n  background: #dedede !important;\r\n  color: #777;\r\n  font-size: 0.85em;\r\n}\r\n.ig .kind-contact,\r\n.ig .kind-file,\r\n.ig .kind-transfer {\r\n  border-radius: 20px;\r\n  border: 1px solid #ffffff33;\r\n}\r\n.ig .card-icon {\r\n  background: #ffffff33;\r\n  color: inherit;\r\n}\r\n.ig .kind-reply blockquote {\r\n  border: 0;\r\n  background: #ffffff26;\r\n  border-radius: 14px;\r\n}\r\n.ig .kind-call,\r\n.ig .kind-video_call,\r\n.ig .kind-missed_call {\r\n  border-radius: 20px;\r\n  font-weight: 600;\r\n}\r\n.ig .kind-deleted {\r\n  opacity: 0.7;\r\n  font-style: italic;\r\n}\r\n.novel .card-icon {\r\n  background: transparent;\r\n  border: 1px solid #b5a995;\r\n  color: #786b5b;\r\n}\r\n.novel .kind-contact,\r\n.novel .kind-file,\r\n.novel .kind-transfer,\r\n.novel .kind-location {\r\n  border: 1px solid #d4cbbb;\r\n  box-shadow: none;\r\n}\r\n.novel .kind-reply blockquote {\r\n  border-color: #aa9d86;\r\n  background: transparent;\r\n}\r\n.novel .kind-deleted {\r\n  color: #897e72;\r\n}\r\n.fantasy .card-icon {\r\n  border: 1px solid #a27235;\r\n  background: #e0be83;\r\n  color: #70461e;\r\n}\r\n.fantasy .kind-reply blockquote {\r\n  background: #a9753020;\r\n  border-color: #a27235;\r\n}\r\n.fantasy .kind-transfer,\r\n.fantasy .kind-contact,\r\n.fantasy .kind-file {\r\n  border-style: double;\r\n  border-width: 3px;\r\n}\r\n.fantasy .kind-deleted {\r\n  opacity: 0.72;\r\n}\r\n.gufeng .card-icon {\r\n  border: 1px solid #879c89;\r\n  background: #dce7da;\r\n  color: #506e5c;\r\n  border-radius: 3px;\r\n}\r\n.gufeng .kind-reply blockquote {\r\n  background: #7e988518;\r\n  border-color: #718b79;\r\n}\r\n.gufeng .kind-transfer,\r\n.gufeng .kind-contact,\r\n.gufeng .kind-file {\r\n  border-inline: 4px double #658076;\r\n}\r\n.gufeng .kind-deleted {\r\n  color: #8f8175;\r\n}\r\n.custom .card-icon {\r\n  color: inherit;\r\n  border: 1px solid currentColor;\r\n  background: transparent;\r\n}\r\n.custom .kind-reply blockquote {\r\n  color: inherit;\r\n  border-color: currentColor;\r\n}\r\n.custom .kind-contact,\r\n.custom .kind-file,\r\n.custom .kind-transfer {\r\n  border-color: currentColor;\r\n}\r\n.import-button {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  padding: 9px 14px;\r\n  border-radius: 9px;\r\n  color: white;\r\n  background: #08765e;\r\n  font-weight: 600;\r\n  cursor: pointer;\r\n}\r\n.import-button:hover {\r\n  background: #065744;\r\n}\r\n.import-button:focus-within {\r\n  outline: 2px solid #50a28d;\r\n  outline-offset: 2px;\r\n}\r\n\r\n.mini-preview {\r\n  padding: 12px;\r\n  background: #f4f5f1;\r\n  border-radius: 12px;\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: flex-start;\r\n  gap: 6px;\r\n  margin: 12px 0;\r\n}\r\n.mini-left,\r\n.mini-right {\r\n  padding: 7px 12px;\r\n  max-width: 80%;\r\n  font-size: 13px;\r\n}\r\n.mini-right {\r\n  align-self: flex-end;\r\n}\r\n.mini-row {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  width: 100%;\r\n}\r\n.mini-row-right {\r\n  flex-direction: row-reverse;\r\n}\r\n.mini-avatar {\r\n  width: 26px;\r\n  height: 26px;\r\n  display: grid;\r\n  place-items: center;\r\n  flex: none;\r\n  background: #d3e7dc;\r\n  color: #326a53;\r\n  font-size: 12px;\r\n}\r\n.plan-row {\r\n  position: relative;\r\n  display: flex;\r\n  align-items: center;\r\n  border-bottom: 1px solid var(--line);\r\n  overflow: hidden;\r\n}\r\n.plan-row.plan-current {\r\n  background: #e4f4ea;\r\n  border: 1px solid #438a6b;\r\n  border-radius: 10px;\r\n  margin: 5px 0;\r\n}\r\n.plan-current [data-use-plan] {\r\n  color: #165c45;\r\n}\r\n.plan-create {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  flex: none;\r\n}\r\n.plan-create [data-new-plan] {\r\n  border: 1px solid #a9bdb0;\r\n  border-radius: 8px;\r\n  font-size: 19px;\r\n  padding: 3px 10px;\r\n}\r\n.dialogue-section {\r\n  margin: 18px -3px 8px;\r\n  padding: 4px 12px 12px;\r\n  border-radius: 12px;\r\n  background: rgba(218, 235, 226, 0.55);\r\n  border: 1px solid #bdd5c7;\r\n}\r\n.dialogue-section > .row:first-child {\r\n  font-weight: 600;\r\n  color: #245d48;\r\n}\r\n.dialogue-hint {\r\n  color: #526b5d;\r\n  font-size: 12px;\r\n  line-height: 1.5;\r\n  padding: 8px 0;\r\n}\r\n.dialogue-suboption {\r\n  margin: 4px 0 12px 12px;\r\n  padding: 4px 10px 8px 12px;\r\n  border-left: 2px solid #7da99e;\r\n  background: rgba(105, 150, 138, .09);\r\n  border-radius: 0 8px 8px 0;\r\n}\r\n.dialogue-suboption > .row { min-height: 36px; }\r\n.dialogue-suboption [data-inherit-expressions] {\r\n  font-size: .8em;\r\n  color: inherit;\r\n  background: transparent;\r\n  border: 1px solid #a5b5ae;\r\n  border-radius: 6px;\r\n}\r\n.gal-plain { margin: .6em 0; color: inherit; white-space: pre-wrap; }\r\n.dialogue-section h4 {\r\n  margin-top: 12px;\r\n}\r\n.plan-row > [data-use-plan] {\r\n  display: flex;\r\n  flex: 1;\r\n  flex-direction: column;\r\n  align-items: flex-start;\r\n  gap: 2px;\r\n  min-width: 0;\r\n  text-align: left;\r\n}\r\n.plan-row small {\r\n  font-size: 12px;\r\n  opacity: 0.7;\r\n}\r\n.plan-actions {\r\n  display: flex;\r\n  align-items: center;\r\n  overflow: hidden;\r\n  max-width: 0;\r\n  transition: max-width 0.2s ease;\r\n}\r\n.plan-row.revealed .plan-actions {\r\n  max-width: 180px;\r\n}\r\n.plan-actions button,\r\n.plan-row [data-plan-menu] {\r\n  padding: 9px;\r\n  flex: none;\r\n}\r\n.crop-dialog {\r\n  width: min(360px, 90vw);\r\n  padding: 20px;\r\n  border: 0;\r\n  border-radius: 16px;\r\n  background: white;\r\n  color: #24372f;\r\n}\r\n.crop-dialog canvas {\r\n  width: 100%;\r\n  height: auto;\r\n  display: block;\r\n  touch-action: none;\r\n  cursor: grab;\r\n}\r\n.crop-dialog input {\r\n  width: 70%;\r\n}\r\n.fantasy .column,\r\n.gufeng .column {\r\n  overflow: visible;\r\n}\r\n.fantasy .caption,\r\n.gufeng .caption {\r\n  font:\r\n    12px/1.35 Georgia,\r\n    serif;\r\n  color: #805b40;\r\n  padding: 0 3px;\r\n}\r\n.fantasy .emoji {\r\n  font-style: normal;\r\n  font-family: 'Segoe UI Emoji', 'Apple Color Emoji', sans-serif;\r\n}\r\n.fantasy .line,\r\n.gufeng .line {\r\n  padding: 3px;\r\n}\r\n.fantasy .avatar,\r\n.gufeng .avatar {\r\n  overflow: visible;\r\n  flex-shrink: 0;\r\n}\r\n.fantasy .avatar img,\r\n.gufeng .avatar img {\r\n  border-radius: inherit;\r\n}\r\n.custom .avatar img {\r\n  border-radius: inherit;\r\n}\r\n.wa .kind-transfer {\r\n  min-width: 200px;\r\n}\r\n.wa .kind-transfer .name {\r\n  display: block;\r\n  margin-bottom: 6px;\r\n  width: 100%;\r\n}\r\n.wa .kind-transfer time {\r\n  clear: both;\r\n  float: right;\r\n}\r\n.gufeng .msg {\r\n  background-color: #f7f2e3;\r\n  background-image: linear-gradient(110deg, #eee8d6, #fffcf2 57%, #ece9d8);\r\n  border: 1px solid #9b9876;\r\n  outline: 1px solid #bcb79e;\r\n  outline-offset: -5px;\r\n  border-radius: 3px;\r\n  padding: 15px 26px 14px 20px;\r\n}\r\n.gufeng .right .msg {\r\n  background-image: linear-gradient(95deg, #eaf0df, #dbe7d7);\r\n  border-color: #638674;\r\n}\r\n.gufeng .msg:before {\r\n  content: '';\r\n  position: absolute;\r\n  right: 5px;\r\n  bottom: 5px;\r\n  width: 60px;\r\n  height: 52px;\r\n  pointer-events: none;\r\n  opacity: 0.23;\r\n  background: url(\"https://raw.githubusercontent.com/konggirljin/sillytavern-ws-textbeautifier/main/assets/dialogue-v1/gufeng-bamboo.svg\")\r\n    right bottom/contain no-repeat;\r\n}\r\n\r\n.column .msg {\r\n  max-width: 100%;\r\n  width: max-content;\r\n}\r\n.preview-container {\r\n  background: #f5f6f2;\r\n  border-radius: 10px;\r\n  padding: 8px 10px;\r\n  margin: 8px 0 16px;\r\n}\r\n.preview-container [data-preview] {\r\n  display: block;\r\n}\r\n.import-actions {\r\n  flex-wrap: wrap;\r\n  justify-content: flex-start;\r\n  gap: 8px;\r\n  padding: 8px 0;\r\n}\r\n.tip {\r\n  margin: 6px 0 10px;\r\n  padding: 10px 12px;\r\n  border-radius: 8px;\r\n  background: #edf5f0;\r\n  color: #36594a;\r\n  font-size: 13px;\r\n  line-height: 1.55;\r\n}\r\nnav {\r\n  flex-wrap: wrap;\r\n}\r\nnav button {\r\n  white-space: nowrap;\r\n}\r\n.poses {\r\n  background: #f5f8f5;\r\n  padding: 10px 12px;\r\n  border-radius: 12px;\r\n}\r\n.poses textarea {\r\n  height: 74px;\r\n  resize: vertical;\r\n  border: 1px solid var(--line);\r\n  border-radius: 8px;\r\n  padding: 8px;\r\n  font: inherit;\r\n  color: inherit;\r\n  background: #fff;\r\n}\r\n.poses img {\r\n  width: 46px;\r\n  height: 56px;\r\n  object-fit: contain;\r\n  border-radius: 5px;\r\n}\r\n.poses .row {\r\n  padding-block: 6px;\r\n}\r\n.poses small {\r\n  color: #805021;\r\n}\r\n.poses [data-urls] {\r\n  color: var(--green);\r\n  font-weight: 600;\r\n}\r\n.chat img.portrait-photo {\r\n  display: block;\r\n  max-width: 100%;\r\n  width: clamp(120px, 40vw, 240px);\r\n  height: auto;\r\n  max-height: 350px;\r\n  object-fit: contain;\r\n  border-radius: 6px;\r\n}\r\n:host(.inline-portrait-host) {\r\n  display: block;\r\n  margin: 8px 0;\r\n}\r\n.dialogue-portrait {\r\n  display: block;\r\n  width: auto;\r\n  height: auto;\r\n  max-width: min(100%, 320px);\r\n  max-height: 400px;\r\n  object-fit: contain;\r\n  border-radius: 0;\r\n}\r\n.gal-dialogue {\r\n  display: flex;\r\n  flex-direction: row;\r\n  align-items: flex-end;\r\n  gap: 5.5px;\r\n  width: min(100%, 580px);\r\n  margin: 14px auto;\r\n}\r\n.gal-portrait-frame {\r\n  width: 64px;\r\n  height: 64px;\r\n  flex: none;\r\n  overflow: hidden;\r\n  border-radius: 50%;\r\n  border: 2px solid #b9a68b;\r\n  background: #e6e9e1;\r\n}\r\n.gal-portrait {\r\n  display: block;\r\n  width: 100%;\r\n  height: 100%;\r\n  max-width: none;\r\n  max-height: none;\r\n  object-fit: contain;\r\n  object-position: center bottom;\r\n  border-radius: 0;\r\n}\r\n.gal-box {\r\n  position: relative;\r\n  width: auto;\r\n  max-width: calc(100% - 75px);\r\n  min-width: 100px;\r\n  padding: 20px 16px 12px;\r\n  color: #593047;\r\n  border: 1px solid #d89eb6;\r\n  border-radius: 8px;\r\n  background: linear-gradient(125deg, #fff1f7f2, #f5d4e3ee);\r\n  box-shadow:\r\n    0 4px 14px #15282130,\r\n    inset 0 0 0 3px #ffffff0d;\r\n}\r\n.gal-name {\r\n  position: absolute;\r\n  z-index: 2;\r\n  left: 12px;\r\n  top: -14px;\r\n  padding: 4px 14px;\r\n  color: #fff9fc;\r\n  background: #b96085;\r\n  border: 1px solid #dcacc0;\r\n  border-radius: 5px;\r\n  font-size: 13px;\r\n  font-weight: 600;\r\n}\r\n.gal-text {\r\n  white-space: pre-wrap;\r\n  overflow-wrap: anywhere;\r\n  font:\r\n    16px/1.65 Georgia,\r\n    'Microsoft JhengHei',\r\n    serif;\r\n}\r\n.gal-modern .gal-box {\r\n  color: #f6f6f6;\r\n  background: rgba(20, 20, 22, 0.72);\r\n  border: 1px solid rgba(255, 255, 255, 0.56);\r\n  box-shadow: 0 3px 12px #00000024;\r\n  border-radius: 16px;\r\n}\r\n.gal-modern .gal-name {\r\n  color: #171717;\r\n  background: #ffffff;\r\n  border-color: rgba(255, 255, 255, 0.7);\r\n  border-radius: 12px;\r\n}\r\n.quiet-button {\r\n  color: #627169;\r\n  background: rgba(106, 119, 111, 0.08);\r\n  border: 1px solid rgba(106, 119, 111, 0.24);\r\n  border-radius: 7px;\r\n  padding: 6px 8px;\r\n  font-size: 12px;\r\n}\r\n.import-actions .import-button {\r\n  font-size: 12px;\r\n  padding: 7px 9px;\r\n  white-space: nowrap;\r\n}\r\n.import-actions {\r\n  flex-wrap: nowrap;\r\n  gap: 4px;\r\n}\r\n.import-actions .quiet-button {\r\n  white-space: nowrap;\r\n}\r\n.editor-tabs {\r\n  margin-bottom: 12px;\r\n}\r\n.gal-modern .gal-portrait-frame {\r\n  border-color: #dedede;\r\n}\r\n.gal-fantasy .gal-box {\r\n  color: #492907;\r\n  border: 3px double #95642f;\r\n  border-radius: 3px;\r\n  background: radial-gradient(ellipse, #fff1cd, #e6c58e);\r\n  box-shadow:\r\n    inset 0 0 15px #994b1d50,\r\n    0 3px 7px #4d2f1626;\r\n}\r\n.gal-fantasy .gal-name {\r\n  background: #704a26;\r\n  border-color: #d7ad68;\r\n  border-radius: 2px;\r\n  font-family: Georgia, serif;\r\n}\r\n.gal-fantasy .gal-portrait-frame {\r\n  border-color: #a6783e;\r\n}\r\n.gal-gufeng .gal-box {\r\n  color: #233a36;\r\n  border: 1px solid #9b9876;\r\n  outline: 1px solid #bcb79e;\r\n  outline-offset: -5px;\r\n  border-radius: 3px;\r\n  background: linear-gradient(110deg, #eee8d6, #fffcf2 57%, #ece9d8);\r\n  box-shadow: 0 2px 5px #62552d22;\r\n}\r\n.gal-gufeng .gal-name {\r\n  color: #fffaf0;\r\n  background: #8c4939;\r\n  border-color: #b59579;\r\n  border-radius: 2px;\r\n  font-family: KaiTi, serif;\r\n}\r\n.gal-gufeng .gal-text {\r\n  font-family: KaiTi, DFKai-SB, serif;\r\n}\r\n.gal-gufeng .gal-portrait-frame {\r\n  border-color: #9b9876;\r\n}\r\n.gal-comic .gal-box {\r\n  color: #202020;\r\n  background: #fff;\r\n  border: 3px solid #202020;\r\n  border-radius: 12px;\r\n  box-shadow: 4px 4px 0 #202020;\r\n}\r\n.gal-comic .gal-name {\r\n  color: #202020;\r\n  background: #ffe88c;\r\n  border: 2px solid #202020;\r\n  border-radius: 4px;\r\n}\r\n.gal-comic .gal-text {\r\n  font-family: 'Segoe UI', 'Microsoft JhengHei', sans-serif;\r\n  font-weight: 600;\r\n}\r\n.gal-comic .gal-portrait-frame {\r\n  border: 3px solid #202020;\r\n}\r\ndialog:not(.crop-dialog) {\r\n  background: transparent;\r\n}\r\ndialog:not(.crop-dialog)::backdrop {\r\n  background: #15271f26;\r\n}\r\ndialog:not(.crop-dialog) aside {\r\n  background: rgba(255, 255, 255, 0.7);\r\n  border-color: #ffffff8c;\r\n  backdrop-filter: blur(5px);\r\n}\r\n.footer-actions {\r\n  display: flex;\r\n  align-items: center;\r\n  flex-wrap: wrap;\r\n  gap: 6px;\r\n}\r\n[data-reset] {\r\n  border: 1px solid #8f9b95;\r\n  background: #77777714;\r\n  color: #45514a;\r\n}\r\nbutton.delete-contact {\r\n  border: 1px solid #cf8984;\r\n  background: #d7524b1c;\r\n  color: #a13e38;\r\n  font-size: 12px;\r\n}\r\n.pose-crop-frame {\r\n  touch-action: none;\r\n  cursor: grab;\r\n}\r\n.pose-crop-frame:active {\r\n  cursor: grabbing;\r\n}\r\n.contact-avatar {\r\n  display: flex;\r\n  align-items: center;\r\n  flex-direction: column;\r\n  gap: 6px;\r\n  margin: 16px 0;\r\n}\r\n.contact-avatar [data-avatar-menu] {\r\n  width: 78px;\r\n  height: 78px;\r\n  display: grid;\r\n  place-items: center;\r\n  border-radius: 50%;\r\n  border: 1px solid #a9c9b7;\r\n  background: #edf5ef;\r\n  overflow: hidden;\r\n  font-size: 28px;\r\n  color: #397e65;\r\n  padding: 0;\r\n}\r\n.contact-avatar [data-avatar-menu] img {\r\n  width: 100%;\r\n  height: 100%;\r\n  object-fit: cover;\r\n}\r\n.avatar-options {\r\n  width: 100%;\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  justify-content: center;\r\n  gap: 8px;\r\n  margin: 10px 0;\r\n}\r\n.avatar-options input[type='text'] {\r\n  max-width: 100%;\r\n  flex: 1;\r\n}\r\n.pose-thumbnail {\r\n  padding: 0 !important;\r\n  overflow: hidden;\r\n}\r\n.pose-crop-frame {\r\n  width: 180px;\r\n  height: 180px;\r\n  margin: 12px auto;\r\n  overflow: hidden;\r\n  border-radius: 50%;\r\n  border: 2px solid #a6b9ad;\r\n}\r\n.pose-crop-frame img {\r\n  width: 100%;\r\n  height: 100%;\r\n  object-fit: cover;\r\n  object-position: 50% 15%;\r\n  border-radius: 0;\r\n}\r\n.chat .avatar img.pose-avatar {\r\n  object-position: 50% 15%;\r\n}\r\n\r\n/* Secondary tabs sit below the main navigation. */\r\nnav.editor-tabs {\r\n  display: inline-flex;\r\n  justify-content: flex-start;\r\n  width: fit-content;\r\n  max-width: 100%;\r\n  padding: 2px;\r\n  gap: 2px;\r\n  background: #edf0ed;\r\n  border: 1px solid #dfe5df;\r\n  border-radius: 8px;\r\n  font-size: 12px;\r\n  margin: 12px 0 8px;\r\n}\r\nnav.editor-tabs button {\r\n  flex: 0 1 auto;\r\n  padding: 5px 10px;\r\n  border-radius: 6px;\r\n  font-weight: 400;\r\n}\r\nnav.editor-tabs button.on {\r\n  background: #fff;\r\n  color: var(--green);\r\n  box-shadow: 0 1px 3px #24372f1a;\r\n  font-weight: 600;\r\n}\r\n.appearance-tabs + .dialogue-section {\r\n  margin-top: 0;\r\n}\r\n\r\n/* Illustrated dialogue frames. Only the surface stretches, ornaments stay crisp. */\r\n.gal-illustrated .gal-box {\r\n  flex: 1;\r\n  min-width: 0;\r\n  padding: 22px 49px 14px 17px;\r\n  background: transparent;\r\n  border: 0;\r\n  outline: 0;\r\n  box-shadow: none;\r\n  filter: drop-shadow(0 3px 4px #201a2529);\r\n}\r\n.gal-surface {\r\n  position: absolute;\r\n  inset: 0;\r\n  pointer-events: none;\r\n  border: 1px solid;\r\n}\r\n.gal-ornament {\r\n  position: absolute;\r\n  right: 8px;\r\n  bottom: 6px;\r\n  width: 45px;\r\n  height: 38px;\r\n  fill: currentColor;\r\n  opacity: 0.7;\r\n  pointer-events: none;\r\n}\r\n.gal-illustrated .gal-text {\r\n  position: relative;\r\n  z-index: 1;\r\n  line-height: 1.65;\r\n}\r\n.gal-illustrated .gal-name {\r\n  top: -12px;\r\n  left: 15px;\r\n}\r\n.gal-illustrated.gal-galgame .gal-surface {\r\n  color: #c88da9;\r\n  background: linear-gradient(118deg, #fff3faf5, #f3cde5ed 75%, #eac0dcf2);\r\n  clip-path: polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px);\r\n}\r\n.gal-illustrated.gal-galgame .gal-text {\r\n  font-family: 'Segoe UI', 'Microsoft JhengHei', 'Yu Gothic', sans-serif;\r\n  letter-spacing: 0.025em;\r\n}\r\n.gal-illustrated.gal-galgame .gal-name {\r\n  background: #a85280;\r\n  border-color: #e3aecb;\r\n  border-radius: 3px 10px 3px 10px;\r\n}\r\n.gal-illustrated.gal-galgame .gal-ornament { color: #a85280; }\r\n.gal-illustrated.gal-modern .gal-surface {\r\n  color: #a3a5ab;\r\n  background: linear-gradient(105deg, #222329ed, #101116e6);\r\n  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 13px), calc(100% - 13px) 100%, 0 100%);\r\n}\r\n.gal-illustrated.gal-modern .gal-text {\r\n  font-family: 'Segoe UI', 'Microsoft JhengHei', sans-serif;\r\n  font-weight: 400;\r\n}\r\n.gal-illustrated.gal-modern .gal-name { border-radius: 2px; }\r\n.gal-illustrated.gal-modern .gal-ornament { color: #c8d1dc; }\r\n.gal-illustrated.gal-fantasy .gal-surface {\r\n  color: #98642c;\r\n  background: linear-gradient(110deg, #ddbc85, #fff0c9 23%, #f4dfac 75%, #d4ad73);\r\n  clip-path: polygon(10px 0, calc(100% - 10px) 0, 100% 50%, calc(100% - 10px) 100%, 10px 100%, 0 50%);\r\n  border-width: 3px;\r\n  border-style: double;\r\n}\r\n.gal-illustrated.gal-fantasy .gal-text {\r\n  font-family: Georgia, 'PMingLiU', serif;\r\n  font-style: italic;\r\n}\r\n.gal-illustrated.gal-fantasy .gal-name {\r\n  font-family: Georgia, 'PMingLiU', serif;\r\n  border-radius: 2px;\r\n}\r\n.gal-illustrated.gal-fantasy .gal-ornament { color: #86531f; }\r\n.gal-illustrated.gal-gufeng .gal-surface {\r\n  color: #8e9477;\r\n  background: linear-gradient(105deg, #eee9d7, #fffaf0 60%, #e6e7d7);\r\n  clip-path: polygon(9px 0, calc(100% - 9px) 0, calc(100% - 9px) 5px, 100% 5px, 100% calc(100% - 9px), calc(100% - 5px) calc(100% - 9px), calc(100% - 5px) 100%, 9px 100%, 9px calc(100% - 5px), 0 calc(100% - 5px), 0 9px, 9px 9px);\r\n}\r\n.gal-illustrated.gal-gufeng .gal-text {\r\n  font-family: 'KingHwaOldSong', 'Songti TC', 'PMingLiU', serif;\r\n  letter-spacing: 0.08em;\r\n}\r\n.gal-illustrated.gal-gufeng .gal-name {\r\n  font-family: 'KingHwaOldSong', KaiTi, serif;\r\n  border-radius: 1px;\r\n}\r\n.gal-illustrated.gal-gufeng .gal-ornament { color: #63755e; }\r\n.gal-illustrated.gal-comic .gal-surface {\r\n  color: #242424;\r\n  background: linear-gradient(135deg, #fff 70%, #fff3b2);\r\n  clip-path: polygon(8px 0, 100% 0, calc(100% - 5px) 25%, 100% 43%, calc(100% - 5px) 65%, 100% 100%, 24px 100%, 9px calc(100% - 5px), 0 100%, 3px 50%, 0 8px);\r\n  border-width: 2px;\r\n}\r\n.gal-illustrated.gal-comic .gal-text {\r\n  font-family: 'Arial Black', 'Segoe UI', 'Microsoft JhengHei', sans-serif;\r\n  font-weight: 700;\r\n}\r\n.gal-illustrated.gal-comic .gal-name {\r\n  border-radius: 0;\r\n  transform: skew(-8deg);\r\n}\r\n.gal-illustrated.gal-comic .gal-ornament { color: #272727; }\r\n.gal-initial {\r\n  display: grid;\r\n  place-items: center;\r\n  width: 100%;\r\n  height: 100%;\r\n  font: 600 23px/1 'Segoe UI', 'Microsoft JhengHei', sans-serif;\r\n  color: #54655c;\r\n}\r\n.gal-illustrated .gal-box { padding-right: 61px; }\r\n.gal-illustrated:not(.gal-custom).gal-galgame .gal-surface {\r\n  background: linear-gradient(118deg, #fff3faf5 55%, #f3cde5ed 76%, #e7b5d8f2);\r\n}\r\n.gal-illustrated:not(.gal-custom).gal-fantasy .gal-surface {\r\n  background: repeating-linear-gradient(115deg, #91602a08 0 1px, transparent 1px 6px),\r\n    linear-gradient(110deg, #ddbc85, #fff0c9 23%, #f4dfac 75%, #d4ad73);\r\n}\r\n.gal-illustrated:not(.gal-custom).gal-gufeng .gal-surface {\r\n  background: radial-gradient(ellipse at 100% 100%, #a3ae8c55, transparent 34%),\r\n    linear-gradient(105deg, #eee9d7, #fffaf0 60%, #e6e7d7);\r\n}\r\n.gal-illustrated:not(.gal-custom).gal-comic .gal-surface {\r\n  background: linear-gradient(135deg, #fff 70%, #fff3b2);\r\n}\r\n.gal-illustrated:not(.gal-custom).gal-comic .gal-surface::after {\r\n  content: '';\r\n  position: absolute;\r\n  right: 0;\r\n  bottom: 0;\r\n  width: 80px;\r\n  height: 50px;\r\n  background: radial-gradient(#28282835 1px, transparent 1.5px) 0 0 / 6px 6px;\r\n  mask-image: linear-gradient(to right, transparent, black);\r\n}\r\n@media (max-width: 420px) {\r\n  .gal-illustrated .gal-box { padding-right: 40px; }\r\n  .gal-ornament { width: 29px; height: 25px; right: 5px; }\r\n}\r\n\r\n/* Artwork uses fixed-size borders and a tiled paper center. */\r\n.gal-asset-frame .gal-box {\r\n  flex: 1;\r\n  min-width: 0;\r\n  padding: 28px 29px 21px;\r\n  color: #38271e;\r\n  background: transparent;\r\n  border: 0;\r\n  border-radius: 0;\r\n  box-shadow: none;\r\n}\r\n.gal-asset-surface {\r\n  position: absolute;\r\n  inset: 0;\r\n  pointer-events: none;\r\n}\r\n.gal-asset-surface::after {\r\n  content: '';\r\n  position: absolute;\r\n  inset: 0;\r\n  border: 26px solid transparent;\r\n  border-image-source: var(--frame-art);\r\n  border-image-slice: 85 120;\r\n  border-image-width: 26px 42px;\r\n  border-image-repeat: stretch;\r\n}\r\n.gal-asset-surface::before {\r\n  content: '';\r\n  position: absolute;\r\n  inset: 12px 18px;\r\n  z-index: 0;\r\n  background: #f3dfbb var(--paper-art) repeat;\r\n  background-size: 128px 128px;\r\n}\r\n.gal-asset-frame .gal-name {\r\n  left: 16px;\r\n  top: -17px;\r\n  min-width: 100px;\r\n  text-align: center;\r\n  padding: 5px 12px;\r\n  color: #f5d79d;\r\n  background: transparent;\r\n  border: 10px solid transparent;\r\n  border-image-source: var(--name-art);\r\n  border-image-slice: 20 70 fill;\r\n  border-image-width: 10px 22px;\r\n  border-radius: 0;\r\n  font: 600 14px/1.2 Georgia, 'PMingLiU', serif;\r\n}\r\n.gal-asset-frame .gal-text {\r\n  position: relative;\r\n  z-index: 1;\r\n  font-family: Georgia, 'PMingLiU', serif;\r\n  line-height: 1.65;\r\n}\r\n.gal-daylight-paper .gal-box {\r\n  padding: 28px 34px 20px 27px;\r\n  color: #38271e;\r\n}\r\n.gal-daylight-paper .gal-asset-surface::after {\r\n  border-image-slice: 40 215 30 80 fill;\r\n  border-image-width: 18px 48px 15px 25px;\r\n}\r\n.gal-daylight-paper .gal-asset-surface::before {\r\n  content: none;\r\n}\r\n.gal-daylight-paper .gal-name {\r\n  left: 22px;\r\n  min-width: 95px;\r\n  padding: 5px 19px;\r\n  color: #fff4e8;\r\n  border: 0;\r\n  background: var(--name-art) center / 100% 100% no-repeat;\r\n  font: 600 14px/1.2 Georgia, 'PMingLiU', serif;\r\n}\r\n.gal-jewel .gal-box {\r\n  padding: 24px 16px 22px;\r\n}\r\n.gal-jewel .gal-asset-surface::after {\r\n  border-image-slice: 38 120 38 120;\r\n  border-image-width: 19px 36px 19px 36px;\r\n}\r\n.gal-jewel .gal-asset-surface::before {\r\n  inset: 5px 3px;\r\n  border-radius: 10px;\r\n}\r\n.gal-jewel .jewel-top, .gal-jewel .jewel-bottom {\r\n  position: absolute;\r\n  z-index: 1;\r\n  left: 50%;\r\n  transform: translateX(-50%);\r\n  width: 68px;\r\n  height: 30px;\r\n  background-position: center;\r\n  background-size: contain;\r\n  background-repeat: no-repeat;\r\n}\r\n.gal-jewel .jewel-top {\r\n  top: 0;\r\n  background-image: var(--jewel-top);\r\n  clip-path: polygon(0 0, 100% 0, 100% 70%, 88% 59%, 76% 51%, 65% 57%, 56% 73%, 50% 90%, 44% 73%, 35% 57%, 24% 51%, 12% 59%, 0 70%);\r\n}\r\n.gal-jewel .jewel-bottom {\r\n  bottom: 0;\r\n  background-image: var(--jewel-bottom);\r\n  clip-path: polygon(0 55%, 12% 51%, 24% 43%, 35% 41%, 44% 32%, 50% 20%, 56% 32%, 65% 41%, 76% 43%, 88% 51%, 100% 55%, 100% 79%, 57% 79%, 50% 97%, 43% 79%, 0 79%);\r\n}\r\n.gal-jewel .gal-name {\r\n  left: 20px;\r\n  top: -17px;\r\n  min-width: 100px;\r\n  padding: 5px 17px;\r\n  color: inherit;\r\n  border: 0;\r\n  background: var(--name-art) center / 100% 100% no-repeat;\r\n}\r\n.gal-jewel.gal-crimson .gal-name { color: #f6e4ce; }\r\n.gal-jewel.gal-sapphire .gal-name { color: #14234e; }\r\n.gal-tarot .gal-name {\r\n  left: 50%;\r\n  top: 8px;\r\n  transform: translateX(-50%);\r\n  min-width: 100px;\r\n  padding: 5px 16px;\r\n  border: 0;\r\n  background: var(--name-art) center / 100% 100% no-repeat;\r\n  color: inherit;\r\n  white-space: nowrap;\r\n}\r\n.gal-tarot.gal-chariot .gal-box { padding: 68px 16px 33px; }\r\n.gal-tarot.gal-chariot .gal-name { color: #f5ead7; }\r\n.gal-tarot.gal-chariot .gal-asset-surface::after {\r\n  border-image-slice: 165 320 70 320;\r\n  border-image-width: 66px 128px 28px 128px;\r\n}\r\n.gal-tarot.gal-chariot .gal-asset-surface::before {\r\n  inset: 53px 10px 24px;\r\n  border-radius: 0;\r\n  background: linear-gradient(#f1e7d5a8, #f1e7d5a8), #f1e7d5 var(--paper-art) repeat;\r\n  background-size: 128px 128px;\r\n}\r\n@media (max-width: 600px) {\r\n  .gal-jewel .gal-asset-surface::after { border-image-width: 19px 36px 19px 36px; }\r\n  .gal-tarot.gal-chariot .gal-box { padding: 50px 12px 25px; }\r\n  .gal-tarot.gal-chariot .gal-asset-surface::after {\r\n    border-image-width: 48px 92px 21px 92px;\r\n  }\r\n  .gal-tarot.gal-chariot .gal-asset-surface::before { inset: 39px 8px 18px; }\r\n}\r\n.gal-tarot.gal-luna .gal-box { padding: 32px 40px 26px; }\r\n.gal-tarot.gal-luna .gal-name { top: -13px; color: #493575; }\r\n.gal-tarot.gal-luna .gal-asset-surface::after {\r\n  /* Keep the entire crescent inside the fixed upper-left corner. */\r\n  border-image-slice: 180 150 85 230;\r\n  border-image-width: 67px 50px 32px 86px;\r\n}\r\n.gal-tarot.gal-luna .gal-box { padding: 54px 48px 30px 88px; }\r\n.gal-tarot.gal-luna .gal-asset-surface::before {\r\n  inset: 19px 20px;\r\n  border-radius: 14px;\r\n}\r\n@media (max-width: 600px) {\r\n  .gal-tarot.gal-luna .gal-box { padding: 36px 24px 20px 54px; }\r\n  .gal-tarot.gal-luna .gal-asset-surface::after { border-image-width: 42px 28px 20px 53px; }\r\n}\r\n.tarot-portrait.gal-gilded-portrait:not(.gal-no-frame) > .pose-viewport {\r\n  inset: 14% 22%;\r\n  border-radius: 2px;\r\n}\r\n.tarot-crop .pose-crop-frame { border-radius: 2px; }\r\n.gal-stationery .gal-name {\r\n  left: 20px;\r\n  top: -15px;\r\n  transform: none;\r\n  min-width: 95px;\r\n  color: #54382e;\r\n  padding: 5px 17px;\r\n}\r\n.gal-stationery .gal-box { padding: 29px 30px 23px; }\r\n.gal-stationery .gal-asset-surface::before { inset: 10px 14px; border-radius: 3px; }\r\n.gal-stationery.gal-pinkcat .gal-asset-surface::after {\r\n  border-image-slice: 70 160 32 180;\r\n  border-image-width: 24px 48px 13px 54px;\r\n}\r\n.gal-stationery.gal-bluedog .gal-asset-surface::after {\r\n  border-image-slice: 85 200 55 145;\r\n  border-image-width: 26px 61px 18px 44px;\r\n}\r\n.gal-stationery.gal-school .gal-asset-surface::after {\r\n  /* The three round holes stay within the fixed top-left slice. */\r\n  border-image-slice: 145 240 30 90;\r\n  border-image-width: 65px 65px 14px 40px;\r\n}\r\n.gal-stationery.gal-school .gal-box { padding: 18px 14px 14px 16px; }\r\n.gal-stationery.gal-school .gal-asset-surface::before { background-size: 112px 128px; }\r\n.gal-stationery.gal-school .gal-text { line-height: 32px; }\r\n.gal-stationery.gal-school .gal-name { top: -26px; }\r\n.gal-stationery.gal-warmwano .gal-asset-surface::after {\r\n  border-image-slice: 70 280 48 240;\r\n  border-image-width: 22px 71px 16px 61px;\r\n}\r\n.gal-stationery .tarot-portrait.gal-gilded-portrait:not(.gal-no-frame) > .pose-viewport {\r\n  inset: 10%;\r\n  border-radius: 3px;\r\n}\r\n/* Stationery corners are cropped at a fixed scale. Never stretch a side\r\n   containing a sticker, punched hole, tape or torn-paper decoration. */\r\n.gal-stationery {\r\n  --stationery-edge: #dda5a0;\r\n  --stationery-art-width: 560px;\r\n}\r\n.gal-stationery.gal-bluedog { --stationery-edge: #bc8859; }\r\n.gal-stationery.gal-school { --stationery-edge: #d8bc75; }\r\n.gal-stationery.gal-warmwano { --stationery-edge: #bb8170; }\r\n.gal-stationery .gal-asset-surface {\r\n  overflow: hidden;\r\n  border: 1px solid var(--stationery-edge);\r\n}\r\n.gal-stationery .gal-asset-surface::after { content: none; }\r\n.gal-stationery .gal-asset-surface::before {\r\n  inset: 0;\r\n  border-radius: 0;\r\n  background: #f7e9dc var(--paper-art) repeat;\r\n  background-size: 128px 128px;\r\n}\r\n.gal-stationery .stationery-corner {\r\n  position: absolute;\r\n  z-index: 1;\r\n  width: min(23%, 112px);\r\n  height: 43px;\r\n  background-image: var(--frame-art);\r\n  background-size: var(--stationery-art-width) auto;\r\n  background-repeat: no-repeat;\r\n  pointer-events: none;\r\n}\r\n.stationery-corner.corner-tl { top: 0; left: 0; background-position: left top; }\r\n.stationery-corner.corner-tr { top: 0; right: 0; background-position: right top; }\r\n.stationery-corner.corner-bl { bottom: 0; left: 0; background-position: left bottom; }\r\n.stationery-corner.corner-br { bottom: 0; right: 0; background-position: right bottom; }\r\n.gal-stationery .corner-bl, .gal-stationery .corner-br { height: 30px; }\r\n.gal-stationery.gal-pinkcat .gal-asset-surface,\r\n.gal-stationery.gal-bluedog .gal-asset-surface {\r\n  background-image: none;\r\n}\r\n.gal-stationery.gal-pinkcat .gal-asset-surface::before,\r\n.gal-stationery.gal-bluedog .gal-asset-surface::before {\r\n  background:\r\n    repeating-conic-gradient(#ffffff65 0 25%, transparent 0 50%) left bottom / 16px 16px repeat-x,\r\n    #f7e9dc var(--paper-art) repeat;\r\n  background-size: 16px 10px, 128px 128px;\r\n  background-position: left bottom, left top;\r\n}\r\n.gal-stationery.gal-bluedog .gal-asset-surface::before {\r\n  background-color: #a8d5ed;\r\n}\r\n.gal-stationery.gal-school .gal-asset-surface::before {\r\n  background: #f8eadc var(--school-paper) repeat;\r\n  background-size: 128px 128px;\r\n}\r\n.gal-stationery.gal-school .corner-tl {\r\n  width: 36px;\r\n  height: 100px;\r\n  background:\r\n    radial-gradient(circle at 12px 12px, #c8b8a4 0 4px, #f4e5d4 4.5px 5.5px, transparent 6px),\r\n    radial-gradient(circle at 12px 40px, #c8b8a4 0 4px, #f4e5d4 4.5px 5.5px, transparent 6px),\r\n    radial-gradient(circle at 12px 68px, #c8b8a4 0 4px, #f4e5d4 4.5px 5.5px, transparent 6px),\r\n    linear-gradient(90deg, transparent 30px, #d68c88 30px 31px, transparent 31px);\r\n  background-size: auto;\r\n}\r\n.gal-stationery.gal-school .corner-bl,\r\n.gal-stationery.gal-school .corner-br { display: none; }\r\n.gal-stationery.gal-school .gal-asset-surface {\r\n  border-bottom: 5px solid #e8c56c;\r\n}\r\n.gal-stationery.gal-school .gal-text {\r\n  line-height: 1.65;\r\n  background: none;\r\n  text-align: start;\r\n}\r\n.gal-stationery.gal-warmwano .gal-asset-surface::after {\r\n  content: '';\r\n  position: absolute;\r\n  inset: 0;\r\n  border: solid transparent;\r\n  border-width: 0 0 16px;\r\n  border-image-source: var(--frame-art);\r\n  border-image-slice: 0 0 48 0;\r\n  border-image-width: 0 0 16px 0;\r\n  border-image-repeat: stretch;\r\n}\r\n.gal-stationery.gal-warmwano .corner-tl,\r\n.gal-stationery.gal-warmwano .corner-tr { height: 38px; }\r\n.gal-stationery .gal-name {\r\n  padding-left: 22px;\r\n  padding-right: 28px;\r\n}\r\n.gal-stationery.gal-school .gal-name { padding-left: 28px; }\r\n/* Leave the paw prints clear and center the lettering on the paper labels. */\r\n.gal-stationery.gal-pinkcat .gal-name,\r\n.gal-stationery.gal-bluedog .gal-name {\r\n  padding: 5px 42px 5px 10px;\r\n  min-width: 112px;\r\n  text-align: center;\r\n}\r\n.gal-stationery.gal-school .gal-name {\r\n  top: -18px;\r\n  padding: 9px 23px 3px 30px;\r\n  line-height: 1.2;\r\n}\r\n.gal-stationery.gal-warmwano .gal-name {\r\n  top: -10px;\r\n  padding: 8px 20px 3px 25px;\r\n  line-height: 1.2;\r\n}\r\n.jewel-portrait.gal-gilded-portrait:not(.gal-no-frame) > .pose-viewport {\r\n  inset: 10%;\r\n  border-radius: 50%;\r\n}\r\n.jewel-portrait.gal-gilded-portrait:not(.gal-no-frame) > .pose-viewport.pose-raised {\r\n  border-radius: 0;\r\n  clip-path: ellipse(50% 75% at 50% 25%);\r\n}\r\n.crop-art-holder.jewel-crop .pose-crop-frame { border-radius: 50%; }\r\n.crop-art-holder.jewel-crop .crop-decoration { inset: -11.11%; }\r\n@media (max-width: 420px) {\r\n  .gal-asset-frame .gal-box { padding: 25px 16px 16px; }\r\n  .gal-asset-surface::after { border-image-width: 19px 25px; }\r\n  .gal-asset-surface::before { inset: 9px 11px; }\r\n  .gal-daylight-paper .gal-box { padding: 25px 18px 16px 17px; }\r\n  .gal-daylight-paper .gal-asset-surface::after { border-image-width: 16px 35px 12px 18px; }\r\n}\r\n.gal-gilded-portrait {\r\n  position: relative;\r\n  width: 76px;\r\n  height: 76px;\r\n  overflow: visible;\r\n  border: 0;\r\n  border-radius: 0;\r\n  background: transparent;\r\n}\r\n.gal-gilded-portrait .gal-initial {\r\n  position: absolute;\r\n  inset: 8%;\r\n  width: 84%;\r\n  height: 84%;\r\n  border-radius: 2px;\r\n  background-color: transparent;\r\n}\r\n\r\n.gal-portrait-frame .gal-portrait { background: transparent; }\r\n.gal-portrait-frame:not(.gal-gilded-portrait) {\r\n  width: var(--portrait-size, 76px);\r\n  height: var(--portrait-size, 76px);\r\n  background: transparent;\r\n  overflow: visible;\r\n}\r\n\r\n.gal-gilded-portrait {\r\n  width: var(--portrait-size, 76px);\r\n  height: var(--portrait-size, 76px);\r\n}\r\n.gal-portrait-frame.gal-no-frame {\r\n  overflow: visible;\r\n  border: 0;\r\n  border-radius: 0 !important;\r\n  background: transparent;\r\n}\r\n.gal-no-frame::after { display: none; }\r\n.gal-no-frame .gal-initial {\r\n  position: absolute;\r\n  inset: 0;\r\n  width: 100%;\r\n  height: 100%;\r\n  object-fit: contain;\r\n}\r\n.gal-gilded-portrait::after {\r\n  content: '';\r\n  position: absolute;\r\n  inset: 0;\r\n  background: var(--portrait-art) center / contain no-repeat;\r\n  pointer-events: none;\r\n}\r\n.gal-ink-frame .gal-box {\r\n  flex: 1;\r\n  min-width: 0;\r\n  padding: 28px 65px 20px 18px;\r\n  color: #292822;\r\n  background: transparent;\r\n  border: 0;\r\n  border-radius: 0;\r\n  box-shadow: none;\r\n}\r\n.gal-ink-frame .gal-asset-surface::before {\r\n  background-image: var(--ink-paper);\r\n}\r\n.gal-ink-frame .gal-asset-surface::after {\r\n  border-image-source: var(--ink-frame);\r\n  border-image-slice: 100 550 100 100;\r\n  border-image-width: 22px 78px 22px 20px;\r\n}\r\n.gal-ink-frame .gal-name {\r\n  top: -15px;\r\n  left: 12px;\r\n  min-width: 90px;\r\n  padding: 3px 14px;\r\n  color: #fff8e9;\r\n  background: var(--ink-name) center / 100% 100% no-repeat;\r\n  border: 0;\r\n  border-radius: 0;\r\n  text-align: center;\r\n  font-family: 'KingHwaOldSong', 'PMingLiU', serif;\r\n}\r\n.gal-ink-frame .gal-text {\r\n  position: relative;\r\n  z-index: 1;\r\n  font-family: 'KingHwaOldSong', 'Songti TC', 'PMingLiU', serif;\r\n}\r\n\r\n.custom-group {\r\n  margin: 8px 0;\r\n  border: 1px solid #dce4de;\r\n  border-radius: 10px;\r\n  background: #ffffff55;\r\n}\r\n.custom-group > summary {\r\n  cursor: pointer;\r\n  padding: 11px 13px;\r\n  font-size: 14px;\r\n  font-weight: 600;\r\n  color: #385448;\r\n}\r\n.custom-group[open] > summary {\r\n  border-bottom: 1px solid #dce4de;\r\n}\r\n.custom-group > div { padding: 0 12px; }\r\n@media (max-width: 420px) {\r\n  .gal-ink-frame .gal-box { padding: 25px 35px 16px 12px; }\r\n  .gal-ink-frame .gal-asset-surface::after { border-image-width: 16px 38px 16px 13px; }\r\n}\r\n\r\n/* A single square crop window for the editor, thumbnail and dialogue. */\r\n.pose-viewport, .pose-thumbnail {\r\n  display: block;\r\n  position: relative;\r\n  overflow: hidden;\r\n  isolation: isolate;\r\n}\r\n.pose-thumbnail {\r\n  flex: none;\r\n  width: 54px;\r\n  height: 54px;\r\n  border-radius: 6px;\r\n}\r\n.pose-crop-frame { border-radius: 4px; }\r\n.gal-portrait-frame { position: relative; }\r\n.gal-portrait-frame > .pose-viewport {\r\n  position: absolute;\r\n  inset: 0;\r\n  border-radius: inherit;\r\n}\r\n.gal-gilded-portrait:not(.gal-no-frame) > .pose-viewport {\r\n  inset: 5%;\r\n  border-radius: 2px;\r\n}\r\n.gal-dialogue .pose-viewport > img.gal-portrait,\r\n.poses .pose-thumbnail > img,\r\n.pose-crop-frame > img {\r\n  display: block;\r\n  position: static;\r\n  width: 100%;\r\n  height: 100%;\r\n  max-width: none;\r\n  max-height: none;\r\n  border-radius: 0;\r\n  object-fit: cover;\r\n  object-position: center top;\r\n  transform-origin: center;\r\n  pointer-events: none;\r\n}\r\n.gal-dialogue .pose-viewport > img.portrait-transparent,\r\n.poses .pose-thumbnail > img.portrait-transparent,\r\n.pose-crop-frame > img.portrait-transparent {\r\n  object-fit: contain;\r\n  object-position: center bottom;\r\n}\r\n.pose-viewport.pose-raised, .pose-thumbnail.pose-raised {\r\n  overflow: visible;\r\n  clip-path: inset(-25% 0 0);\r\n}\r\n.gal-headroom { overflow: visible; margin-top: calc(var(--portrait-size) / 4); }\r\n.pose-thumbnail.pose-raised { margin-top: 14px; }\r\n.pose-crop-frame.pose-raised { margin-top: 46px; }\r\n[data-preview-pose] {\r\n  display: block;\r\n  max-width: 100%;\r\n  margin: 6px auto 0;\r\n  font-size: 12px;\r\n}\r\ndialog:not(.crop-dialog) aside { background: rgba(250,252,250,.93); }\r\n.custom-group { background: #fff; border-color: #d4dfd9; }\r\n.custom-group > summary { background: #f3f7f4; border-radius: 10px; color: #244437; }\r\n.custom-group[open] > summary { border-radius: 10px 10px 0 0; }\r\n.crop-dialog input[type=\"checkbox\"] {\r\n  flex: 0 0 38px;\r\n  width: 38px;\r\n  min-width: 38px;\r\n  max-width: 38px;\r\n  height: 23px;\r\n  min-height: 23px;\r\n  max-height: 23px;\r\n  box-sizing: border-box;\r\n  border: 0;\r\n  padding: 3px;\r\n}\r\n.gal-headroom > .pose-raised { z-index: 2; }\r\n.gal-headroom.gal-gilded-portrait::after { z-index: 1; }\r\n\r\n/* Keep the corner ornaments above the portrait, including raised portraits. */\r\n.stationery-portrait.gal-gilded-portrait:not(.gal-no-frame)::after {\r\n  z-index: 3;\r\n}\r\n/* Raised portraits pass the upper rim. The lower corner remains in front. */\r\n.stationery-portrait.gal-headroom:not(.gal-no-frame)::after { z-index: 1; }\r\n.stationery-portrait.gal-headroom:not(.gal-no-frame)::before {\r\n  content: '';\r\n  position: absolute;\r\n  inset: 0;\r\n  background: var(--portrait-art) center / contain no-repeat;\r\n  clip-path: inset(65% 0 0 65%);\r\n  z-index: 3;\r\n  pointer-events: none;\r\n}\r\n\r\n/* The daylight frame has a slanted opening. Match its transparent aperture. */\r\n.daylight-portrait.gal-gilded-portrait:not(.gal-no-frame) > .pose-viewport,\r\n.daylight-crop .pose-crop-frame {\r\n  inset: 0;\r\n  border-radius: 0;\r\n  clip-path: polygon(15% 15%, 90% 8%, 73% 87%, 7% 87%);\r\n}\r\n.daylight-portrait.gal-gilded-portrait:not(.gal-no-frame) > .pose-viewport.pose-raised,\r\n.daylight-crop .pose-crop-frame.pose-raised {\r\n  clip-path: polygon(15% -25%, 90% -25%, 90% 8%, 73% 87%, 7% 87%, 15% 15%);\r\n}\r\n.daylight-crop .crop-decoration { inset: 0; }\r\n/* Fit the entire source inside the aperture before applying user zoom. */\r\n.daylight-portrait.gal-gilded-portrait:not(.gal-no-frame) .pose-viewport > img.gal-portrait,\r\n.daylight-crop .pose-crop-frame > img {\r\n  position: absolute;\r\n  left: 13%;\r\n  top: 16%;\r\n  width: 76%;\r\n  height: 71%;\r\n  object-fit: cover;\r\n  object-position: center top;\r\n}\r\n.daylight-portrait.gal-gilded-portrait:not(.gal-no-frame) .pose-viewport > img.portrait-transparent,\r\n.daylight-crop .pose-crop-frame > img.portrait-transparent {\r\n  object-fit: contain;\r\n  object-position: center bottom;\r\n}\r\n.daylight-portrait.gal-gilded-portrait:not(.gal-no-frame) .pose-raised > img.gal-portrait,\r\n.daylight-crop .pose-crop-frame.pose-raised > img {\r\n  top: 0;\r\n  height: 87%;\r\n}\r\n.crop-decoration {\r\n  position: absolute;\r\n  inset: -5.55%;\r\n  background: center / contain no-repeat;\r\n  pointer-events: none;\r\n}\r\n.crop-art-holder {\r\n  position: relative;\r\n  width: 180px;\r\n  height: 180px;\r\n  margin: 56px auto 18px;\r\n}\r\n.crop-art-holder .pose-crop-frame { margin: 0; border: 0; }\r\n.crop-art-holder .pose-crop-frame.pose-raised { z-index: 2; }\r\n.gal-scalable .gal-box {\r\n  --art-top: var(--art-top-desktop);\r\n  --art-width: var(--art-width-desktop);\r\n  --paper-inset: var(--paper-inset-desktop);\r\n  --paper-top: var(--paper-top-desktop);\r\n  padding: calc(var(--art-top) + 4px) 16px 16px 14px;\r\n}\r\n.gal-scalable .gal-asset-surface::before {\r\n  inset: var(--paper-inset);\r\n  border-radius: 0;\r\n  background: var(--art-fill, #f2e9dc) var(--paper-art) repeat;\r\n  background-size: 179px 179px;\r\n}\r\n.gal-scalable .gal-asset-surface::after {\r\n  border: solid transparent;\r\n  border-width: var(--art-width);\r\n  border-image-source: var(--frame-art);\r\n  border-image-slice: var(--art-slice);\r\n  border-image-width: var(--art-width);\r\n  border-image-repeat: stretch;\r\n}\r\n.gal-scalable .gal-name {\r\n  left: 12px;\r\n  top: calc(var(--paper-top) - 21px);\r\n  padding: 4px 18px;\r\n  min-width: 100px;\r\n  max-width: calc(100% - 100px);\r\n  border: 0;\r\n  border-radius: 0;\r\n  background: var(--name-art) center / 100% 100% no-repeat;\r\n  color: var(--name-ink);\r\n  font: 600 14px/1.25 Georgia, 'Microsoft JhengHei', serif;\r\n  text-align: center;\r\n  overflow-wrap: anywhere;\r\n}\r\n.scalable-portrait.gal-gilded-portrait:not(.gal-no-frame) > .pose-viewport {\r\n  inset: var(--portrait-inset);\r\n  border-radius: 0;\r\n}\r\n.scalable-crop .crop-decoration { inset: 0; }\r\n.scalable-crop .pose-crop-frame {\r\n  position: absolute;\r\n  inset: var(--portrait-inset);\r\n  width: auto;\r\n  height: auto;\r\n  border-radius: 0;\r\n}\r\n@media (max-width: 600px) {\r\n  .gal-scalable .gal-box {\r\n    --art-top: var(--art-top-small);\r\n    --art-width: var(--art-width-small);\r\n    --paper-inset: var(--paper-inset-small);\r\n    --paper-top: var(--paper-top-small);\r\n    padding: calc(var(--art-top) + 3px) 10px 12px 10px;\r\n  }\r\n  .gal-scalable .gal-asset-surface::before { background-size: 128px 128px; }\r\n  .gal-scalable .gal-name { left: 8px; min-width: 78px; padding: 3px 12px; font-size: 12px; }\r\n}\r\n.pose-crop-frame.pose-raised img { position: relative; z-index: 2; }\r\n.pose-tools { display: flex; gap: 8px; padding: 12px; align-items: center; }\r\n.pose-tools [data-pose-picker] { min-width: 0; flex: 1; }\r\n.pose-tools select { width: 100%; max-width: 100%; margin: 0; }\r\n.theme-tools { display: flex; align-items: center; gap: 4px; margin: 14px 0 10px; flex-wrap: wrap; }\r\n.theme-tools h4 { flex: 1; font-size: 16px; font-weight: 650; color: #213e34; margin: 0; white-space: nowrap; }\r\n.theme-tools button {\r\n  display: inline-grid;\r\n  place-items: center;\r\n  width: 32px;\r\n  height: 32px;\r\n  padding: 0;\r\n  border-radius: 8px;\r\n  background: #edf1ef;\r\n  color: #42594f;\r\n}\r\n.theme-tools button:hover { background: #dceae3; }\r\n.theme-tools button:disabled { opacity: .38; cursor: default; }\r\n.theme-tools button[data-delete-theme]:enabled { color: #a33838; background: #fbeaea; }\r\n.theme-tools button.primary { color: white; background: var(--green); }\r\n.theme-tools .theme-guide { order: 1; }\r\naside footer.theme-footer { display: none; }\r\n@media (max-width: 400px) {\r\n  .theme-tools { gap: 3px; }\r\n  .theme-tools button { width: 29px; height: 31px; }\r\n  .theme-tools h4 { font-size: 15px; }\r\n}\r\n.theme-tools button.primary { order: 3; }\r\n.theme-tools .theme-guide { order: 0; }\r\n\r\n/* Fixed-size corner artwork keeps the dragon and vinyl details out of the text. */\r\n.gal-scalable.gal-music .gal-box,\r\n.gal-scalable.gal-yakuza .gal-box {\r\n  padding: 30px 16px 28px;\r\n}\r\n.gal-scalable.gal-yakuza .gal-box { padding: 52px 16px 46px; }\r\n.gal-scalable.gal-music .gal-asset-surface::after,\r\n.gal-scalable.gal-yakuza .gal-asset-surface::after { content: none; }\r\n.gal-scalable.gal-music .gal-asset-surface::before,\r\n.gal-scalable.gal-yakuza .gal-asset-surface::before {\r\n  inset: 3px;\r\n  background: var(--art-fill);\r\n  border: 2px solid #aa8049;\r\n  box-shadow: inset 0 0 0 1px #4c312c;\r\n}\r\n.gal-corner {\r\n  position: absolute;\r\n  background-repeat: no-repeat;\r\n  background-size: contain;\r\n  pointer-events: none;\r\n  width: min(25%, 78px);\r\n  aspect-ratio: 390 / 110;\r\n}\r\n.gal-band {\r\n  position: absolute;\r\n  left: 0;\r\n  right: 0;\r\n  height: 22px;\r\n  border: solid transparent;\r\n  border-width: 0 min(20%, 78px);\r\n  border-image-slice: 0 390 0 390 fill;\r\n  border-image-width: 0 min(20%, 78px);\r\n  border-image-width: 0 min(20%, 78px);\r\n  border-image-repeat: stretch;\r\n  pointer-events: none;\r\n}\r\n.gal-band-top { top: 0; border-image-source: var(--band-top); }\r\n.gal-band-bottom { bottom: 0; border-image-source: var(--band-bottom); }\r\n.gal-yakuza .gal-band {\r\n  height: 45px;\r\n  border-width: 0 min(20%, 70px) 0 min(40%, 140px);\r\n  border-image-slice: 0 350 0 700 fill;\r\n  border-image-width: 0 min(20%, 70px) 0 min(40%, 140px);\r\n}\r\n.gal-yakuza .gal-band-bottom { height: 41px; }\r\n.gal-corner-tl { top: 0; left: 0; background-image: var(--corner-tl); background-position: top left; }\r\n.gal-corner-tr { top: 0; right: 0; background-image: var(--corner-tr); background-position: top right; }\r\n.gal-corner-bl { bottom: 0; left: 0; background-image: var(--corner-bl); background-position: bottom left; }\r\n.gal-corner-br { bottom: 0; right: 0; background-image: var(--corner-br); background-position: bottom right; }\r\n.gal-yakuza .gal-corner { width: min(23%, 70px); aspect-ratio: 350 / 205; }\r\n.gal-yakuza .gal-corner-tl { width: min(35%, 140px); aspect-ratio: 700 / 225; }\r\n.gal-yakuza .gal-corner-tr { aspect-ratio: 350 / 190; }\r\n.gal-scalable.gal-music .gal-name,\r\n.gal-scalable.gal-yakuza .gal-name {\r\n  top: -22px;\r\n  left: 12px;\r\n  min-width: 128px;\r\n  max-width: calc(100% - 24px);\r\n  min-height: 28px;\r\n  padding: 5px 18px;\r\n  z-index: 3;\r\n}\r\n.gal-scalable.gal-music .gal-name { padding-left: 32px; }\r\n.gal-scalable.gal-yakuza .gal-name { top: -38px; }\r\n/* Keep the frame above the portrait, with an opening for the raised head at the top. */\r\n.gal-music .gal-headroom.gal-gilded-portrait:not(.gal-no-frame)::after,\r\n.gal-yakuza .gal-headroom.gal-gilded-portrait:not(.gal-no-frame)::after {\r\n  z-index: 3;\r\n  clip-path: polygon(0 0, 25% 0, 25% 20%, 75% 20%, 75% 0, 100% 0, 100% 100%, 0 100%);\r\n}\r\n.gal-music .gal-headroom.gal-gilded-portrait:not(.gal-no-frame)::before,\r\n.gal-yakuza .gal-headroom.gal-gilded-portrait:not(.gal-no-frame)::before {\r\n  content: '';\r\n  position: absolute;\r\n  inset: 0;\r\n  background: var(--portrait-art) center / contain no-repeat;\r\n  z-index: 1;\r\n  pointer-events: none;\r\n}\r\n.gal-music .gal-headroom > .pose-raised,\r\n.gal-yakuza .gal-headroom > .pose-raised { z-index: 2; }\r\n.gal-music .scalable-portrait:not(.gal-no-frame) > .pose-viewport,\r\n.gal-yakuza .scalable-portrait:not(.gal-no-frame) > .pose-viewport,\r\n.round-art-crop .pose-crop-frame {\r\n  border-radius: 50%;\r\n}\r\n.gal-music .scalable-portrait:not(.gal-no-frame) > .pose-raised,\r\n.gal-yakuza .scalable-portrait:not(.gal-no-frame) > .pose-raised,\r\n.round-art-crop .pose-crop-frame.pose-raised {\r\n  border-radius: 0;\r\n  clip-path: polygon(25% -25%, 75% -25%, 100% 25%, 100% 50%, 96% 70%, 85% 85%, 70% 96%, 50% 100%, 30% 96%, 15% 85%, 4% 70%, 0 50%, 0 25%);\r\n}\r\n.round-art-crop::before {\r\n  content: '';\r\n  position: absolute;\r\n  inset: 0;\r\n  background: var(--portrait-art) center / contain no-repeat;\r\n  z-index: 1;\r\n  pointer-events: none;\r\n}\r\n.round-art-crop .pose-crop-frame { z-index: 2; }\r\n.round-art-crop .crop-decoration { z-index: 3; }\r\n.round-art-crop:has(.pose-raised) .crop-decoration {\r\n  clip-path: polygon(0 0, 25% 0, 25% 20%, 75% 20%, 75% 0, 100% 0, 100% 100%, 0 100%);\r\n}\r\n/* The straight side rails meet the shaped artwork inside its corners. */\r\n.gal-scalable.gal-music .gal-asset-surface::before,\r\n.gal-scalable.gal-yakuza .gal-asset-surface::before {\r\n  inset: 2px;\r\n  border: 0;\r\n  border-left: 2px solid #aa8049;\r\n  border-right: 2px solid #aa8049;\r\n  border-radius: 0;\r\n  box-shadow: none;\r\n}\r\n.gal-scalable.gal-yakuza .gal-asset-surface::before {\r\n  inset: 0;\r\n  border: 0;\r\n  clip-path: polygon(38px 0, calc(100% - 38px) 0, calc(100% - 21px) 5px,\r\n    calc(100% - 12px) 13px, calc(100% - 3px) 30px, 100% 40px,\r\n    100% calc(100% - 38px), calc(100% - 4px) calc(100% - 25px),\r\n    calc(100% - 15px) calc(100% - 12px), calc(100% - 28px) 100%,\r\n    28px 100%, 15px calc(100% - 12px), 4px calc(100% - 25px), 0 calc(100% - 38px),\r\n    0 40px, 3px 30px, 12px 13px, 21px 5px);\r\n}\r\n.gal-scalable.gal-yakuza .gal-asset-surface::after {\r\n  content: '';\r\n  position: absolute;\r\n  border: 0;\r\n  border-image: none;\r\n  inset: 45px 3px 41px;\r\n  border-left: 2px solid #aa8049;\r\n  border-right: 2px solid #aa8049;\r\n}\r\n/* Preserve the source corners; extend only the straight rails between the bands. */\r\n.gal-yakuza .gal-band { border-image-repeat: round stretch; }\r\n.gal-dialogue.gal-reverse { flex-direction: row-reverse; }\r\n.gal-dialogue.gal-reverse .gal-box .gal-name { left: auto; right: 12px; }\r\n\r\n/* The detective ornament rises above the actual top rail. Keep text just\r\n   below that rail and extend the paper underneath the lower border. */\r\n.gal-scalable.gal-detective .gal-box { padding: 42px 16px 15px 14px; }\r\n\r\n/* Sea and sky artwork uses larger source images and circular apertures. */\r\n.gal-scalable:is(.gal-oceanFish, .gal-skyWings) .gal-box {\r\n  padding: calc(var(--art-top) + 4px) 16px 34px 16px;\r\n}\r\n.gal-scalable:is(.gal-oceanFish, .gal-skyWings) .gal-name {\r\n  top: -24px;\r\n  min-width: 120px;\r\n  padding: 5px 22px;\r\n}\r\n.gal-scalable.gal-reverse:is(.gal-oceanFish, .gal-skyWings) .gal-name {\r\n  right: min(18%, 64px);\r\n}\r\n.round-portrait .gal-initial { border-radius: 50%; }\r\n.round-portrait.gal-gilded-portrait:not(.gal-no-frame) > .pose-viewport {\r\n  border-radius: 50%;\r\n}\r\n.round-portrait.gal-headroom.gal-gilded-portrait:not(.gal-no-frame)::after {\r\n  z-index: 3;\r\n  clip-path: polygon(0 0, 25% 0, 25% 20%, 75% 20%, 75% 0, 100% 0, 100% 100%, 0 100%);\r\n}\r\n.round-portrait.gal-headroom.gal-gilded-portrait:not(.gal-no-frame)::before {\r\n  content: '';\r\n  position: absolute;\r\n  inset: 0;\r\n  background: var(--portrait-art) center / contain no-repeat;\r\n  z-index: 1;\r\n  pointer-events: none;\r\n}\r\n.round-portrait.gal-headroom > .pose-raised { z-index: 2; }\r\n.round-portrait.gal-gilded-portrait:not(.gal-no-frame) > .pose-raised {\r\n  border-radius: 0;\r\n  clip-path: polygon(25% -25%, 75% -25%, 100% 25%, 100% 50%, 96% 70%, 85% 85%, 70% 96%, 50% 100%, 30% 96%, 15% 85%, 4% 70%, 0 50%, 0 25%);\r\n}\r\n@media (max-width: 600px) {\r\n  .gal-scalable.gal-detective .gal-box { padding: 31px 12px 11px 10px; }\r\n  .gal-scalable:is(.gal-oceanFish, .gal-skyWings) .gal-box {\r\n    padding: calc(var(--art-top) + 3px) 12px 27px 10px;\r\n  }\r\n  .gal-scalable:is(.gal-oceanFish, .gal-skyWings) .gal-name {\r\n    top: -20px;\r\n    min-width: 94px;\r\n    padding: 4px 16px;\r\n  }\r\n  .gal-scalable.gal-reverse:is(.gal-oceanFish, .gal-skyWings) .gal-name { right: min(18%, 44px); }\r\n}\r\n\r\n/* The detective's visible rails sit inside the transparent ornament margins. */\r\n.gal-scalable.gal-detective .gal-box { padding: 57px 16px 23px 14px; }\r\n@media (max-width: 600px) {\r\n  .gal-scalable.gal-detective .gal-box { padding: 41px 12px 17px 10px; }\r\n}\r\n\r\n/* Keep the ocean's painted corners at their original proportions. Draw the\r\n   repeating centre waves separately so long boxes never stretch their pixels. */\r\n.gal-scalable.gal-oceanFish .gal-box { --ocean-unit: .4px; }\r\n.gal-scalable.gal-oceanFish .gal-asset-surface::after { content: none; }\r\n.gal-ocean-piece { position: absolute; pointer-events: none; }\r\n.gal-ocean-rail {\r\n  inset: calc(var(--ocean-unit) * 36) calc(var(--ocean-unit) * 5) calc(var(--ocean-unit) * 15);\r\n  border-inline: 2px solid #82adc0;\r\n}\r\n.gal-ocean-edge-top, .gal-ocean-edge-bottom {\r\n  left: calc(var(--ocean-unit) * 115 - 1px);\r\n  right: calc(var(--ocean-unit) * 256 - 1px);\r\n  height: calc(var(--ocean-unit) * 20);\r\n}\r\n.gal-ocean-edge-top { top: calc(var(--ocean-unit) * 26); }\r\n.gal-ocean-edge-bottom { bottom: calc(var(--ocean-unit) * 5); transform: scaleY(-1); }\r\n.gal-ocean-edge-top::before, .gal-ocean-edge-bottom::before,\r\n.gal-ocean-edge-top::after, .gal-ocean-edge-bottom::after {\r\n  content: '';\r\n  position: absolute;\r\n  inset: 0;\r\n  background-size: calc(var(--ocean-unit) * 220) calc(var(--ocean-unit) * 20);\r\n  background-repeat: repeat-x;\r\n}\r\n.gal-ocean-edge-top::before, .gal-ocean-edge-bottom::before {\r\n  background: var(--art-fill);\r\n  mask: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 220 20'%3E%3Cpath d='M0 10 C27.5 10 27.5 2 55 2 S82.5 18 110 10 S137.5 2 165 2 S192.5 10 220 10 V20 H0Z'/%3E%3C/svg%3E\") left top / calc(var(--ocean-unit) * 220) calc(var(--ocean-unit) * 20) repeat-x;\r\n}\r\n.gal-ocean-edge-top::after, .gal-ocean-edge-bottom::after {\r\n  background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 220 20'%3E%3Cpath d='M0 10 C27.5 10 27.5 2 55 2 S82.5 18 110 10 S137.5 2 165 2 S192.5 10 220 10' fill='none' stroke='%236d9fb5' stroke-width='5'/%3E%3Cpath d='M0 10 C27.5 10 27.5 2 55 2 S82.5 18 110 10 S137.5 2 165 2 S192.5 10 220 10' fill='none' stroke='%23c5e1eb' stroke-width='2.2'/%3E%3C/svg%3E\");\r\n}\r\n.gal-ocean-tl, .gal-ocean-tr, .gal-ocean-bl, .gal-ocean-br {\r\n  background-image: var(--frame-art);\r\n  background-repeat: no-repeat;\r\n  background-size: calc(var(--ocean-unit) * 1056) calc(var(--ocean-unit) * 333);\r\n}\r\n.gal-ocean-tl, .gal-ocean-bl { left: 0; width: calc(var(--ocean-unit) * 115); }\r\n.gal-ocean-tr, .gal-ocean-br { right: 0; width: calc(var(--ocean-unit) * 256); }\r\n.gal-ocean-tl, .gal-ocean-tr { top: 0; height: calc(var(--ocean-unit) * 80); }\r\n.gal-ocean-bl, .gal-ocean-br { bottom: 0; height: calc(var(--ocean-unit) * 73); }\r\n.gal-ocean-tl { background-position: left top; }\r\n.gal-ocean-tr { background-position: right top; }\r\n.gal-ocean-bl { background-position: left bottom; }\r\n.gal-ocean-br { background-position: right bottom; }\r\n@media (max-width: 600px) {\r\n  .gal-scalable.gal-oceanFish .gal-box { --ocean-unit: .32px; }\r\n}\r\n@media (max-width: 600px) {\r\n  .gal-music .gal-band { height: 14px; border-width: 0 min(20%, 50px); border-image-width: 0 min(20%, 50px); }\r\n  .gal-yakuza .gal-band { height: 30px; border-width: 0 min(20%, 47px) 0 min(40%, 94px); border-image-width: 0 min(20%, 47px) 0 min(40%, 94px); }\r\n  .gal-yakuza .gal-band-bottom { height: 28px; }\r\n  .gal-scalable.gal-yakuza .gal-asset-surface::after { inset: 30px 2px 28px; }\r\n  .gal-scalable.gal-music .gal-box { padding: 23px 12px 23px; }\r\n  .gal-scalable.gal-yakuza .gal-box { padding: 40px 12px 44px; }\r\n  .gal-scalable.gal-music .gal-name,\r\n  .gal-scalable.gal-yakuza .gal-name { min-width: 96px; left: 8px; padding: 4px 12px; }\r\n  .gal-scalable.gal-music .gal-name { padding-left: 26px; }\r\n}\r\n\r\n/* Fixed-size ornaments and separate nameplates for the two ink themes. */\r\n.gal-scalable:is(.gal-swordsman, .gal-pearLetter) .gal-box {\r\n  padding: 24px 16px;\r\n}\r\n.gal-scalable:is(.gal-swordsman, .gal-pearLetter) .gal-name {\r\n  top: -16px;\r\n  min-width: 120px;\r\n  padding: 4px 18px;\r\n}\r\n.gal-scalable.gal-swordsman .gal-name { padding: 4px 28px 4px 12px; }\r\n.gal-scalable.gal-pearLetter .gal-asset-surface::before {\r\n  background-image: linear-gradient(#f8e4df70, #f8e4df70), var(--paper-art);\r\n  background-size: auto, 128px 128px;\r\n}\r\n.gal-frame-ornament {\r\n  position: absolute;\r\n  left: 50%;\r\n  width: 32px;\r\n  height: 12px;\r\n  transform: translateX(-50%);\r\n  background: var(--frame-ornament) center / contain no-repeat;\r\n  pointer-events: none;\r\n}\r\n.gal-frame-ornament-top { top: 5px; }\r\n.gal-frame-ornament-bottom { bottom: 5px; transform: translateX(-50%) rotate(180deg); }\r\n@media (max-width: 600px) {\r\n  .gal-scalable:is(.gal-swordsman, .gal-pearLetter) .gal-box { padding: 20px 12px; }\r\n  .gal-scalable:is(.gal-swordsman, .gal-pearLetter) .gal-name {\r\n    top: -14px;\r\n    min-width: 92px;\r\n    padding: 3px 12px;\r\n  }\r\n  .gal-frame-ornament { width: 26px; height: 10px; }\r\n  .gal-frame-ornament-top { top: 4px; }\r\n  .gal-frame-ornament-bottom { bottom: 4px; }\r\n}\r\n\r\n";
const QR_SET = '文中氣泡｜設定';
const QR_LABEL = '文中氣泡';
const QR_EVENT = 'inline-bubbles:open';
const QR_COMMAND = `/event-emit event="${QR_EVENT}"`;
async function enableQuickReply(api) {
    if (!api ||
        typeof api.getSetByName !== 'function' ||
        typeof api.listGlobalSets !== 'function' ||
        typeof api.createSet !== 'function' ||
        typeof api.createQuickReply !== 'function' ||
        typeof api.addGlobalSet !== 'function')
        throw Error('无法使用快速回复，请先启用酒馆快速回复功能');
    if (api.settings?.isEnabled === false)
        throw Error('请先在酒馆扩展中启用快速回复');
    let set = api.getSetByName(QR_SET);
    if (!set) {
        await api.createSet(QR_SET, { disableSend: false, injectInput: false, placeBeforeInput: false });
        set = api.getSetByName(QR_SET);
        if (!set)
            throw Error('无法创建快速回复入口');
        api.createQuickReply(QR_SET, QR_LABEL, { message: QR_COMMAND });
    }
    const qr = api.getQrByLabel?.(QR_SET, QR_LABEL);
    if (!qr || qr.message !== QR_COMMAND)
        throw Error('已有同名快速回复集合或按钮内容不同，请检查后再试');
    if (qr.isHidden) {
        if (typeof api.updateQuickReply !== 'function')
            throw Error('无法显示快速回复入口');
        api.updateQuickReply(QR_SET, QR_LABEL, { isHidden: false });
    }
    if (!api.listGlobalSets().includes(QR_SET))
        api.addGlobalSet(QR_SET, true);
}
function disableQuickReply(api) {
    if (!api || typeof api.getSetByName !== 'function' || !api.getSetByName(QR_SET))
        return;
    const qr = api.getQrByLabel?.(QR_SET, QR_LABEL);
    if (!qr || qr.message !== QR_COMMAND)
        return;
    const set = api.getSetByName(QR_SET);
    if (!Array.isArray(set.qrList) || set.qrList.length !== 1) {
        if (typeof api.updateQuickReply !== 'function')
            throw Error('无法安全关闭快速回复入口');
        api.updateQuickReply(QR_SET, QR_LABEL, { isHidden: true });
        return;
    }
    if (api.listGlobalSets?.().includes(QR_SET))
        api.removeGlobalSet(QR_SET);
}
const image = (id) => 'https://771553.xyz/file/studio/' + id + '.png';
// Slices are source pixels, ordered top, right, bottom, left.
// Paper insets are measured at 35% artwork scale.
const scalableArt = {
    swordsman: {
        frame: dialogueAssets['swordsman-frame'], name: dialogueAssets['swordsman-name'],
        portrait: dialogueAssets['swordsman-portrait'], paper: dialogueAssets.paper,
        fill: '#f2e8d9', slice: [65, 45, 65, 45], paperInset: [9, 3, 9, 3],
        portraitInset: [5, 5, 5, 5], nameInk: '#fff2df', textInk: '#302e2b',
        scale: 0.25, smallScale: 0.20,
    },
    pearLetter: {
        frame: dialogueAssets['pear-letter-frame'], name: dialogueAssets['pear-letter-name'],
        portrait: dialogueAssets['pear-letter-portrait'], paper: dialogueAssets.paper,
        ornament: dialogueAssets['pear-letter-ornament'],
        fill: '#f5e5da', slice: [115, 260, 135, 190], paperInset: [11, 5, 9, 5],
        portraitInset: [5, 5, 5, 5], nameInk: '#563e37', textInk: '#49372f',
        scale: 0.20, smallScale: 0.16,
    },
    oceanFish: {
        frame: dialogueAssets['ocean-frame'], name: dialogueAssets['ocean-name'],
        portrait: dialogueAssets['ocean-portrait'], paper: '', fill: '#eaf7fb',
        slice: [80, 180, 73, 115], paperInset: [13, 5, 7, 5],
        portraitInset: [6, 6, 6, 6], nameInk: '#264c5c', textInk: '#263e4a',
        scale: 0.4, smallScale: 0.32, roundPortrait: true,
    },
    skyWings: {
        frame: dialogueAssets['sky-frame'], name: dialogueAssets['sky-name'],
        portrait: dialogueAssets['sky-portrait'], paper: '', fill: '#f1f7ff',
        slice: [170, 365, 160, 150], paperInset: [26, 14, 7, 6],
        portraitInset: [6, 6, 6, 6], nameInk: '#344c68', textInk: '#304359',
        scale: 0.2, smallScale: 0.16, roundPortrait: true,
    },
    music: {
        frame: dialogueAssets['music-frame'], name: dialogueAssets['music-name'],
        portrait: dialogueAssets['music-portrait'], paper: '', fill: '#f4e6d9',
        slice: [105, 390, 105, 390], paperInset: [40, 9, 38, 9],
        portraitInset: [7, 7, 7, 7], nameInk: '#302018',
    },
    yakuza: {
        frame: dialogueAssets['yakuza-frame'], name: dialogueAssets['yakuza-name'],
        portrait: dialogueAssets['yakuza-portrait'], paper: '', fill: '#090708',
        slice: [225, 350, 205, 700], paperInset: [75, 9, 66, 9],
        portraitInset: [7, 7, 7, 7], nameInk: '#302018',
    },
    detective: {
        frame: image('xwT80aBskiep8bPf'), name: image('41upCeDPjba6dKXo'),
        portrait: image('Am4ci72htjjB5iY4'), paper: image('3Pzh35ln1Xt3ySlF'),
        slice: [180, 280, 36, 36], paperInset: [34, 4, 4, 4],
        portraitInset: [8, 8, 8, 8], nameInk: '#30251b',
    },
    inkPuppy: {
        frame: image('jm4uB3l4d79hLyZK'), name: image('dyMWyIGrgT9gEQ1x'),
        portrait: image('W1o94jMR9wyHEnyC'), paper: image('cHM23xYpMZldnBB8'),
        slice: [135, 280, 34, 30], paperInset: [38, 23, 13, 8],
        portraitInset: [17.5, 13, 12.5, 12], nameInk: '#ffffff',
    },
    jadeNoir: {
        frame: image('ahlJVBIrXtI1FlFE'), name: image('pQwyWzAN6VUacwv5'),
        portrait: image('eWDQUS9voQKCOF2I'), paper: image('rUFf5l5ZFIKIAi5x'),
        slice: [195, 195, 32, 28], paperInset: [42, 8, 11, 7],
        portraitInset: [6, 6, 6, 5], nameInk: '#f6e9d3',
    },
    blackTerminal: {
        frame: image('phK5yhkpw09Y63jr'), name: image('l73HYHqrHcip70Jo'),
        portrait: image('0KSPeERrariGHNMm'), paper: image('MKkEaX1MSLLwmPhs'),
        slice: [95, 215, 35, 30], paperInset: [30, 9, 11, 8],
        portraitInset: [6, 6, 6, 6], nameInk: '#b9f38a',
    },
};
function getScalableArt(key) {
    return Object.hasOwn(scalableArt, key) ? scalableArt[key] : undefined;
}
function applyScalableArt(box, art) {
    const css = box.style;
    if (art === scalableArt.music || art === scalableArt.yakuza) {
        for (const edge of ['top', 'bottom']) {
            css.setProperty('--band-' + edge, 'url("' + art.frame.replace('-frame.png', '-' + edge + '-full.png') + '")');
        }
        for (const corner of ['tl', 'tr', 'bl', 'br']) {
            css.setProperty('--corner-' + corner, 'url("' + art.frame.replace('-frame.png', '-' + corner + '-clean.png') + '")');
        }
    }
    css.setProperty('--frame-art', 'url("' + art.frame + '")');
    css.setProperty('--paper-art', art.paper ? 'url("' + art.paper + '")' : 'none');
    if (art.fill)
        css.setProperty('--art-fill', art.fill);
    css.setProperty('--name-art', 'url("' + art.name + '")');
    css.setProperty('--art-slice', art.slice.join(' '));
    css.setProperty('--name-ink', art.nameInk);
    if (art.ornament)
        css.setProperty('--frame-ornament', 'url("' + art.ornament + '")');
    const px = (values, factor) => values.map(n => Math.round(n * factor) + 'px').join(' ');
    const scale = art.scale ?? 0.35, smallScale = art.smallScale ?? 0.25;
    css.setProperty('--art-width-desktop', px(art.slice, scale));
    css.setProperty('--art-width-small', px(art.slice, smallScale));
    css.setProperty('--paper-inset-desktop', px(art.paperInset, 1));
    css.setProperty('--paper-inset-small', px(art.paperInset, smallScale / scale));
    css.setProperty('--art-top-desktop', Math.round(art.slice[0] * scale) + 'px');
    css.setProperty('--art-top-small', Math.round(art.slice[0] * smallScale) + 'px');
    css.setProperty('--paper-top-desktop', art.paperInset[0] + 'px');
    css.setProperty('--paper-top-small', Math.round(art.paperInset[0] * smallScale / scale) + 'px');
    css.setProperty('--ornament-clear', Math.round(art.slice[1] * scale) + 'px');
    css.setProperty('--ornament-drop', Math.max(0, Math.round(art.slice[0] * scale - art.paperInset[0])) + 'px');
    css.setProperty('--ornament-clear-small', Math.round(art.slice[1] * smallScale) + 'px');
    css.setProperty('--ornament-drop-small', Math.max(0, Math.round((art.slice[0] * scale - art.paperInset[0]) * smallScale / scale)) + 'px');
}
function portraitInset(art) {
    return art.portraitInset.map(n => n + '%').join(' ');
}
const VERSION = '0.34.24';
const stationeryArt = {
    pinkcat: {
        frame: 'https://771553.xyz/file/studio/mllEciKRTDcoS9fQ.png',
        name: 'https://771553.xyz/file/studio/MI6uKNQ3BZU8INuC.png',
        portrait: 'https://771553.xyz/file/studio/gNMRcAhsIR7gUptE.png',
        paper: 'https://771553.xyz/file/studio/PDx00OBjEIxY7J0d.png',
    },
    bluedog: {
        frame: 'https://771553.xyz/file/studio/96nV8IE0beM7I3EP.png',
        name: 'https://771553.xyz/file/studio/62KrgHslkyeRz3kt.png',
        portrait: 'https://771553.xyz/file/studio/68n9KIUBD7ZKeZg4.png',
        paper: 'https://771553.xyz/file/studio/OrqnF3z6wJD4LxqV.png',
    },
    school: {
        frame: 'https://771553.xyz/file/studio/ueXxlTiybVGLfxYP.png',
        name: 'https://771553.xyz/file/studio/l8hmRPNf3N1MQ410.png',
        portrait: 'https://771553.xyz/file/studio/U0HEsmyGLMmqba7q.png',
        paper: 'https://771553.xyz/file/studio/3yv8rThmB2DpRMla.png',
    },
    warmwano: {
        frame: 'https://771553.xyz/file/studio/ojGyNPK2cQhfimYR.png',
        name: 'https://771553.xyz/file/studio/hzH4SnzBDc55620j.png',
        portrait: 'https://771553.xyz/file/studio/qCb3LY0EkLcNVCFE.png',
        paper: 'https://771553.xyz/file/studio/hlDyQ0cdqyF3Gt01.png',
    },
};
const tarotArt = {
    chariot: {
        frame: dialogueAssets['chariot-frame-release'],
        name: 'https://771553.xyz/file/studio/prjqb0yXRw024JiV.png',
        portrait: 'https://771553.xyz/file/studio/R30M3pM7GkLgLzam.png',
        paper: 'https://771553.xyz/file/studio/J5Lj3lSCwN7AKsbA.png',
    },
    luna: {
        frame: 'https://771553.xyz/file/studio/Bd2E2kLuBTPdYNaZ.png',
        name: 'https://771553.xyz/file/studio/XPMIHXi1vYj1NPvT.png',
        portrait: 'https://771553.xyz/file/studio/pzwLS3a0JozDqKUi.png',
        paper: 'https://771553.xyz/file/studio/BZnqdU0Pt6KT4HjE.png',
    },
};
const jewelArt = {
    crimson: {
        frame: dialogueAssets['crimson-frame-clean'], top: dialogueAssets['crimson-top'], bottom: dialogueAssets['crimson-bottom'],
        name: 'https://771553.xyz/file/studio/zGeTWfyD5Re1PKMK.png',
        portrait: 'https://771553.xyz/file/studio/WIIrDHIcdenpbSqn.png',
        paper: 'https://771553.xyz/file/studio/6qVHJDYwBdOiOiuz.png',
    },
    sapphire: {
        frame: dialogueAssets['ivory-sapphire-frame-clean'], top: dialogueAssets['ivory-sapphire-top'], bottom: dialogueAssets['ivory-sapphire-bottom'],
        name: 'https://771553.xyz/file/studio/Adc8s59T8eTpWhis.png',
        portrait: 'https://771553.xyz/file/studio/cXcrYFntnTU3b0M2.png',
        paper: 'https://771553.xyz/file/studio/NzJeA4OefSK0LKvf.png',
    },
};
const daylightArt = {
    // The uploaded panel has a flat base. Keep the original angled panel until its corrected URL is available.
    frame: dialogueAssets.daylightFrame,
    paper: 'https://771553.xyz/file/studio/1fj5XubX0LfQHDNJ.png',
    name: 'https://771553.xyz/file/studio/LOmRMIK0gJy37eZ0.png',
    portrait: 'https://771553.xyz/file/studio/BKYBHS1loj37LaLP.png',
};
const gufengArt = {
    frame: 'https://771553.xyz/file/studio/eNceSkILeAaFxgpV.png',
    paper: 'https://771553.xyz/file/studio/4oXVSHmTTWVd7D9A.png',
    name: 'https://771553.xyz/file/studio/zCsgWRMODTKW2uHN.png',
    portrait: 'https://771553.xyz/file/studio/XEq4tXOVuxTOTbNH.png',
};
const BASE = 'https://raw.githubusercontent.com/konggirljin/sillytavern-ws-textbeautifier/main/';
const CONTENTS = 'https://api.github.com/repos/konggirljin/sillytavern-ws-textbeautifier/contents/';
function customRules(input) {
    if (typeof input !== 'string' ||
        input.length > 48000 ||
        /[@\\]|url\s*\(|image(-set)?\s*\(|:host|::slotted|\/\*|position\s*:\s*(fixed|sticky)/i.test(input))
        throw Error();
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(input);
    if (!sheet.cssRules.length)
        throw Error();
    return Array.from(sheet.cssRules, r => {
        if (!(r instanceof CSSStyleRule) || r.cssRules?.length || !r.style.length)
            throw Error();
        const sel = r.selectorText
            .split(',')
            .map(x => {
            if (!x.trim().startsWith('.'))
                throw Error();
            return 'article.custom ' + x.trim();
        })
            .join(',');
        return sel + '{' + r.style.cssText + '}';
    }).join('\n');
}
const skin = {
    incoming: '#ffffff',
    out: '#d9fdd3',
    leftInk: '#252525',
    rightInk: '#252525',
    edge: '#bbbaba',
    stroke: 0,
    font: 'sans',
    curve: 9,
    size: 16,
    gap: 6,
};
const fonts = {
    sans: 'inherit',
    serif: 'Georgia, PMingLiU, serif',
    script: '"Monotype Corsiva","Apple Chancery","URW Chancery L",cursive',
    kai: 'KaiTi, DFKai-SB, STKaiti, serif',
    oldsong: '"KingHwaOldSong", "Songti TC", serif',
    yuanti: '"寒蝉全圆体", sans-serif',
    pixel: '"Fusion Pixel 12px Mono latin", monospace',
    shaohua: '"PING FANG SHAO HUA", KaiTi, serif',
    abbrfes: '"AbbrFesFont", KaiTi, serif',
};
const fontNames = {
    sans: '無襯線',
    serif: '襯線',
    script: '西洋手寫',
    kai: '楷書',
    oldsong: '京華老宋體',
    yuanti: '寒蟬全圓體',
    pixel: 'Fusion Pixel',
    shaohua: '平方韶華（簡體）',
    abbrfes: '手寫字體（繁體）',
};
const fontUrls = {
    oldsong: '309',
    yuanti: '3',
    pixel: '570',
    shaohua: '157',
    abbrfes: '614',
};
// Fixed-size vector ornaments keep their proportions as the dialogue grows.
const dialogueArt = {
    galgame: '<path d="M25 3 Q27 16 39 19 Q27 21 25 35 Q22 22 10 19 Q22 16 25 3Z"/><path d="M8 3 Q9 9 15 10 Q9 11 8 17 Q7 11 2 10 Q7 9 8 3Z"/><path d="M3 29 Q13 23 19 30 M32 34 Q39 29 46 30" fill="none" stroke="currentColor" stroke-width="1.3"/><circle cx="39" cy="7" r="2"/>',
    modern: '<path d="M2 30 H9 L13 22 L18 34 L23 13 L28 28 H34 L39 20 H45" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="39" cy="9" r="2"/>',
    fantasy: '<path d="M4 34 L15 23 L21 28 L31 17 L45 34 M2 37 H46 M10 32 L15 27 L19 31 M25 26 L31 21 L36 27" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M17 23 V13 L21 9 L25 13 V23 M15 14 L21 6 L27 14 M20 22 V17 H23 V22" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M33 3 L34 7 L38 8 L34 9 L33 13 L32 9 L28 8 L32 7Z"/>',
    gufeng: '<path d="M5 39 Q16 23 32 3 M12 38 Q25 28 41 18 M16 25 L12 15 M23 17 L31 17 M20 32 L26 32" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M15 19 Q5 16 4 7 Q14 10 15 19Z M23 15 Q24 5 34 2 Q32 12 23 15Z M27 13 Q36 8 44 11 Q37 17 27 13Z M17 24 Q9 24 3 19 Q12 18 17 24Z M27 27 Q31 19 39 18 Q35 26 27 27Z M30 27 Q40 26 45 31 Q36 32 30 27Z"/>',
    comic: '<path d="M28 2 L12 21 H23 L18 36 L40 14 H27 L33 2Z"/><circle cx="6" cy="9" r="2"/><circle cx="8" cy="29" r="2"/><path d="M39 29 l6 3 M37 4 l5 -2" fill="none" stroke="currentColor" stroke-width="2"/>',
};
function validateSkin(v) {
    if (v?.format !== 'bubble-v1')
        throw Error();
    const clean = { ...skin };
    for (const [key, base] of Object.entries(skin)) {
        const value = v[key];
        if (typeof base === 'number'
            ? !Number.isInteger(value) || value < (key === 'size' ? 12 : 0) || value > (key === 'stroke' ? 4 : 24)
            : typeof value !== 'string' || (key === 'font' ? !Object.hasOwn(fonts, value) : !/^#[a-f0-9]{6}$/i.test(value)))
            throw Error();
        Object.assign(clean, { [key]: value });
    }
    return clean;
}
const defaults = {
    ...skin,
    theme: 0,
    customCSS: '',
    autoUpdate: false,
    promptInjectionEnabled: true,
    individualFrames: false,
    exportAll: true,
    dialogueStyle: 'galgame',
    dialogueBase: 'galgame',
    dialogueEnabled: false,
    dialogueExpressions: false,
    dialogueCustom: false,
    dialogueSize: 16,
    dialogueGap: 14,
    dialogueCurve: 8,
    dialogueFont: 'serif',
    dialogueFontOverride: false,
    dialogueTextColor: '#f8f5ed',
    dialogueBubbleColor: '#263934',
    dialogueBorderColor: '#b9a68b',
    dialogueBorderWidth: 1,
    dialogueCSS: '',
    dialogueThemes: [],
    activeDialogueTheme: -1,
    dialogueAvatarShape: 'circle',
    dialoguePortraitSize: 76,
    dialoguePortraitFrame: 'auto',
    textLanguage: 'story',
    textLanguageCustom: '',
    avatarShape: 'circle',
    customBase: 5,
    customThemes: [],
    activeTheme: -1,
    activePlan: '',
    plans: [],
    gap: 6,
    lang: 'zh-Hant',
    size: 16,
    curve: 9,
    right: true,
    avatar: true,
    names: true,
    clock: true,
    read: true,
    voice: true,
    trans: false,
    media: false,
    contacts: [],
};
const themes = ['WhatsApp', 'iMessage', 'WeChat', 'Instagram', 'Novel', 'Custom', '西方奇幻', '古風'];
const palettes = [
    ['#ffffff', '#d9fdd3'],
    ['#e9e9eb', '#0975eb'],
    ['#ffffff', '#afe47d'],
    ['#303030', '#803bee'],
    ['#faf9f4', '#e8e1d4'],
    undefined,
    ['#f5dfae', '#e8c78b'],
    ['#fffaf0', '#dceae1'],
];
const norm = (x) => x.normalize('NFKC').trim().toLowerCase().replace(/\s+/g, ' ');
const safePic = (x) => (/^(https:\/\/|data:image\/(?:png|jpeg|webp|gif);base64,|\/(?!\/))/i.test(x) ? x : '');
const esc = (x) => x.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
const validCode = (x) => typeof x === 'string' && /^[\p{L}\p{M}\p{N}_-]{1,48}$/u.test(x);
function positionPortrait(image, pose) {
    // Transparent sprites should remain fully visible. Opaque portraits fill the frame.
    if (!image.dataset.fitChecked) {
        image.dataset.fitChecked = '1';
        const inspect = async () => {
            const canvas = image.ownerDocument.createElement('canvas');
            canvas.width = canvas.height = 32;
            const ctx = canvas.getContext('2d', { willReadFrequently: true });
            if (!ctx || !image.naturalWidth)
                return;
            const check = (source) => {
                ctx.clearRect(0, 0, 32, 32);
                ctx.drawImage(source, 0, 0, 32, 32);
                const pixels = ctx.getImageData(0, 0, 32, 32).data;
                for (let i = 3; i < pixels.length; i += 4) {
                    if (pixels[i] < 240) {
                        image.classList.add('portrait-transparent');
                        break;
                    }
                }
            };
            try {
                check(image);
            }
            catch {
                // Retry remote images with CORS when the host permits pixel access.
                try {
                    const response = await fetch(image.src, { mode: 'cors', credentials: 'omit' });
                    if (!response.ok)
                        return;
                    const bitmap = await createImageBitmap(await response.blob());
                    try {
                        canvas.width = canvas.height = 32;
                        check(bitmap);
                    }
                    finally {
                        bitmap.close();
                    }
                }
                catch {
                    // Hosts without CORS permission use the opaque portrait layout.
                }
            }
        };
        if (image.complete && image.naturalWidth)
            inspect();
        else
            image.addEventListener('load', inspect, { once: true });
    }
    const limit = (value, min, max, fallback) => Number.isFinite(value) ? Math.max(min, Math.min(max, value)) : fallback;
    const x = limit(pose.x, -70, 70, 0);
    const y = limit(pose.y, -70, 70, 0);
    const zoom = limit(pose.zoom, 1, 4, 1);
    image.style.transform = 'translate(' + x + '%, ' + y + '%) scale(' + zoom + ')';
    image.parentElement?.classList.toggle('pose-raised', pose.popout === true);
}
function validPortraits(items) {
    if (items === undefined)
        return true;
    return (Array.isArray(items) &&
        items.every(x => x && validCode(x.code) && typeof x.src === 'string' && safePic(x.src)) &&
        new Set(items.map(x => norm(x.code))).size === items.length);
}
function portraitName(source, contact, used) {
    let file = source.split(/[?#]/)[0].split('/').pop() || '';
    try {
        file = decodeURIComponent(file);
    }
    catch { }
    file = file.replace(/\.[a-z0-9]{2,5}$/i, '').normalize('NFKC');
    const prefix = [contact.name, ...contact.aliases.split(/[,，]/)]
        .map(norm)
        .filter(Boolean)
        .sort((a, b) => b.length - a.length)
        .find(x => file.toLowerCase().startsWith(x) && file.length > x.length);
    const base = (file
        .slice(prefix?.length || 0)
        .replace(/[^\p{L}\p{M}\p{N}_-]+/gu, '_')
        .replace(/^[-_]+|[-_]+$/g, '') || 'pose').slice(0, 40);
    let code = base;
    for (let i = 2; used.has(norm(code)); i++)
        code = base + '_' + i;
    used.add(norm(code));
    return code;
}
function parse(line) {
    const gal = line.match(/^\s*\[\[(?:dialogue|gal)\|([^\]|\n]{1,64})\|([^\]|\n]{1,48})\]\]\s*[:：]\s*(.+?)\s*$/i);
    if (gal)
        return { theme: -1, who: gal[1].trim(), body: gal[3].trim(), pose: gal[2].trim() };
    const compact = line.match(/^\s*\[\[([^\]|\n]{1,64})\|([^\]|\n]{1,48})\]\]\s*[:：]\s*(.+?)\s*$/i);
    if (compact && !/^(?:text|wa|im|wc|ins|novel|custom|fantasy|gufeng)$/i.test(compact[1].trim())) {
        return { theme: -1, who: compact[1].trim(), body: compact[3].trim(), pose: compact[2].trim() };
    }
    const m = line.match(/^\s*\[\[(?:((?:text|wa|im|wc|ins|novel|custom|fantasy|gufeng))\|)?([^\[\]|\n]{1,113})\]\]\s*[:：]\s*(.+?)\s*$/i);
    if (!m || !m[2].trim() || !m[3].trim())
        return;
    return {
        theme: ['wa', 'im', 'wc', 'ins', 'novel', 'custom', 'fantasy', 'gufeng'].indexOf(m[1]?.toLowerCase()),
        who: m[2].trim(),
        body: m[3].trim(),
        bare: !m[1],
    };
}
function dialogueFor(settings, contact) {
    return contact?.dialogueMode === 'on' || (contact?.dialogueMode !== 'off' && settings.dialogueEnabled);
}
function expressionsFor(settings, contact) {
    return contact?.usePortraits ?? settings.dialogueExpressions;
}
function dialogueEntries(settings, contacts) {
    return contacts.filter(c => dialogueFor(settings, c) && c.name.trim()).map(c => {
        const codes = expressionsFor(settings, c) ? (c.portraits || []).map(p => p.code).filter(Boolean) : [];
        return c.name.trim() + (codes.length ? ': ' + codes.join(', ') : '');
    });
}
function dialoguePortrait(enabled, contact, code) {
    if (!enabled || !contact || !code)
        return undefined;
    return contact.portraits?.find(portrait => norm(portrait.code) === norm(code));
}
const dialogueOptions = [
    ['galgame', 'Galgame', '#f5d4e3', '#b96085'],
    ['modern', '現代', '#eeeeee', '#222222'],
    ['daylightPaper', '通用（白天）', '#f1dfce', '#554338'],
    ['crimson', '黑紅鎏金', '#242024', '#a72038'],
    ['sapphire', '白藍金', '#f3eae1', '#2454b1'],
    ['music', '音樂黑膠', '#f4e6d9', '#722638'],
    ['yakuza', '如龍', '#19171a', '#a72038'],
    ['chariot', '戰車', '#eee1ce', '#25221e'],
    ['luna', 'Luna', '#eee6fa', '#7960b2'],
    ['pinkcat', '粉色小猫', '#ffe2df', '#df8392'],
    ['bluedog', '蓝色小狗', '#e0eff9', '#b9814c'],
    ['school', '校园手帐', '#edf2d3', '#79a77e'],
    ['warmwano', '和风拼贴', '#f5e3d0', '#c86b5d'],
    ['detective', '警探', '#e9d8bb', '#28364b'],
    ['inkPuppy', '黑白小狗', '#ffffff', '#252525'],
    ['jadeNoir', '以和為貴', '#d5c8b9', '#ac2437'],
    ['blackTerminal', '黑客終端', '#e1e1e1', '#397c25'],
    ['oceanFish', '海洋小魚', '#eaf7fb', '#4386a5'],
    ['skyWings', '有腳小鳥', '#f1f7ff', '#91b7da'],
    ['swordsman', '劍客的劍', '#f2e8d9', '#344251'],
    ['pearLetter', '梨花箋', '#f5e5da', '#a4a37c'],
    ['fantasyVellum', '西方奇幻', '#fff1cd', '#95642f'],
    ['gufengInk', '古風水墨', '#f5eddd', '#34342f'],
    ['comic', '漫畫', '#ffffff', '#ffe88c'],
];
function storeTheme(list, item) {
    const key = norm(item.name);
    const found = list.findIndex(theme => norm(theme.name) === key);
    const position = found < 0 ? list.length : found;
    list[position] = item;
    return position;
}
function dialogueSettings(theme) {
    return {
        dialogueStyle: 'custom',
        dialogueCustom: true,
        dialogueCSS: theme.css,
        dialogueBase: theme.base ?? 'galgame',
        dialogueAvatarShape: theme.avatarShape ?? 'circle',
        dialoguePortraitSize: theme.portrait?.size ?? 76,
        dialoguePortraitFrame: theme.portrait?.frame === 'none' ? 'none' : 'auto',
        dialogueBubbleColor: theme.data.incoming,
        dialogueTextColor: theme.data.leftInk,
        dialogueBorderColor: theme.data.edge,
        dialogueBorderWidth: theme.data.stroke,
        dialogueCurve: theme.data.curve,
        dialogueSize: theme.data.size,
        dialogueGap: theme.data.gap,
        dialogueFont: theme.data.font,
        dialogueFontOverride: true,
    };
}
function forSpeaker(settings, owner) {
    const choice = owner?.frameChoice;
    if (!settings.individualFrames || !choice)
        return settings;
    if (choice.startsWith('saved:')) {
        const theme = settings.dialogueThemes.find(item => norm(item.name) === choice.slice(6));
        return theme ? { ...settings, ...dialogueSettings(theme) } : settings;
    }
    if (!dialogueOptions.some(([id]) => id === choice))
        return settings;
    return { ...settings, dialogueStyle: choice, dialogueCustom: false, dialogueCSS: '',
        dialogueFontOverride: false, dialoguePortraitSize: defaults.dialoguePortraitSize,
        dialoguePortraitFrame: defaults.dialoguePortraitFrame };
}
$(() => {
    const doc = window.parent.document, api = window.parent.quickReplyApi;
    const vars = { type: 'script', script_id: getScriptId() };
    const stored = getVariables(vars).bubbles;
    let s = {
        ...defaults,
        ...stored,
        dialogueStyle: stored?.dialogueStyle === 'fantasy' ? 'fantasyVellum' : stored?.dialogueStyle === 'gufeng' ? 'gufengInk' : stored?.dialogueStyle ?? defaults.dialogueStyle,
        dialogueEnabled: stored?.dialogueEnabled ?? !!stored?.contacts?.some(c => c.usePortraits),
        promptInjectionEnabled: stored?.promptInjectionEnabled ?? true,
    };
    if (s.theme === 5 && s.activeTheme < 0) {
        const data = Object.fromEntries(Object.keys(skin).map(key => [key, s[key]]));
        s.customThemes = [
            ...s.customThemes,
            { name: '原有自訂氣泡', data, css: s.customCSS, base: s.customBase, avatarShape: s.avatarShape },
        ];
        s.activeTheme = s.customThemes.length - 1;
    }
    if (s.dialogueCustom && s.activeDialogueTheme < 0) {
        const base = s.dialogueStyle === 'custom' ? s.dialogueBase : s.dialogueStyle;
        const data = {
            ...skin,
            incoming: s.dialogueBubbleColor,
            leftInk: s.dialogueTextColor,
            edge: s.dialogueBorderColor,
            stroke: s.dialogueBorderWidth,
            curve: s.dialogueCurve,
            size: s.dialogueSize,
            gap: s.dialogueGap,
            font: s.dialogueFont,
        };
        s.dialogueThemes = [
            ...s.dialogueThemes,
            { name: '原有自訂對白框', data, css: s.dialogueCSS, base, avatarShape: s.dialogueAvatarShape },
        ];
        s.dialogueStyle = 'custom';
        s.dialogueBase = base;
        s.activeDialogueTheme = s.dialogueThemes.length - 1;
    }
    const legacyPlan = s.activePlan;
    const scope = () => SillyTavern.characters?.[Number(SillyTavern.characterId)]?.avatar || SillyTavern.name2 || '';
    const chatKey = (id = SillyTavern.getCurrentChatId?.()) => id ? 'chat:' + JSON.stringify([scope(), id.replace(/\.jsonl$/i, '')]) : '';
    const savedChatPlan = () => {
        const value = typeof SillyTavern.chatMetadata?.bubble_active_plan === 'string'
            ? SillyTavern.chatMetadata.bubble_active_plan
            : legacyPlan;
        if (!value || value === '@global' || value === chatKey())
            return value;
        return s.plans.includes(value) || s.contacts.some(c => c.scope === value) ? value : '';
    };
    s.activePlan = savedChatPlan();
    const title = (k) => {
        if (!k)
            return '全域';
        if (!k.startsWith('chat:'))
            return '角色卡 · ' + k;
        try {
            return JSON.parse(k.slice(5)).reverse().join(' · ');
        }
        catch {
            return k;
        }
    };
    let selected = '', editing = false;
    const tr = (tw, cn, en) => (s.lang === 'en' ? en : s.lang === 'zh-Hans' ? cn : tw);
    function notice(body) {
        let [event, x, y] = body.split('|');
        const add = body.match(/^(.+?)\s*(?:已將|已将|將|将|added )\s*(.+?)\s*(?:新增至群組|新增到群組|添加到群组|加入群組|加入群组|to the group)$/i);
        const left = body.match(/^(.+?)\s*(?:已退出群組|已退出群组|left the group)$/i);
        const rename = body.match(/^(.+?)\s*(?:已將群組名稱改為|已将群组名称改为|renamed the group to )\s*(.+)$/i);
        if (add)
            [event, x, y] = ['add', add[1], add[2]];
        if (left)
            [event, x] = ['leave', left[1]];
        if (rename)
            [event, x, y] = ['rename', rename[1], rename[2]];
        const join = body.match(/^(.+?)\s*(?:已加入群組|已加入群组|joined the group)$/i);
        const remove = body.match(/^(.+?)\s*(?:已將|已将|removed )\s*(.+?)\s*(?:移出群組|移出群组|from the group)$/i);
        if (join)
            [event, x] = ['join', join[1]];
        if (remove)
            [event, x, y] = ['remove', remove[1], remove[2]];
        if (!x)
            return body;
        if (event === 'leave')
            return x + tr(' 已退出群組', ' 已退出群组', ' left the group');
        if (event === 'join')
            return x + tr(' 已加入群組', ' 已加入群组', ' joined the group');
        if (!y)
            return body;
        if (event === 'add')
            return tr(x + ' 已將 ' + y + ' 新增到群組', x + ' 已将 ' + y + ' 添加到群组', x + ' added ' + y + ' to the group');
        if (event === 'rename')
            return x + tr(' 已將群組名稱改為 ', ' 已将群组名称改为 ', ' renamed the group to ') + y;
        if (event === 'remove')
            return tr(x + ' 已將 ' + y + ' 移出群組', x + ' 已将 ' + y + ' 移出群组', x + ' removed ' + y + ' from the group');
        return body;
    }
    const availableContacts = (settings = s) => settings.contacts
        .filter(c => settings.activePlan
        ? c.scope === (settings.activePlan === '@global' ? '' : settings.activePlan)
        : c.scope === chatKey() || !c.scope || c.scope === scope())
        .sort((a, b) => Number(b.scope === chatKey()) - Number(a.scope === chatKey()) || Number(!!b.scope) - Number(!!a.scope));
    const person = (raw) => {
        const key = norm(raw), user = SillyTavern.name1 || 'User', char = SillyTavern.name2 || 'Char';
        const contacts = availableContacts();
        const self = key === norm(user) || key === 'user' || key === '我';
        const match = self
            ? contacts.find(c => norm(c.name) === norm(user)) || contacts.find(c => c.user)
            : contacts.find(c => [c.name, ...c.aliases.split(/[,，]/)].some(x => norm(x) === key));
        const candidates = [...new Set([user, char, ...contacts.map(c => c.name)])].filter(n => norm(n).startsWith(key));
        const name = match?.name ||
            (['user', '我', norm(user)].includes(key)
                ? user
                : ['char', norm(char)].includes(key)
                    ? char
                    : key.length >= 3 && candidates.length === 1
                        ? candidates[0]
                        : raw);
        const c = match || contacts.find(x => norm(x.name) === norm(name));
        const me = self || c?.user || norm(name) === norm(user) || key === 'user';
        let pic = c?.pic || '';
        if (!pic)
            try {
                pic = (me ? getPersonaAvatarPath('current') : getCharAvatarPath(name === char ? 'current' : name)) || '';
            }
            catch { }
        return { me, name, label: c?.display || name, pic, contact: c };
    };
    const promptIds = [
        'bubble-text-format-' + vars.script_id,
        'bubble-text-language-' + vars.script_id,
        'bubble-special-dialogue-' + vars.script_id,
        'bubble-portraits-' + vars.script_id,
    ];
    const standardTextPrompt = `只在劇情中出現手機或網絡通訊時使用以下特殊text messages格式。每則訊息獨立一行，正文與對白、社交帳號一律照常寫。
[[text|發言者名字]]: 訊息
引用用戶已發出的訊息時直接用用戶面具名字{{user}}，連續訊息不空行。單句也適用。時間已知才可在冒號後加 [HH:MM]。例：
[[text|Mat]]: [03:01] You awake?
[[text|Mat]]: I can't sleep.
群聊開頭加 [[text|group]]: 群名，之後照常逐行寫。系統通知用 [[text|system]]: 通知，時間分隔用 [[text|time]]: 時間。平台正常省略，劇情**明確指定**通信軟件時可寫 [[wa|發言者名稱]]: 訊息。（平台代碼 wa、im、wc、ins。分別爲whatsapp, imessage, wechat, insta）敘事另起一行。
特殊訊息仍需 [[text|發言者名字]]: 前綴，內容按情境選擇下列一種格式
[voice|12s|語音逐字稿]
[location|地點名稱|緯度,經度]
[contact|姓名|電話]
[deleted]
[missed_call]
[call|03:24]
[video_call|12:38]
[reply|引用原文|回覆]
[transfer|HKD|500]
[file|文件名]
群組系統事件請使用以下固定格式，其他通知仍可使用 [[text|system]]: 自由文字。
[[text|system]]: add|邀請者|新成員
[[text|system]]: remove|操作者|被移除者
[[text|system]]: join|加入者
[[text|system]]: leave|退出者
[[text|system]]: rename|操作者|新群名`;
    function clearLegacyPromptVariables() {
        const variables = SillyTavern.chatMetadata?.variables;
        if (!variables)
            return;
        let changed = false;
        for (const key of ['bubble_gal_instruction', 'bubble_text_instruction']) {
            if (Object.prototype.hasOwnProperty.call(variables, key)) {
                delete variables[key];
                changed = true;
            }
        }
        if (changed)
            void SillyTavern.saveMetadata().catch(error => console.warn('文中氣泡：清理舊提示詞變數失敗', error));
    }
    function syncPortraitPrompt(settings = s) {
        if (typeof uninjectPrompts === 'function')
            uninjectPrompts(promptIds);
        clearLegacyPromptVariables();
        if (!settings.promptInjectionEnabled || !SillyTavern.getCurrentChatId?.() || typeof injectPrompts !== 'function')
            return;
        const entries = dialogueEntries(settings, availableContacts(settings));
        const language = settings.textLanguageCustom.trim().slice(0, 40);
        const textLanguageRules = {
            story: '所有{{text}}信息跟随正文语言发送，不受双语对白影响。（除非是双语对白那个选项！）',
            zh: '所有{{text}}信息以中文发送，不受双语对白影响。（除非是双语对白那个选项！）',
            yue: '所有{{text}}信息以粤语发送，不受双语对白影响。（除非是双语对白那个选项！）',
            en: '所有{{text}}信息以英文发送，不受双语对白影响。（除非是双语对白那个选项！）',
            ja: '所有{{text}}信息以日文发送，不受双语对白影响。（除非是双语对白那个选项！）',
            ko: '所有{{text}}信息以韩文发送，不受双语对白影响。（除非是双语对白那个选项！）',
            bilingual: '所有{{text}}信息使用双语发送。',
            custom: language ? '所有{{text}}信息以' + language + '发送，不受双语对白影响。（除非是双语对白那个选项！）' : '',
        };
        const prompts = [
            { id: promptIds[0], position: 'in_chat', depth: 4, role: 'system', content: standardTextPrompt },
        ];
        const textRule = textLanguageRules[settings.textLanguage] || '';
        if (textRule)
            prompts.push({ id: promptIds[1], position: 'in_chat', depth: 4, role: 'system', content: textRule });
        if (entries.length) {
            prompts.push({
                id: promptIds[2],
                position: 'in_chat',
                depth: 4,
                role: 'system',
                content: '<specialdialogueformatting>\n以下特殊角色的對白須使用特殊格式，每句台詞獨立一行。\n基本格式：\n[[角色名字]]: 台詞\n若角色有提供表情代碼，可在需要切換表情時使用：\n[[角色名字|表情代碼]]: 台詞\n下列特殊角色都須使用特殊格式。沒有表情代碼的角色只寫名字。旁白及其他角色的對白照常書寫。網絡訊息繼續使用 [[text|發言者名字]]: 訊息。\n\n特殊角色&可用表情代碼（如有）：\n' +
                    entries.join('\n') +
                    '\n</specialdialogueformatting>',
            });
        }
        injectPrompts(prompts);
    }
    function special(body) {
        const m = body.match(/^\[([a-z_]+)(?:\|(.+))?\]$/i);
        if (!m)
            return esc(body);
        const [a = '', b = '', ...rest] = (m[2] || '').split('|'), A = esc(a), B = esc([b, ...rest].join('|'));
        switch (m[1].toLowerCase()) {
            case 'voice':
                return s.voice
                    ? '<div class="voice"><button data-trans aria-label="' +
                        tr('展開語音文字', '展开语音文字', 'Show transcript') +
                        '">▶</button><div class="wave">' +
                        Array.from({ length: 32 }, (_, i) => '<span style="height:' +
                            Math.round(4 + 20 * Math.abs(Math.sin(i * 0.34) * Math.cos(i))) +
                            'px"></span>').join('') +
                        '</div><small>' +
                        A +
                        '</small></div><div class="trans" ' +
                        'hidden' +
                        '>' +
                        B +
                        '</div>'
                    : '' + tr('語音 ', '语音 ', 'Voice ') + '' + A + ' ' + B;
            case 'location':
                return ('<a href="https://www.google.com/maps/search/?api=1&query=' +
                    encodeURIComponent(b || a) +
                    '" target="_blank" rel="noopener noreferrer">📍 ' +
                    A +
                    '</a><br><small>' +
                    B +
                    '</small>');
            case 'contact':
                return ('<span class="card-icon">👤</span><span class="card-detail"><b>' + A + '</b><small>' + B + '</small></span>');
            case 'image':
            case 'sticker':
                return /^https:\/\//i.test(a)
                    ? '<button data-img="' + A + '">▧ ' + tr('顯示圖片', '显示图片', 'Show image') + '</button>'
                    : '' + tr('貼圖', '贴图', 'Sticker') + ' · ' + A;
            case 'deleted':
                return '<em>' + tr('此訊息已被刪除', '此消息已被删除', 'This message was deleted') + '</em>';
            case 'missed_call':
                return ('<span class="card-icon">☎</span><span class="card-detail">' +
                    tr('未接來電', '未接来电', 'Missed call') +
                    '</span>');
            case 'call':
                return ('<span class="card-icon">☎</span><span class="card-detail">' +
                    tr('語音通話', '语音通话', 'Voice call') +
                    '<small>' +
                    A +
                    '</small></span>');
            case 'video_call':
                return ('<span class="card-icon">▸</span><span class="card-detail">' +
                    tr('視像通話', '视频通话', 'Video call') +
                    '<small>' +
                    A +
                    '</small></span>');
            case 'reply':
                return '<blockquote>' + A + '</blockquote>' + B;
            case 'transfer':
                return ('<span class="card-icon">↗</span><span class="card-detail">' +
                    tr('轉帳', '转账', 'Transfer') +
                    '<b>' +
                    A +
                    ' ' +
                    B +
                    '</b></span>');
            case 'file':
                return '<span class="card-icon">▤</span><span class="card-detail"><b>' + A + '</b><small>FILE</small></span>';
            default:
                return esc(body);
        }
    }
    function shadow(el) {
        const root = el.attachShadow({ mode: 'open' }), style = doc.createElement('style');
        style.textContent = css;
        root.append(style);
        return root;
    }
    function render(root, rows) {
        const shared = s;
        const styles = new Map();
        function loadFont(font) {
            const fontId = fontUrls[font];
            if (!fontId || doc.querySelector('link[data-bubble-font="' + fontId + '"]'))
                return;
            const link = doc.createElement('link');
            link.rel = 'stylesheet';
            link.href = 'https://fontsapi.zeoseven.com/' + fontId + '/main/result.css';
            link.dataset.bubbleFont = fontId;
            doc.head.append(link);
        }
        loadFont(s.font);
        root.querySelector('style[data-extra]')?.remove();
        if (s.customCSS) {
            const extra = doc.createElement('style');
            extra.dataset.extra = '';
            extra.textContent = customRules(s.customCSS);
            root.append(extra);
        }
        root.querySelectorAll('style[data-gal-extra]').forEach(node => node.remove());
        function styleDialogue(art, settings) {
            if (settings.dialogueCustom || settings.dialogueFontOverride)
                loadFont(settings.dialogueFont);
            else if (['gufeng', 'gufengInk'].includes(settings.dialogueStyle))
                loadFont('oldsong');
            else if (settings.dialogueStyle === 'pearLetter')
                loadFont('oldsong');
            if (!settings.dialogueCustom || !settings.dialogueCSS)
                return;
            const css = settings.dialogueCSS;
            let token = styles.get(css);
            if (!token) {
                token = 'speaker-' + styles.size;
                styles.set(css, token);
                const extra = doc.createElement('style');
                extra.dataset.galExtra = '';
                extra.textContent = customRules(css)
                    .replaceAll('article.custom ', 'article.gal-dialogue.' + token + ' ')
                    .replace(/\.msg\b/g, '.gal-box')
                    .replace(/\.name\b/g, '.gal-name')
                    .replace(/\.avatar\b/g, '.gal-portrait-frame');
                root.append(extra);
            }
            art.classList.add(token);
        }
        root.querySelectorAll('article').forEach(x => x.remove());
        let last = '', theme = s.theme, time = '';
        let pos = 0;
        for (const row of rows) {
            const { theme: t, who, body } = row;
            const speaker = person(who);
            const formatted = !!row.dialogue || !!row.pose || !!(row.bare && speaker.contact);
            if (formatted && !dialogueFor(shared, speaker.contact)) {
                const plain = doc.createElement('p');
                plain.className = 'gal-plain';
                plain.textContent = speaker.label + ': ' + body;
                root.append(plain);
                last = '';
                continue;
            }
            if (formatted) {
                const character = speaker;
                const s = forSpeaker(shared, character.contact);
                // Existing dialogue remains readable when portrait switching is disabled
                // or the generated pose is unknown. Use the contact's message avatar.
                const portrait = dialoguePortrait(expressionsFor(s, character.contact), character.contact, row.pose);
                const art = doc.createElement('article');
                const dialogueStyles = ['galgame', 'modern', 'fantasy', 'fantasyVellum', 'gufeng', 'gufengInk', 'daylightPaper', 'crimson', 'sapphire', 'music', 'yakuza', 'chariot', 'luna', 'pinkcat', 'bluedog', 'school', 'warmwano', 'detective', 'inkPuppy', 'jadeNoir', 'blackTerminal', 'oceanFish', 'skyWings', 'swordsman', 'pearLetter', 'comic', 'custom'];
                const dialogueBase = s.dialogueStyle === 'custom' ? s.dialogueBase : s.dialogueStyle;
                const scalable = getScalableArt(dialogueBase);
                const jewel = dialogueBase === 'crimson' ? jewelArt.crimson : dialogueBase === 'sapphire' ? jewelArt.sapphire : null;
                art.className =
                    'gal-dialogue gal-' +
                        (dialogueStyles.includes(dialogueBase) ? dialogueBase : 'galgame') +
                        (s.dialogueStyle === 'custom' ? ' gal-custom' : '');
                if (character.me === s.right)
                    art.classList.add('gal-reverse');
                styleDialogue(art, s);
                const frame = doc.createElement('div');
                frame.className = 'gal-portrait-frame';
                if (['pinkcat', 'bluedog', 'school', 'warmwano'].includes(dialogueBase) && !s.dialogueCSS)
                    frame.classList.add('stationery-portrait');
                if (dialogueBase === 'gufengInk' && !s.dialogueCSS) {
                    frame.classList.add('gal-gilded-portrait');
                    frame.style.setProperty('--portrait-art', 'url("' + gufengArt.portrait + '")');
                }
                if (dialogueBase === 'fantasyVellum' && !s.dialogueCSS) {
                    frame.classList.add('gal-gilded-portrait');
                    frame.style.setProperty('--portrait-art', 'url("' + dialogueAssets.portrait + '")');
                }
                if (dialogueBase === 'daylightPaper' && !s.dialogueCSS) {
                    frame.classList.add('gal-gilded-portrait', 'daylight-portrait');
                    frame.style.setProperty('--portrait-art', 'url("' + daylightArt.portrait + '")');
                }
                if (jewel && !s.dialogueCSS) {
                    frame.classList.add('gal-gilded-portrait', 'jewel-portrait');
                    frame.style.setProperty('--portrait-art', 'url("' + jewel.portrait + '")');
                }
                const tarot = dialogueBase === 'chariot' ? tarotArt.chariot : dialogueBase === 'luna' ? tarotArt.luna : stationeryArt[dialogueBase] ?? null;
                if (tarot && !s.dialogueCSS) {
                    frame.classList.add('gal-gilded-portrait', 'tarot-portrait');
                    frame.style.setProperty('--portrait-art', 'url("' + tarot.portrait + '")');
                }
                if (scalable && !s.dialogueCSS) {
                    frame.classList.add('gal-gilded-portrait', 'scalable-portrait');
                    if (scalable.roundPortrait)
                        frame.classList.add('round-portrait');
                    frame.style.setProperty('--portrait-art', 'url("' + scalable.portrait + '")');
                    frame.style.setProperty('--portrait-inset', portraitInset(scalable));
                }
                const portraitSize = Math.max(48, Math.min(160, Number(s.dialoguePortraitSize) || 76));
                art.style.setProperty('--portrait-size', portraitSize + 'px');
                const viewport = doc.createElement('div');
                viewport.className = 'pose-viewport';
                frame.append(viewport);
                if (s.dialoguePortraitFrame === 'none')
                    frame.classList.add('gal-no-frame');
                const image = doc.createElement('img');
                image.className = 'gal-portrait';
                image.alt = character.label;
                image.referrerPolicy = 'no-referrer';
                const fallback = () => {
                    const initial = doc.createElement('span');
                    initial.className = 'gal-initial';
                    initial.textContent = Array.from(character.label)[0] || '?';
                    frame.replaceChildren(initial);
                };
                if (portrait || character.pic)
                    image.src = portrait ? portrait.src : character.pic;
                else
                    fallback();
                image.onerror = () => {
                    if (portrait?.src && character.pic && image.getAttribute('src') !== character.pic) {
                        image.src = character.pic;
                    }
                    else {
                        fallback();
                    }
                };
                const box = doc.createElement('div');
                box.className = 'gal-box';
                if (scalable && !s.dialogueCSS) {
                    art.classList.add('gal-asset-frame', 'gal-scalable');
                    box.style.color = scalable.textInk ?? (dialogueBase === 'yakuza' ? '#f9e7c9' : '#292522');
                    applyScalableArt(box, scalable);
                    const surface = doc.createElement('div');
                    surface.className = 'gal-asset-surface';
                    surface.setAttribute('aria-hidden', 'true');
                    if (dialogueBase === 'music' || dialogueBase === 'yakuza') {
                        for (const edge of ['top', 'bottom']) {
                            const band = doc.createElement('span');
                            band.className = 'gal-band gal-band-' + edge;
                            surface.append(band);
                        }
                    }
                    if (dialogueBase === 'oceanFish') {
                        for (const part of ['rail', 'edge-top', 'edge-bottom', 'tl', 'tr', 'bl', 'br']) {
                            const piece = doc.createElement('span');
                            piece.className = 'gal-ocean-piece gal-ocean-' + part;
                            surface.append(piece);
                        }
                    }
                    if (scalable.ornament) {
                        for (const edge of ['top', 'bottom']) {
                            const piece = doc.createElement('span');
                            piece.className = 'gal-frame-ornament gal-frame-ornament-' + edge;
                            surface.append(piece);
                        }
                    }
                    box.append(surface);
                }
                if (dialogueBase === 'gufengInk' && !s.dialogueCSS) {
                    art.classList.add('gal-ink-frame');
                    for (const [key, url] of Object.entries(gufengArt))
                        box.style.setProperty('--ink-' + key, 'url("' + url + '")');
                    const surface = doc.createElement('div');
                    surface.className = 'gal-asset-surface';
                    surface.setAttribute('aria-hidden', 'true');
                    box.append(surface);
                }
                if ((dialogueBase === 'fantasyVellum' || dialogueBase === 'daylightPaper') && !s.dialogueCSS) {
                    const assets = dialogueBase === 'daylightPaper' ? daylightArt : dialogueAssets;
                    art.classList.add('gal-asset-frame');
                    if (dialogueBase === 'daylightPaper')
                        art.classList.add('gal-daylight-paper');
                    box.style.setProperty('--frame-art', 'url("' + assets.frame + '")');
                    box.style.setProperty('--paper-art', 'url("' + assets.paper + '")');
                    box.style.setProperty('--name-art', 'url("' + assets.name + '")');
                    const surface = doc.createElement('div');
                    surface.className = 'gal-asset-surface';
                    surface.setAttribute('aria-hidden', 'true');
                    box.append(surface);
                }
                if (jewel && !s.dialogueCSS) {
                    art.classList.add('gal-asset-frame', 'gal-jewel');
                    box.style.color = dialogueBase === 'crimson' ? '#f6e4ce' : '#14234e';
                    box.style.setProperty('--frame-art', 'url("' + jewel.frame + '")');
                    box.style.setProperty('--paper-art', 'url("' + jewel.paper + '")');
                    box.style.setProperty('--name-art', 'url("' + jewel.name + '")');
                    box.style.setProperty('--jewel-top', 'url("' + jewel.top + '")');
                    box.style.setProperty('--jewel-bottom', 'url("' + jewel.bottom + '")');
                    const surface = doc.createElement('div');
                    surface.className = 'gal-asset-surface';
                    surface.setAttribute('aria-hidden', 'true');
                    for (const edge of ['top', 'bottom']) {
                        const ornament = doc.createElement('span');
                        ornament.className = 'jewel-' + edge;
                        surface.append(ornament);
                    }
                    box.append(surface);
                }
                if (tarot && !s.dialogueCSS) {
                    art.classList.add('gal-asset-frame', 'gal-tarot', 'gal-' + dialogueBase);
                    if (Object.hasOwn(stationeryArt, dialogueBase))
                        art.classList.add('gal-stationery');
                    box.style.color = dialogueBase === 'luna' ? '#493575' : '#25221e';
                    box.style.setProperty('--frame-art', 'url("' + tarot.frame + '")');
                    box.style.setProperty('--paper-art', 'url("' + tarot.paper + '")');
                    if (dialogueBase === 'school')
                        box.style.setProperty('--school-paper', 'url("' + stationeryArt.bluedog.paper + '")');
                    box.style.setProperty('--name-art', 'url("' + tarot.name + '")');
                    const surface = doc.createElement('div');
                    surface.className = 'gal-asset-surface';
                    surface.setAttribute('aria-hidden', 'true');
                    box.append(surface);
                }
                if (!s.dialogueCSS && Object.hasOwn(dialogueArt, dialogueBase)) {
                    art.classList.add('gal-illustrated');
                    const surface = doc.createElement('div');
                    surface.className = 'gal-surface';
                    surface.setAttribute('aria-hidden', 'true');
                    if (s.dialogueCustom) {
                        surface.style.background = s.dialogueBubbleColor;
                        surface.style.border = s.dialogueBorderWidth + 'px solid ' + s.dialogueBorderColor;
                    }
                    const ornament = doc.createElementNS('http://www.w3.org/2000/svg', 'svg');
                    ornament.setAttribute('class', 'gal-ornament');
                    ornament.setAttribute('viewBox', '0 0 48 40');
                    ornament.setAttribute('aria-hidden', 'true');
                    ornament.innerHTML = dialogueArt[dialogueBase];
                    box.append(surface, ornament);
                }
                art.style.marginBlock = (s.dialogueGap ?? 14) + 'px';
                if (dialogueBase === 'music' || dialogueBase === 'yakuza') {
                    art.style.marginTop = ((s.dialogueGap ?? 14) + (dialogueBase === 'yakuza' ? 42 : 22)) + 'px';
                }
                if (dialogueBase === 'oceanFish' || dialogueBase === 'skyWings') {
                    art.style.marginTop = ((s.dialogueGap ?? 14) + 26) + 'px';
                }
                if (dialogueBase === 'swordsman' || dialogueBase === 'pearLetter') {
                    art.style.marginTop = ((s.dialogueGap ?? 14) + 18) + 'px';
                }
                if (s.dialogueCustom && !s.dialogueCSS) {
                    box.style.color = s.dialogueTextColor;
                    const imageFrame = art.classList.contains('gal-ink-frame') || art.classList.contains('gal-asset-frame');
                    box.style.background = art.classList.contains('gal-illustrated') || imageFrame ? 'transparent' : s.dialogueBubbleColor;
                    box.style.border = art.classList.contains('gal-illustrated') || imageFrame ? '0' : s.dialogueBorderWidth + 'px solid ' + s.dialogueBorderColor;
                    box.style.borderRadius = s.dialogueCurve + 'px';
                    if (!frame.classList.contains('gal-gilded-portrait'))
                        frame.style.borderRadius =
                            { circle: '50%', rounded: '20%', square: '3%' }[s.dialogueAvatarShape] || '50%';
                }
                const name = doc.createElement('div');
                name.className = 'gal-name';
                name.textContent = character.label;
                const dialogue = doc.createElement('div');
                dialogue.className = 'gal-text';
                if (tarot && !s.dialogueFontOverride && !s.dialogueCustom) {
                    dialogue.style.fontFamily = dialogueBase === 'luna' ? fonts.script : fonts.serif;
                    if (dialogueBase === 'luna')
                        dialogue.style.fontStyle = 'italic';
                }
                if (tarot && !s.dialogueFontOverride && !s.dialogueCustom) {
                    dialogue.style.fontFamily = dialogueBase === 'luna' ? fonts.script : fonts.serif;
                    if (dialogueBase === 'luna')
                        dialogue.style.fontStyle = 'italic';
                }
                dialogue.textContent = body;
                dialogue.style.fontSize = (s.dialogueSize ?? 16) + 'px';
                if (!s.dialogueFontOverride && !s.dialogueCustom) {
                    if (dialogueBase === 'swordsman')
                        dialogue.style.fontFamily = fonts.kai;
                    if (dialogueBase === 'pearLetter')
                        dialogue.style.fontFamily = fonts.oldsong;
                }
                if ((s.dialogueCustom || s.dialogueFontOverride) && !s.dialogueCSS) {
                    dialogue.style.fontFamily = fonts[s.dialogueFont] || fonts.serif;
                }
                box.append(name, dialogue);
                if (portrait || character.pic) {
                    viewport.append(image);
                    positionPortrait(image, portrait || {});
                    if (portrait && portrait.popout === true)
                        frame.classList.add('gal-headroom');
                }
                art.append(frame, box);
                root.append(art);
                last = '';
                continue;
            }
            if (t >= 0)
                theme = t;
            const art = doc.createElement('article');
            const base = theme === 5 && [0, 1, 2, 3, 4, 6, 7].includes(s.customBase) ? s.customBase : theme;
            art.className =
                'chat ' +
                    ['wa', 'im', 'wc', 'ig', 'novel', 'custom', 'fantasy', 'gufeng'][base] +
                    (theme === 5 && base !== 5 ? ' custom' : '');
            art.style.setProperty('--gap', s.gap + 'px');
            const progress = pos++ / Math.max(1, rows.length - 1);
            root.append(art);
            const key = norm(who);
            if (['time', 'system', 'group'].includes(key)) {
                time = key === 'time' ? body : '';
                art.innerHTML = '<div class="day">' + esc(key === 'system' ? notice(body) : body) + '</div>';
                last = '';
                continue;
            }
            const p = person(who);
            const same = last === p.name, right = p.me === s.right;
            last = p.name;
            const [a, b] = palettes[theme] || [s.incoming, s.out];
            const dark = theme === 1 || theme === 3;
            art.style.cssText =
                '--gap:' +
                    s.gap +
                    'px;--in:' +
                    a +
                    ';--out:' +
                    b +
                    ';--ink:' +
                    (dark ? 'white' : 'inherit') +
                    ';--curve:' +
                    (dark ? 19 : theme === 2 ? 4 : s.curve) +
                    'px;--size:' +
                    s.size +
                    'px';
            if (theme === 3) {
                art.style.setProperty('--out', 'linear-gradient(165deg,hsl(' +
                    (292 - 62 * progress) +
                    ' 70% 46%),hsl(' +
                    (280 - 56 * progress) +
                    ' 70% 51%))');
            }
            const stamp = body.match(/^\[([0-2]\d:[0-5]\d)\]\s*(.+)$/);
            const clock = stamp?.[1] || time;
            const message = special(stamp?.[2] || body);
            art.innerHTML =
                '<div class="line ' +
                    (same ? 'same ' : '') +
                    (right ? 'right' : '') +
                    '">' +
                    (s.avatar ? '<span class="avatar">' + esc(Array.from(p.label)[0] || '?') + '</span>' : '') +
                    '<div class="msg">' +
                    (!same && s.names && !p.me
                        ? '<div class="name" style="color:' +
                            (right && dark ? 'white' : ['#08765e', '#994563', '#66519c', '#985228'][p.name.charCodeAt(0) % 4]) +
                            '">' +
                            esc(p.label) +
                            '</div>'
                        : '') +
                    message +
                    ((s.clock && clock) || (p.me && s.read)
                        ? '<time>' + (s.clock ? esc(clock) : '') + (p.me && s.read ? ' <b>✓✓</b>' : '') + '</time>'
                        : '') +
                    '</div></div>';
            const msg = art.querySelector('.msg');
            if (base === 6) {
                const walker = doc.createTreeWalker(msg, NodeFilter.SHOW_TEXT);
                const nodes = [];
                while (walker.nextNode())
                    nodes.push(walker.currentNode);
                for (const node of nodes) {
                    if (!/\p{Extended_Pictographic}/u.test(node.data))
                        continue;
                    const span = doc.createElement('span');
                    span.innerHTML = esc(node.data).replace(/(\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic})*)/gu, '<span class="emoji">$1</span>');
                    node.replaceWith(span);
                }
            }
            const kind = (stamp?.[2] || body).match(/^\[([a-z_]+)(?:\||\])/i)?.[1].toLowerCase();
            if (kind)
                msg.classList.add('kind-' + kind);
            if (kind === 'location') {
                const link = msg.querySelector('a');
                if (link) {
                    const tile = doc.createElement('span');
                    tile.className = 'map-tile';
                    tile.textContent = '📍';
                    link.textContent = link.textContent.replace('📍 ', '');
                    link.prepend(tile);
                }
            }
            if (theme === 5 && !s.customCSS) {
                msg.style.color = right ? s.rightInk : s.leftInk;
                if (base === 5 || s.stroke > 0)
                    msg.style.border = s.stroke + 'px solid ' + s.edge;
                msg.style.fontFamily = fonts[s.font];
                if (base !== 5) {
                    msg.style.backgroundColor = right ? s.out : s.incoming;
                    msg.style.backgroundBlendMode = 'multiply';
                    msg.style.borderRadius = s.curve + 'px';
                }
            }
            if ([2, 6, 7].includes(base)) {
                const col = doc.createElement('div');
                col.className = 'column';
                msg.replaceWith(col);
                msg.querySelector('.name')?.remove();
                if (s.names && !same) {
                    const n = doc.createElement('div');
                    n.className = 'caption';
                    n.textContent = p.label;
                    col.append(n);
                }
                col.append(msg);
            }
            if (theme === 5) {
                const avatar = art.querySelector('.avatar');
                if (avatar)
                    avatar.style.borderRadius =
                        { circle: '50%', rounded: '20%', square: '3%' }[s.avatarShape] || '50%';
            }
            if (theme === 3 && p.me)
                art.querySelector('.avatar')?.remove();
            const av = art.querySelector('.avatar');
            if (av && p.pic && !same) {
                const img = doc.createElement('img');
                img.referrerPolicy = 'no-referrer';
                img.onload = () => av.replaceChildren(img);
                img.onerror = () => {
                    img.onerror = null;
                    if (p.pic)
                        img.src = p.pic;
                };
                img.src = p.pic;
            }
            const btn = art.querySelector('[data-img]');
            if (btn) {
                btn.onclick = () => {
                    const img = doc.createElement('img');
                    img.referrerPolicy = 'no-referrer';
                    img.className = 'media';
                    img.alt = '圖片';
                    img.src = btn.dataset.img;
                    btn.replaceWith(img);
                };
            }
            const play = art.querySelector('[data-trans]');
            if (play)
                play.onclick = () => {
                    const text = art.querySelector('.trans');
                    text.hidden = !text.hidden;
                };
        }
    }
    const active = new Map();
    function process(box) {
        if (!box.textContent?.includes('[[') || box.closest('pre,code,textarea,[contenteditable=true]'))
            return;
        // Split at visual lines without rewriting neighbouring prose or markdown.
        const parseForDisplay = (line) => parse(line);
        const runs = [];
        let start = null, end = null, line = '', prev = false;
        function flush() {
            const row = parseForDisplay(line);
            if (row && start && end) {
                if (prev) {
                    const run = runs[runs.length - 1];
                    run.rows.push(row);
                    run.range.setEndAfter(end);
                }
                else {
                    const range = doc.createRange();
                    range.setStartBefore(start);
                    range.setEndAfter(end);
                    runs.push({ range, rows: [row] });
                }
            }
            if (line.trim())
                prev = !!row;
            start = end = null;
            line = '';
        }
        // Merge consecutive message-only paragraphs before inline parsing.
        const blocks = [];
        let current;
        for (const n of Array.from(box.childNodes)) {
            if ((n.nodeType === 3 && !n.textContent?.trim()) || n.nodeName === 'BR')
                continue;
            if (n.nodeName !== 'P' || n.querySelector('code,pre,img,button,iframe,.inline-bubbles-host')) {
                current = undefined;
                continue;
            }
            const lines = Array.from(n.childNodes)
                .map(c => (c.nodeName === 'BR' ? '\n' : c.textContent))
                .join('')
                .split('\n')
                .filter(x => x.trim())
                .map(parseForDisplay);
            if (!lines.length)
                continue;
            if (!lines.every(Boolean)) {
                current = undefined;
                continue;
            }
            if (!current) {
                const range = doc.createRange();
                range.setStartBefore(n);
                current = { range, rows: [] };
                blocks.push(current);
            }
            current.range.setEndAfter(n);
            current.rows.push(...lines);
        }
        for (const { range, rows } of blocks.reverse())
            mount(range, rows);
        for (const node of Array.from(box.childNodes)) {
            const tag = node.nodeName;
            if (tag === 'BR') {
                flush();
                continue;
            }
            if (['P', 'DIV', 'LI', 'BLOCKQUOTE', 'SECTION', 'UL', 'OL', 'DETAILS'].includes(tag)) {
                flush();
                prev = false;
                process(node);
                continue;
            }
            if (!['#text', 'STRONG', 'EM', 'I', 'B', 'A', 'Q', 'DEL'].includes(tag)) {
                flush();
                prev = false;
                continue;
            }
            if (node.nodeType === 3 && node.textContent?.includes('\n')) {
                if (!node.textContent.trim()) {
                    if (start)
                        flush();
                    continue;
                }
                const parts = node.textContent.split('\n');
                let cur = node;
                parts.forEach((part, i) => {
                    if (i) {
                        cur = cur.splitText(parts[i - 1].length);
                        cur = cur.splitText(1);
                        flush();
                    }
                    if (part) {
                        start ??= cur;
                        end = cur;
                        line += part;
                    }
                });
            }
            else {
                start ??= node;
                end = node;
                line += node.textContent;
            }
        }
        flush();
        for (const { range, rows } of runs.reverse())
            mount(range, rows);
        function mount(range, rows) {
            const el = doc.createElement('span');
            el.className = 'inline-bubbles-host';
            render(shadow(el), rows);
            const original = range.extractContents();
            range.insertNode(el);
            active.set(el, { rows, original });
        }
    }
    let timer = 0, disposed = false, qrReady = false;
    const obs = new MutationObserver(schedule);
    function scan() {
        obs.disconnect();
        for (const el of active.keys())
            if (!el.isConnected)
                active.delete(el);
        doc.querySelectorAll('#chat .mes_text').forEach(process);
        obs.observe(doc.querySelector('#chat') || doc.body, { childList: true, subtree: true, characterData: true });
    }
    function schedule() {
        clearTimeout(timer);
        timer = window.setTimeout(scan, 180);
    }
    const host = doc.createElement('div');
    doc.body.append(host);
    const root = shadow(host), dlg = doc.createElement('dialog');
    root.append(dlg);
    dlg.innerHTML =
        '<aside><header><span class="header-title">文中氣泡 <label class="header-prompt-toggle" title="提示詞注入總開關（立即生效）"><input data-header-prompt type="checkbox" aria-label="提示詞注入總開關"></label><small>v' +
            VERSION +
            '</small><button data-update>檢查更新</button></span><button type="button" data-close aria-label="關閉">×</button></header><nav>' +
            ['外觀', '顯示', '自訂頭像', '自訂氣泡'].map(x => '<button>' + x + '</button>').join('') +
            '</nav><section></section><footer><div class="footer-actions"></div><button class="primary">儲存</button></footer></aside>';
    const section = dlg.querySelector('section');
    let tab = 0, index = 0, planOpen = false;
    let customTarget = 'bubble';
    const portraitConfig = (v) => ({
        size: v.dialoguePortraitSize,
        frame: v.dialoguePortraitFrame,
    });
    const expandedGroups = new Map();
    let appearanceTarget = 'bubble';
    const blank = () => ({ scope: '', name: '', display: '', aliases: '', pic: '', user: false });
    let draft = JSON.parse(JSON.stringify(s)), contact = blank();
    function pick(i) {
        index = i;
        contact = {
            ...(draft.contacts[i] || { ...blank(), scope: selected }),
            portraits: (draft.contacts[i]?.portraits || []).map(x => ({ ...x })),
        };
    }
    function row(k, label, type = 'checkbox', tip = '') {
        const v = (tab === 2 ? { ...contact, usePortraits: expressionsFor(draft, contact), hasFrame: !!contact.frameChoice && draft.individualFrames } : draft);
        return ('<div class="row"><span>' +
            label +
            (tip ? '<button type="button" class="help" aria-expanded="false" aria-label="說明">?</button>' : '') +
            '</span>' +
            (type === 'range' ? '<output>' + v[k] + ' px</output>' : '') +
            '<input data-key="' +
            k +
            '" aria-label="' +
            label +
            '" type="' +
            type +
            '" ' +
            (type === 'checkbox' ? (v[k] ? 'checked' : '') : 'value="' + esc(String(v[k])) + '"') +
            (type === 'range'
                ? ' min="' +
                    (k === 'size' || k === 'dialogueSize' ? 12 : 0) +
                    '" max="' +
                    (k === 'stroke' || k === 'dialogueBorderWidth' ? 4 : 24) +
                    '"'
                : '') +
            '></div>' +
            (tip ? '<div class="tip" hidden>' + esc(tip) + '</div>' : ''));
    }
    function directory() {
        const keys = [
            ...new Set([
                chatKey(),
                ...draft.contacts.map(c => c.scope),
                ...draft.plans,
                draft.activePlan === '@global' ? '' : draft.activePlan,
            ]),
        ];
        return ('<div class="row"><h4>選擇當前聊天應用方案</h4><div class="plan-create"><button data-new-plan aria-label="新增方案">＋</button><label class="import-button">匯入<input hidden type="file" accept=".json" data-plan-import></label></div></div>' +
            keys
                .map(key => {
                const count = draft.contacts.filter(c => c.scope === key).length;
                if (!count && key !== chatKey() && key !== draft.activePlan && !draft.plans.includes(key))
                    return '';
                const current = (draft.activePlan === '@global' ? '' : draft.activePlan || chatKey()) === key;
                const label = key.startsWith('plan:') ? key.slice(5) : key === chatKey() ? '本聊天' : title(key);
                return ('<div class="plan-row ' +
                    (current ? 'plan-current' : '') +
                    '" data-plan="' +
                    esc(key) +
                    '"><button data-use-plan="' +
                    esc(key) +
                    '"><b>' +
                    esc(label) +
                    '</b><small>' +
                    (current ? '✓ 目前使用 · ' : '') +
                    count +
                    ' 位聯絡人</small></button><div class="plan-actions"><button data-edit-plan="' +
                    esc(key) +
                    '" aria-label="編輯方案">✎</button><button data-export-plan="' +
                    esc(key) +
                    '" aria-label="匯出方案">⇩</button><button data-delete-plan="' +
                    esc(key) +
                    '" aria-label="刪除方案">🗑</button></div><button data-plan-menu aria-label="方案選項">⋯</button></div>');
            })
                .join(''));
    }
    let previewPose = '';
    let poseOnlyChange = false;
    function updateMiniPreview() {
        const host = section.querySelector('[data-preview]');
        const dialogueHost = section.querySelector('[data-dialogue-preview]');
        if (!host && !dialogueHost)
            return;
        const previous = s;
        try {
            s =
                tab === 3
                    ? {
                        ...draft,
                        theme: 5,
                        individualFrames: false,
                        dialogueEnabled: true,
                        dialogueCustom: customTarget === 'dialogue' ? true : draft.dialogueCustom,
                    }
                    : draft;
            if (host)
                render(host.shadowRoot || shadow(host), [
                    { theme: -1, who: SillyTavern.name2 || 'Char', body: '你好！ Hello ✨' },
                    { theme: -1, who: 'user', body: '收到！' },
                ]);
            if (dialogueHost) {
                const selectedOwner = section.querySelector('[data-frame-choices] select[aria-label="角色"]');
                const people = selectedOwner ? [availableContacts()[Number(selectedOwner.value)]].filter(Boolean) : availableContacts()
                    .filter(c => dialogueFor(draft, c) && person(c.name).contact === c);
                const choices = people
                    .flatMap(c => (expressionsFor(draft, c) && c.portraits?.length ? c.portraits.map(p => p.code) : [''])
                    .map(code => ({ name: c.name, code, key: JSON.stringify([c.name, code]) })));
                const sample = choices.find(item => item.key === previewPose) ?? choices[0];
                if (choices.length > 1 && !section.querySelector('[data-preview-pose]')) {
                    const picker = doc.createElement('select');
                    picker.dataset.previewPose = '';
                    picker.setAttribute('aria-label', '預覽立繪');
                    for (const item of choices) {
                        const option = doc.createElement('option');
                        option.value = item.key;
                        option.textContent = item.name + (item.code ? ' · ' + item.code : '');
                        option.selected = item === sample;
                        picker.append(option);
                    }
                    picker.onchange = () => {
                        previewPose = picker.value;
                        updateMiniPreview();
                    };
                    const editor = section.querySelector('[data-pose-picker]');
                    if (editor)
                        editor.append(picker);
                    else
                        dialogueHost.after(picker);
                }
                const adjust = section.querySelector('[data-edit-preview-pose]');
                if (adjust) {
                    const owner = sample && person(sample.name).contact;
                    const portrait = owner?.portraits?.find(p => p.code === sample?.code);
                    adjust.disabled = !portrait;
                    adjust.textContent = portrait ? '調整立繪' : '請先到自訂頭像新增立繪';
                    adjust.onclick = () => {
                        if (owner && portrait)
                            editPortrait(owner, portrait, () => {
                                poseOnlyChange = draft.activeDialogueTheme < 0 && !draft.dialogueCustom &&
                                    !section.querySelector('[data-dialogue-theme-name]')?.value.trim();
                                updateMiniPreview();
                            });
                    };
                }
                const dialogueRoot = dialogueHost.shadowRoot || shadow(dialogueHost);
                const previewRows = [
                    {
                        theme: -1,
                        who: sample?.name || SillyTavern.name2 || 'Char',
                        pose: sample?.code || undefined,
                        bare: true,
                        dialogue: true,
                        body: '你好，今天過得怎麼樣？',
                    },
                ];
                if (!person(previewRows[0].who).me) {
                    previewRows.push({ theme: -1, who: SillyTavern.name1 || 'user', pose: undefined, bare: true, dialogue: true, body: '我知道了。' });
                }
                render(dialogueRoot, previewRows);
            }
        }
        finally {
            s = previous;
        }
    }
    let pendingBubbleName = '', pendingDialogueName = '';
    function savePendingCustomThemes() {
        if (draft.theme === 5 && draft.activeTheme < 0) {
            const name = section.querySelector('[data-theme-name]')?.value.trim() || pendingBubbleName.trim() || '我的自訂氣泡';
            const data = Object.fromEntries(Object.keys(skin).map(k => [k, draft[k]]));
            draft.activeTheme = storeTheme(draft.customThemes, {
                name,
                data,
                css: draft.customCSS,
                base: draft.customBase,
                avatarShape: draft.avatarShape,
            });
        }
        if (draft.dialogueCustom && draft.activeDialogueTheme < 0) {
            const name = section.querySelector('[data-dialogue-theme-name]')?.value.trim() || pendingDialogueName.trim() || '我的自訂對白框';
            const data = {
                ...skin,
                incoming: draft.dialogueBubbleColor,
                leftInk: draft.dialogueTextColor,
                edge: draft.dialogueBorderColor,
                stroke: draft.dialogueBorderWidth,
                curve: draft.dialogueCurve,
                size: draft.dialogueSize,
                gap: draft.dialogueGap,
                font: draft.dialogueFont,
            };
            const base = draft.dialogueStyle === 'custom' ? draft.dialogueBase : draft.dialogueStyle;
            draft.activeDialogueTheme = storeTheme(draft.dialogueThemes, { name, data, css: draft.dialogueCSS, base, avatarShape: draft.dialogueAvatarShape, portrait: portraitConfig(draft) });
            draft.dialogueBase = base;
            draft.dialogueStyle = 'custom';
        }
    }
    const saveButton = dlg.querySelector('footer .primary');
    const headerPromptToggle = dlg.querySelector('[data-header-prompt]');
    headerPromptToggle?.addEventListener('change', () => {
        const enabled = headerPromptToggle.checked;
        draft.promptInjectionEnabled = enabled;
        const stored = getVariables(vars);
        replaceVariables({ ...stored, bubbles: { ...(stored.bubbles || {}), promptInjectionEnabled: enabled } }, vars);
        s.promptInjectionEnabled = enabled;
        syncPortraitPrompt(s);
        draw();
    });
    function themeTools(dialogue) {
        const themes = dialogue ? draft.dialogueThemes : draft.customThemes;
        const selectedTheme = dialogue ? draft.activeDialogueTheme : draft.activeTheme;
        const current = themes[selectedTheme];
        const bar = doc.createElement('div');
        bar.className = 'theme-tools';
        const title = doc.createElement('h4');
        title.textContent = dialogue ? (tab === 0 && draft.individualFrames ? '共用對白框主題' : '對白框主題') : '氣泡主題';
        bar.append(title);
        const action = (label, path, key) => {
            const button = doc.createElement('button');
            button.title = label;
            button.setAttribute('aria-label', label);
            button.setAttribute(key, '');
            button.innerHTML = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + path + '"/></svg>';
            bar.append(button);
            return button;
        };
        const file = doc.createElement('input');
        file.hidden = true;
        file.type = 'file';
        file.accept = '.json';
        file.setAttribute(dialogue ? 'data-dialogue-import' : 'data-skin', '');
        bar.append(file);
        action('匯入主題', 'M12 16V3m-5 5 5-5 5 5M4 16v5h16v-5', 'data-import-theme').onclick = () => file.click();
        const download = action('匯出主題', 'M12 12l8-8m-6 0h6v6M20 14v7H3V4h7', dialogue ? 'data-dialogue-export' : 'data-download');
        download.disabled = tab === 0 && !current;
        action('重設外觀', 'M3 11a9 9 0 1 1 3 8M3 4v7h7', 'data-theme-reset').onclick = () => {
            resetTheme(dialogue);
            draw();
        };
        const remove = action('刪除自訂主題', 'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7', 'data-delete-theme');
        remove.disabled = !current;
        remove.onclick = () => {
            if (!current || !window.parent.confirm('確定刪除主題「' + current.name + '」？儲存後生效。'))
                return;
            if (dialogue) {
                for (const owner of draft.contacts) {
                    if (owner.frameChoice === 'saved:' + norm(current.name))
                        delete owner.frameChoice;
                }
            }
            themes.splice(selectedTheme, 1);
            resetTheme(dialogue);
            draw();
        };
        if (tab === 3) {
            const guideButton = action('下載 CSS 指南', 'M3 7h7l2 3h9v10H3zM12 3v6m-3-3 3-3 3 3', dialogue ? 'data-dialogue-guide' : 'data-guide');
            guideButton.className = 'theme-guide';
        }
        saveButton.title = '儲存';
        saveButton.setAttribute('aria-label', saveButton.title);
        saveButton.innerHTML = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M4 3h13l4 4v14H4zM8 3v6h8V3M8 21v-8h9v8"/></svg>';
        bar.append(saveButton);
        return bar;
    }
    function resetTheme(dialogue) {
        if (dialogue)
            pendingDialogueName = '';
        else
            pendingBubbleName = '';
        const field = section.querySelector('[data-theme-name],[data-dialogue-theme-name]');
        if (field)
            field.value = '';
        if (dialogue) {
            for (const k of Object.keys(defaults)) {
                if (k.startsWith('dialogue') && !['dialogueEnabled', 'dialogueThemes'].includes(k)) {
                    Object.assign(draft, { [k]: defaults[k] });
                }
            }
            draft.activeDialogueTheme = -1;
        }
        else {
            Object.assign(draft, skin, { theme: 0, customCSS: '', activeTheme: -1, customBase: 5, avatarShape: 'circle' });
        }
    }
    function frameSelect(owner) {
        const options = [['', '跟隨共用主題'], ...dialogueOptions,
            ...draft.dialogueThemes.map(t => ['saved:' + norm(t.name), '自訂 · ' + t.name])];
        return '<label class="row">對白框<select data-frame-choice>' +
            options.map(([id, name]) => '<option value="' + esc(id) + '"' +
                (owner.frameChoice === id ? ' selected' : '') + '>' + esc(name) + '</option>').join('') +
            '</select></label>';
    }
    function assignFrame(owner, choice) {
        if (!choice) {
            delete owner.frameChoice;
            return;
        }
        owner.frameChoice = choice;
        draft.dialogueEnabled = true;
        draft.individualFrames = true;
    }
    let frameOwner = '';
    function bindFrameChoices() {
        const panel = section.querySelector('[data-frame-choices]');
        let owner = contact;
        if (panel && draft.individualFrames) {
            const people = availableContacts(draft);
            if (!people.length) {
                panel.textContent = '請先在「自訂頭像」為目前方案新增聯絡人。';
                return;
            }
            owner = people.find(c => c.name === frameOwner) ?? people[0];
            const picker = doc.createElement('select');
            picker.setAttribute('aria-label', '角色');
            people.forEach((c, i) => {
                const option = doc.createElement('option');
                option.value = String(i);
                option.textContent = c.name;
                option.selected = c === owner;
                picker.append(option);
            });
            const label = doc.createElement('label');
            label.className = 'row';
            label.textContent = '角色';
            label.append(picker);
            panel.innerHTML = frameSelect(owner);
            panel.prepend(label);
            picker.onchange = () => {
                frameOwner = people[Number(picker.value)].name;
                draw();
            };
            previewPose = JSON.stringify([owner.name, owner.portraits?.[0]?.code || 'default']);
        }
        const selector = section.querySelector('[data-frame-choice]');
        if (selector)
            selector.onchange = () => {
                assignFrame(owner, selector.value);
                draw();
            };
    }
    function draw() {
        pendingBubbleName = section.querySelector('[data-theme-name]')?.value ?? pendingBubbleName;
        pendingDialogueName = section.querySelector('[data-dialogue-theme-name]')?.value ?? pendingDialogueName;
        if (headerPromptToggle)
            headerPromptToggle.checked = !!draft.promptInjectionEnabled;
        dlg.querySelector('footer').append(saveButton);
        saveButton.textContent = '儲存';
        saveButton.removeAttribute('aria-label');
        saveButton.removeAttribute('title');
        dlg.querySelector('footer').classList.toggle('theme-footer', tab === 0 || tab === 3);
        dlg.querySelectorAll('aside > nav button').forEach((el, i) => el.classList.toggle('on', i === tab));
        const footerActions = dlg.querySelector('.footer-actions');
        footerActions.querySelector('[data-del]')?.remove();
        if (tab === 2 && editing && index < draft.contacts.length) {
            const remove = doc.createElement('button');
            remove.dataset.del = '';
            remove.className = 'delete-contact';
            remove.textContent = '刪除聯絡人';
            remove.onclick = () => {
                if (!window.parent.confirm('刪除「' + contact.name + '」？儲存後生效。'))
                    return;
                draft.contacts.splice(index, 1);
                editing = false;
                draw();
            };
            footerActions.append(remove);
        }
        poseOnlyChange = false;
        const list = draft.contacts;
        section.innerHTML = [
            '<nav class="editor-tabs appearance-tabs"><button data-appearance-bubble class="' +
                (appearanceTarget === 'bubble' ? 'on' : '') +
                '">短信氣泡</button><button data-appearance-dialogue class="' +
                (appearanceTarget === 'dialogue' ? 'on' : '') +
                '">角色對白框</button></nav>' +
                (appearanceTarget === 'bubble'
                    ? '<div class="preview-container"><div data-preview></div></div>' +
                        '<h4>氣泡主題</h4><div class="grid">' +
                        themes
                            .map((n, j) => j === 5
                            ? ''
                            : '<button data-theme="' +
                                j +
                                '" class="' +
                                (draft.theme === j && (j !== 5 || draft.activeTheme < 0) ? 'on' : '') +
                                '"><i style="--a:' +
                                (palettes[j]?.[0] === '#ffffff' ? '#e1e5e4' : palettes[j]?.[0] || draft.incoming) +
                                ';--b:' +
                                (palettes[j]?.[1] || draft.out) +
                                '"></i>' +
                                n +
                                '</button>')
                            .join('') +
                        draft.customThemes
                            .map((theme, i) => '<button data-custom-theme="' +
                            i +
                            '" class="' +
                            (draft.theme === 5 && draft.activeTheme === i ? 'on' : '') +
                            '"><i style="--a:' +
                            theme.data.incoming +
                            ';--b:' +
                            theme.data.out +
                            '"></i>' +
                            esc(theme.name) +
                            '</button>')
                            .join('') +
                        '</div>' +
                        row('size', '文字大小', 'range') +
                        row('gap', '氣泡間距', 'range') +
                        ([0, 4, 5].includes(draft.theme) ? row('curve', '氣泡圓角', 'range') : '') +
                        '<div class="row">手機系統語言<select data-key="lang">' +
                        ['繁體中文', '简体中文', 'English']
                            .map((l, i) => {
                            const v = ['zh-Hant', 'zh-Hans', 'en'][i];
                            return '<option value="' + v + '" ' + (draft.lang === v ? 'selected' : '') + '>' + l + '</option>';
                        })
                            .join('') +
                        '</select></div>' +
                        ''
                    : '<section class="dialogue-section"><div class="row"><span>角色對白美化</span><input type="checkbox" aria-label="角色對白美化" data-key="dialogueEnabled" ' +
                        (draft.dialogueEnabled ? 'checked' : '') +
                        '></div>' +
                        '<div class="dialogue-hint">預設美化聯絡人的對白。聯絡人個別設定優先。</div>' +
                        (draft.dialogueEnabled || availableContacts(draft).some(c => dialogueFor(draft, c))
                            ? '<div class="dialogue-suboption">' + row('dialogueExpressions', '使用差分表情立繪', 'checkbox', '預設允許使用已上傳的表情。可在自訂頭像中為每個角色調整；沒有表情時使用普通頭像。') + '</div>' +
                                '<div class="preview-container"><div data-dialogue-preview></div></div>' +
                                row('individualFrames', '每個角色使用獨立對白框', 'checkbox', '可為目前方案中的角色指定對白框。立繪開關可獨立調整，其餘角色跟隨共用主題。') +
                                '<div data-frame-choices></div><h4>共用對白框主題</h4><div class="grid">' +
                                dialogueOptions
                                    .map(([v, n, a, b]) => '<button data-dialogue-style="' +
                                    v +
                                    '" class="' +
                                    (draft.dialogueStyle === v && (v !== 'custom' || draft.activeDialogueTheme < 0) ? 'on' : '') +
                                    '"><i style="--a:' +
                                    a +
                                    ';--b:' +
                                    b +
                                    '"></i>' +
                                    n +
                                    '</button>')
                                    .join('') +
                                draft.dialogueThemes
                                    .map((theme, i) => '<button data-dialogue-theme="' +
                                    i +
                                    '" class="' +
                                    (draft.activeDialogueTheme === i ? 'on' : '') +
                                    '"><i style="--a:' +
                                    theme.data.incoming +
                                    ';--b:' +
                                    theme.data.out +
                                    '"></i>' +
                                    esc(theme.name) +
                                    '</button>')
                                    .join('') +
                                '</div>' +
                                row('dialogueSize', '文字大小', 'range') +
                                row('dialogueGap', '對白間距', 'range')
                            : '') +
                        '</section>'),
            '<div class="row"><span>手機訊息語言 <button class="help" type="button" aria-expanded="false" aria-label="說明">?</button></span><select data-key="textLanguage">' +
                [
                    ['story', '跟隨正文'],
                    ['zh', '中文'],
                    ['yue', '廣東話'],
                    ['en', 'English'],
                    ['ja', '日本語'],
                    ['ko', '한국어'],
                    ['bilingual', '雙語'],
                    ['custom', '其他語言'],
                ]
                    .map(([value, label]) => '<option value="' +
                    value +
                    '" ' +
                    (draft.textLanguage === value ? 'selected' : '') +
                    '>' +
                    label +
                    '</option>')
                    .join('') +
                '</select></div>' +
                '<div class="tip" hidden>控制短信語言，例如發短信時只發中文或英文，避免雙語對白出戲。</div>' +
                (draft.textLanguage === 'custom' ? row('textLanguageCustom', '語言名稱', 'text') : '') +
                row('autoUpdate', '自動安裝更新', 'checkbox', '開啟後會在載入時從指定 GitHub 倉庫下載、驗證並安裝新版腳本。') +
                row('exportAll', '匯出腳本時包含所有內容', 'checkbox', '勾選時會把此腳本的氣泡主題、角色對白、聯絡人方案、頭像與立繪資料隨角色卡匯出。取消後仍會匯出腳本程式本身，但不會匯出上述腳本設定，也不影響角色卡正文或聊天紀錄。') +
                row('right', '我在右側') +
                row('avatar', '顯示頭像') +
                row('names', '顯示對方名字') +
                row('clock', '訊息時間') +
                row('read', '已讀標記', 'checkbox', '模擬已讀，並非實際回執。') +
                row('voice', '顯示語音波形', 'checkbox', '點播放鍵展開文字，暫無音訊。'),
            !planOpen
                ? directory()
                : !editing
                    ? '<div class="row"><button data-plan-back>‹ 方案</button><button data-add-person>＋ 新增聯絡人</button></div><div class="people">' +
                        list
                            .map((c, i) => c.scope === selected
                            ? '<button data-person="' +
                                i +
                                '">' +
                                (safePic(c.pic)
                                    ? '<img src="' + esc(c.pic) + '">'
                                    : '<span class="avatar">' + esc(Array.from(c.name)[0] || '?') + '</span>') +
                                '<span>' +
                                esc(c.display || c.name) +
                                '</span></button>'
                            : '')
                            .join('') +
                        '</div>'
                    : '<div class="row"><button data-back>‹ 返回</button>' +
                        esc(title(selected)) +
                        '</div>' +
                        '<div class="contact-avatar"><button data-avatar-menu aria-label="設定頭像">' +
                        (contact.pic ? '<img src="' + esc(contact.pic) + '" referrerpolicy="no-referrer">' : '<span>＋</span>') +
                        '</button><small>點擊設定頭像</small><div class="avatar-options" hidden><label class="import-button">上傳本地頭像<input hidden type="file" accept="image/*"></label><input type="text" data-key="pic" placeholder="貼上頭像網址" value="' +
                        esc(contact.pic.startsWith('data:') ? '' : contact.pic) +
                        '"><button data-clear>清除頭像</button></div></div>' +
                        row('name', '角色名稱', 'text') +
                        row('aliases', '別名', 'text', '用逗號分隔多個名稱，例如 Mat, Matt。') +
                        row('display', '顯示名稱', 'text') +
                        row('user', '這是我') +
                        '<label class="row">角色對白美化<select data-key="dialogueMode">' +
                        [['inherit', '跟隨全域設定'], ['on', '開啟'], ['off', '關閉']].map(([value, label]) => '<option value="' + value + '" ' + ((contact.dialogueMode || 'inherit') === value ? 'selected' : '') + '>' + label + '</option>').join('') +
                        '</select></label>' +
                        (dialogueFor(draft, contact) ? '<div class="dialogue-suboption">' +
                            row('usePortraits', '使用差分表情立繪', 'checkbox', '開啟後可使用此角色已上傳的表情。關閉或沒有對應表情時使用短信頭像。') +
                            (contact.usePortraits !== undefined ? '<button type="button" data-inherit-expressions>恢復跟隨全域</button>' : '') +
                            (expressionsFor(draft, contact) ? portraitEditor() : '') + '</div>' : '') +
                        row('hasFrame', '此角色使用獨立對白框', 'checkbox', '為此角色選擇對白框。關閉立繪時仍保留此框，並使用短信頭像。') +
                        (contact.frameChoice && draft.individualFrames ? frameSelect(contact) : '') +
                        '',
            '<nav class="editor-tabs"><button data-edit-bubble class="' +
                (customTarget === 'bubble' ? 'on' : '') +
                '">短信氣泡</button><button data-edit-dialogue class="' +
                (customTarget === 'dialogue' ? 'on' : '') +
                '">角色對白框</button></nav>' +
                (customTarget === 'bubble'
                    ? '<div class="preview-container"><div data-preview></div></div><label class="row">主題名稱<input type="text" data-theme-name maxlength="80" placeholder="例如 玫瑰奶茶" value="' +
                        esc(draft.customThemes[draft.activeTheme]?.name ?? pendingBubbleName) +
                        '"></label><label class="row">氣泡樣式<select data-key="customBase">' +
                        themes
                            .map((name, i) => '<option value="' +
                            i +
                            '" ' +
                            (draft.customBase === i ? 'selected' : '') +
                            '>' +
                            esc(name) +
                            '</option>')
                            .join('') +
                        '</select></label><label class="row">頭像形狀<select data-key="avatarShape"><option value="circle" ' +
                        (draft.avatarShape === 'circle' ? 'selected' : '') +
                        '>圓形</option><option value="rounded" ' +
                        (draft.avatarShape === 'rounded' ? 'selected' : '') +
                        '>圓角方形</option><option value="square" ' +
                        (draft.avatarShape === 'square' ? 'selected' : '') +
                        '>方形</option></select></label>' +
                        (draft.customCSS ? '<div class="tip">修改樣式後會保留原有 CSS 主題，另存新主題。</div>' : '') +
                        row('incoming', '左側底色', 'color') +
                        row('out', '右側底色', 'color') +
                        row('leftInk', '左側文字', 'color') +
                        row('rightInk', '右側文字', 'color') +
                        row('edge', '邊框顏色', 'color') +
                        row('stroke', '邊框粗細', 'range') +
                        row('curve', '氣泡圓角', 'range') +
                        row('size', '文字大小', 'range') +
                        row('gap', '氣泡間距', 'range') +
                        '<div class="row">字體<select data-key="font">' +
                        Object.keys(fonts)
                            .map(f => '<option value="' +
                            f +
                            '" ' +
                            (draft.font === f ? 'selected' : '') +
                            '>' +
                            fontNames[f] +
                            '</option>')
                            .join('') +
                        '</select></div>'
                    : '<div class="preview-container"><div data-dialogue-preview></div></div><label class="row">主題名稱<input type="text" data-dialogue-theme-name maxlength="80" placeholder="例如 月光" value="' +
                        esc(draft.dialogueThemes[draft.activeDialogueTheme]?.name ?? pendingDialogueName) +
                        '"></label>' +
                        '<label class="row">對白框樣式<select data-key="dialogueBase">' +
                        dialogueOptions
                            .map(([v, n]) => '<option value="' + v + '" ' + ((draft.dialogueStyle === 'custom' ? draft.dialogueBase : draft.dialogueStyle) === v ? 'selected' : '') + '>' + n + '</option>')
                            .join('') +
                        '</select></label>' +
                        row('dialogueSize', '文字大小', 'range') +
                        row('dialogueGap', '對白間距', 'range') +
                        '<label class="row">頭像框飾<select data-key="dialoguePortraitFrame">' +
                        [['auto', '跟隨主題'], ['none', '無框']].map(([v, n]) => '<option value="' + v + '" ' + (draft.dialoguePortraitFrame === v ? 'selected' : '') + '>' + n + '</option>').join('') +
                        '</select></label><label class="row">頭像框大小<select data-key="dialoguePortraitSize">' +
                        [48, 60, 76, 96, 120, 160].map(v => '<option value="' + v + '" ' + (draft.dialoguePortraitSize === v ? 'selected' : '') + '>' + v + ' px</option>').join('') +
                        '</select></label>' +
                        row('dialogueBubbleColor', '對白框顏色', 'color') +
                        row('dialogueTextColor', '文字顏色', 'color') +
                        row('dialogueBorderColor', '邊框顏色', 'color') +
                        row('dialogueBorderWidth', '邊框粗細', 'range') +
                        row('dialogueCurve', '氣泡圓角', 'range') +
                        '<div class="row">字體<select data-key="dialogueFont">' +
                        Object.keys(fonts)
                            .map(f => '<option value="' +
                            f +
                            '" ' +
                            (draft.dialogueFont === f ? 'selected' : '') +
                            '>' +
                            fontNames[f] +
                            '</option>')
                            .join('') +
                        '</select></div>' +
                        '<div class="row">頭像形狀<select data-key="dialogueAvatarShape">' +
                        [
                            ['circle', '圓形'],
                            ['rounded', '圓角方形'],
                            ['square', '方形'],
                        ]
                            .map(([v, n]) => '<option value="' +
                            v +
                            '" ' +
                            (draft.dialogueAvatarShape === v ? 'selected' : '') +
                            '>' +
                            n +
                            '</option>')
                            .join('') +
                        '</select></div>' +
                        ''),
        ][tab];
        if (tab === 0 || tab === 3) {
            const dialogue = (tab === 0 ? appearanceTarget : customTarget) === 'dialogue';
            const heading = section.querySelector('.preview-container + h4, [data-frame-choices] + h4');
            if (heading)
                heading.replaceWith(themeTools(dialogue));
            else if (tab === 3)
                section.querySelector('.preview-container').before(themeTools(dialogue));
            else
                section.querySelector('.dialogue-section').append(saveButton);
        }
        if (tab === 3) {
            const groups = {
                customBase: '主題與樣式', dialogueBase: '主題與樣式',
                incoming: '色彩', out: '色彩', leftInk: '色彩', rightInk: '色彩',
                dialogueBubbleColor: '色彩', dialogueTextColor: '色彩',
                edge: '邊框與形狀', stroke: '邊框與形狀', curve: '邊框與形狀',
                dialogueBorderColor: '邊框與形狀', dialogueBorderWidth: '邊框與形狀',
                dialogueCurve: '邊框與形狀', avatarShape: '邊框與形狀', dialogueAvatarShape: '邊框與形狀',
                size: '文字與間距', gap: '文字與間距', font: '文字與間距',
                dialogueSize: '文字與間距', dialogueGap: '文字與間距', dialogueFont: '文字與間距',
                dialoguePortraitFrame: '頭像框', dialoguePortraitSize: '頭像框',
            };
            const containers = new Map();
            for (const control of Array.from(section.querySelectorAll('[data-key]'))) {
                const label = groups[control.dataset.key || ''];
                const line = control.closest('.row');
                if (!label || !line)
                    continue;
                let body = containers.get(label);
                if (!body) {
                    const details = doc.createElement('details');
                    const id = customTarget + ':' + label;
                    details.className = 'custom-group';
                    details.open = expandedGroups.get(id) ?? (label === '主題與樣式');
                    const summary = doc.createElement('summary');
                    summary.textContent = label;
                    body = doc.createElement('div');
                    details.append(summary, body);
                    line.before(details);
                    containers.set(label, body);
                    details.addEventListener('toggle', () => {
                        if (details.isConnected)
                            expandedGroups.set(id, details.open);
                    });
                }
                body.append(line);
            }
        }
        if (tab === 3 && customTarget === 'dialogue') {
            const group = doc.createElement('details');
            group.className = 'custom-group';
            group.innerHTML = '<summary>調整立繪在頭像框內的大小</summary><div class="pose-tools"><div data-pose-picker></div><button class="import-button" data-edit-preview-pose>調整立繪</button></div>';
            section.querySelector('[data-dialogue-theme-name]').closest('label').after(group);
        }
        bindFrameChoices();
        updateMiniPreview();
        section.querySelector('[data-appearance-bubble]')?.addEventListener('click', () => {
            appearanceTarget = 'bubble';
            draw();
        });
        section.querySelector('[data-appearance-dialogue]')?.addEventListener('click', () => {
            appearanceTarget = 'dialogue';
            draw();
        });
        section.querySelector('[data-edit-bubble]')?.addEventListener('click', () => {
            customTarget = 'bubble';
            draw();
        });
        section.querySelector('[data-edit-dialogue]')?.addEventListener('click', () => {
            customTarget = 'dialogue';
            draw();
        });
        section.querySelectorAll('[data-dialogue-style]').forEach(button => (button.onclick = () => {
            draft.dialogueStyle = button.dataset.dialogueStyle;
            draft.dialogueCustom = draft.dialogueStyle === 'custom';
            draft.dialogueFontOverride = false;
            if (getScalableArt(draft.dialogueStyle))
                draft.dialogueTextColor = getScalableArt(draft.dialogueStyle)?.textInk ?? (draft.dialogueStyle === 'yakuza' ? '#f9e7c9' : '#292522');
            if (['fantasyVellum', 'gufengInk', 'daylightPaper', 'crimson', 'sapphire'].includes(draft.dialogueStyle)) {
                draft.dialogueTextColor = draft.dialogueStyle === 'crimson' ? '#f6e4ce' : draft.dialogueStyle === 'sapphire' ? '#14234e' : draft.dialogueStyle === 'gufengInk' ? '#292822' : '#38271e';
            }
            draft.dialogueCSS = '';
            draft.activeDialogueTheme = -1;
            draw();
        }));
        function selectDialogueTheme(theme) {
            Object.assign(draft, dialogueSettings(theme));
        }
        section.querySelectorAll('[data-dialogue-theme]').forEach(button => (button.onclick = () => {
            const index = Number(button.dataset.dialogueTheme);
            selectDialogueTheme(draft.dialogueThemes[index]);
            draft.activeDialogueTheme = index;
            draw();
        }));
        const dialogueImport = section.querySelector('[data-dialogue-import]');
        if (dialogueImport)
            dialogueImport.onchange = async () => {
                const file = dialogueImport.files?.[0];
                if (!file)
                    return;
                try {
                    if (file.size > 65536)
                        throw Error();
                    const raw = JSON.parse(await file.text());
                    const data = validateSkin({ ...skin, ...raw });
                    if (raw.css !== undefined)
                        customRules(raw.css);
                    const name = typeof raw.name === 'string' && raw.name.trim()
                        ? raw.name.trim().slice(0, 80)
                        : file.name.replace(/\.bubble\.json$|\.json$/i, '');
                    const base = ['galgame', 'modern', 'fantasy', 'fantasyVellum', 'gufeng', 'gufengInk', 'daylightPaper', 'crimson', 'sapphire', 'music', 'yakuza', 'chariot', 'luna', 'pinkcat', 'bluedog', 'school', 'warmwano', 'detective', 'inkPuppy', 'jadeNoir', 'blackTerminal', 'oceanFish', 'skyWings', 'swordsman', 'pearLetter', 'comic'].includes(raw.dialogueBase)
                        ? raw.dialogueBase
                        : 'galgame';
                    const avatarShape = ['circle', 'rounded', 'square'].includes(raw.avatarShape) ? raw.avatarShape : 'circle';
                    const portrait = {
                        size: [48, 60, 76, 96, 120, 160].includes(raw.portrait?.size) ? raw.portrait.size : 76,
                        frame: raw.portrait?.frame === 'none' ? 'none' : 'auto',
                    };
                    const theme = { name, data, css: raw.css || '', base, avatarShape, portrait };
                    draft.activeDialogueTheme = storeTheme(draft.dialogueThemes, theme);
                    selectDialogueTheme(theme);
                    draw();
                }
                catch {
                    toastr.error('請選擇有效的自訂氣泡 JSON');
                }
            };
        section.querySelector('[data-dialogue-export]')?.addEventListener('click', () => {
            const file = doc.createElement('a');
            const data = {
                format: 'bubble-v1',
                name: section.querySelector('[data-dialogue-theme-name]')?.value.trim() || draft.dialogueThemes[draft.activeDialogueTheme]?.name || '自訂對白框',
                dialogueBase: draft.dialogueStyle === 'custom' ? draft.dialogueBase : draft.dialogueStyle,
                avatarShape: draft.dialogueAvatarShape,
                portrait: portraitConfig(draft),
                ...skin,
                incoming: draft.dialogueBubbleColor,
                leftInk: draft.dialogueTextColor,
                edge: draft.dialogueBorderColor,
                stroke: draft.dialogueBorderWidth,
                curve: draft.dialogueCurve,
                size: draft.dialogueSize,
                gap: draft.dialogueGap,
                font: draft.dialogueFont,
                ...(draft.dialogueCSS ? { css: draft.dialogueCSS } : {}),
            };
            file.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
            file.download = '自訂對白框.json';
            file.click();
            setTimeout(() => URL.revokeObjectURL(file.href), 1000);
        });
        section.querySelector('[data-dialogue-guide]')?.addEventListener('click', () => {
            const file = doc.createElement('a');
            file.download = '文中氣泡-CSS指南.txt';
            file.href = URL.createObjectURL(new Blob([guide], { type: 'text/plain;charset=utf-8' }));
            file.click();
            setTimeout(() => URL.revokeObjectURL(file.href), 1000);
        });
        section.querySelectorAll('[data-theme]').forEach(b => (b.onclick = () => {
            draft.theme = Number(b.dataset.theme);
            draft.customCSS = '';
            draft.activeTheme = -1;
            draw();
        }));
        section.querySelectorAll('.help').forEach(b => (b.onclick = () => {
            const tip = b.closest('.row')?.nextElementSibling;
            if (!tip)
                return;
            tip.hidden = !tip.hidden;
            b.setAttribute('aria-expanded', String(!tip.hidden));
        }));
        section.querySelector('[data-guide]')?.addEventListener('click', () => {
            const a = doc.createElement('a');
            a.download = '文中氣泡-CSS指南.txt';
            a.href = URL.createObjectURL(new Blob([guide], { type: 'text/plain;charset=utf-8' }));
            a.click();
            setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        });
        section.querySelectorAll('[data-custom-theme]').forEach(button => (button.onclick = () => {
            const i = Number(button.dataset.customTheme);
            const theme = draft.customThemes[i];
            Object.assign(draft, theme.data, {
                theme: 5,
                customCSS: theme.css,
                customBase: theme.base ?? 5,
                avatarShape: theme.avatarShape ?? draft.avatarShape,
                activeTheme: i,
            });
            draw();
        }));
        const file = section.querySelector('[data-skin]');
        if (file)
            file.onchange = async () => {
                const f = file.files?.[0];
                if (!f)
                    return;
                try {
                    if (f.size > 65536)
                        throw Error();
                    const raw = JSON.parse(await f.text());
                    const data = validateSkin({ ...skin, ...raw });
                    if (raw.css !== undefined)
                        customRules(raw.css);
                    const name = typeof raw.name === 'string' && raw.name.trim()
                        ? raw.name.trim().slice(0, 80)
                        : f.name.replace(/\.bubble\.json$|\.json$/i, '');
                    const base = Number.isInteger(raw.base) && raw.base >= 0 && raw.base < themes.length ? raw.base : 5;
                    const avatarShape = ['circle', 'rounded', 'square'].includes(raw.avatarShape) ? raw.avatarShape : undefined;
                    const activeTheme = storeTheme(draft.customThemes, { name, data, css: raw.css || '', base, avatarShape });
                    Object.assign(draft, data, {
                        theme: 5,
                        customCSS: raw.css || '',
                        customBase: base,
                        avatarShape: avatarShape ?? draft.avatarShape,
                        activeTheme,
                    });
                    draw();
                }
                catch {
                    toastr.error('請選擇自訂氣泡匯出的 bubble-v1 JSON');
                }
            };
        section.querySelector('[data-download]')?.addEventListener('click', () => {
            const a = doc.createElement('a');
            const data = {
                format: 'bubble-v1',
                name: section.querySelector('[data-theme-name]')?.value.trim() || draft.customThemes[draft.activeTheme]?.name || '自訂氣泡',
                base: draft.theme === 5 ? draft.customBase : draft.theme,
                avatarShape: draft.avatarShape,
                ...(draft.customCSS ? { css: draft.customCSS } : {}),
                ...Object.fromEntries(Object.keys(skin).map(k => [k, draft[k]])),
            };
            a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
            a.download = '自訂氣泡.json';
            a.click();
            setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        });
        if (tab !== 2)
            return;
        section.querySelector('[data-plan-back]')?.addEventListener('click', () => {
            planOpen = false;
            editing = false;
            draw();
        });
        section.querySelector('[data-add-person]')?.addEventListener('click', () => {
            editing = true;
            pick(list.length);
            draw();
        });
        section.querySelector('[data-new-plan]')?.addEventListener('click', () => {
            const name = window.parent.prompt('方案名稱');
            if (!name?.trim())
                return;
            if (draft.contacts.some(contact => contact.scope === 'plan:' + name.trim()) ||
                draft.plans.includes('plan:' + name.trim()) ||
                draft.activePlan === 'plan:' + name.trim()) {
                toastr.warning('方案名稱已存在');
                return;
            }
            selected = 'plan:' + name.trim();
            draft.plans.push(selected);
            draft.activePlan = selected || '@global';
            planOpen = true;
            draw();
        });
        section.querySelectorAll('[data-use-plan]').forEach(b => (b.onclick = () => {
            selected = b.dataset.usePlan;
            draft.activePlan = selected || '@global';
            s.activePlan = draft.activePlan;
            if (SillyTavern.getCurrentChatId?.()) {
                SillyTavern.chatMetadata.bubble_active_plan = draft.activePlan;
                void SillyTavern.saveMetadata().catch(error => console.warn('文中氣泡：儲存方案失敗', error));
            }
            syncPortraitPrompt();
            active.forEach(({ original }, el) => el.replaceWith(original));
            active.clear();
            schedule();
            draw();
        }));
        section.querySelectorAll('[data-edit-plan]').forEach(b => (b.onclick = () => {
            selected = b.dataset.editPlan;
            planOpen = true;
            draw();
        }));
        section
            .querySelectorAll('[data-plan-menu]')
            .forEach(b => (b.onclick = () => b.parentElement?.classList.toggle('revealed')));
        section.querySelectorAll('.plan-row').forEach(row => {
            let x = 0;
            row.addEventListener('touchstart', e => {
                x = e.touches[0].clientX;
            }, { passive: true });
            row.addEventListener('touchend', e => {
                const d = e.changedTouches[0].clientX - x;
                if (Math.abs(d) > 35)
                    row.classList.toggle('revealed', d < 0);
            }, { passive: true });
        });
        section.querySelectorAll('[data-delete-plan]').forEach(b => (b.onclick = () => {
            const key = b.dataset.deletePlan;
            if (!window.parent.confirm('刪除此方案及其聯絡人？'))
                return;
            draft.contacts = draft.contacts.filter(c => c.scope !== key);
            draft.plans = draft.plans.filter(plan => plan !== key);
            if (draft.activePlan === (key || '@global'))
                draft.activePlan = '';
            draw();
        }));
        section.querySelectorAll('[data-export-plan]').forEach(b => (b.onclick = () => {
            const key = b.dataset.exportPlan;
            const a = doc.createElement('a');
            a.href = URL.createObjectURL(new Blob([
                JSON.stringify({
                    format: 'bubble-contacts-v1',
                    name: key.startsWith('plan:') ? key.slice(5) : title(key),
                    contacts: list.filter(c => c.scope === key),
                }),
            ], { type: 'application/json' }));
            a.download = '通訊錄方案.json';
            a.click();
            setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        }));
        const planImport = section.querySelector('[data-plan-import]');
        if (planImport)
            planImport.onchange = async () => {
                try {
                    const data = JSON.parse(await planImport.files[0].text());
                    if (data.format !== 'bubble-contacts-v1' ||
                        typeof data.name !== 'string' ||
                        !Array.isArray(data.contacts) ||
                        !data.contacts.every((c) => typeof c.name === 'string' &&
                            typeof c.aliases === 'string' &&
                            typeof c.display === 'string' &&
                            typeof c.pic === 'string' &&
                            typeof c.user === 'boolean' &&
                            validPortraits(c.portraits) &&
                            (c.frameChoice === undefined || typeof c.frameChoice === 'string') &&
                            (c.dialogueMode === undefined || ['inherit', 'on', 'off'].includes(c.dialogueMode)) &&
                            (c.usePortraits === undefined || typeof c.usePortraits === 'boolean') &&
                            (!c.pic || safePic(c.pic))))
                        throw Error();
                    let key = 'plan:' + data.name;
                    while (list.some(c => c.scope === key) || draft.plans.includes(key))
                        key += ' (副本)';
                    list.push(...data.contacts.map((c) => ({ ...c, scope: key })));
                    draft.plans.push(key);
                    draft.activePlan = key;
                    selected = key;
                    draw();
                }
                catch {
                    toastr.error('方案格式不符');
                }
            };
        section.querySelectorAll('[data-person]').forEach(b => (b.onclick = () => {
            editing = true;
            pick(Number(b.dataset.person));
            draw();
        }));
        section.querySelector('[data-back]')?.addEventListener('click', () => {
            if (contact.name.trim() && !applyContact())
                return;
            editing = false;
            draw();
        });
        section.querySelector('[data-clear]')?.addEventListener('click', () => {
            contact.pic = '';
            draw();
        });
        section.querySelector('[data-avatar-menu]')?.addEventListener('click', () => {
            const options = section.querySelector('.avatar-options');
            options.hidden = !options.hidden;
        });
        if (tab === 2 && editing && dialogueFor(draft, contact) && expressionsFor(draft, contact))
            bindPortraitEditor();
        section.querySelector('[data-inherit-expressions]')?.addEventListener('click', () => {
            delete contact.usePortraits;
            draw();
        });
        const upload = section.querySelector('input[accept="image/*"]:not([multiple])');
        if (upload)
            upload.onchange = async () => {
                const f = upload.files?.[0];
                if (!f)
                    return;
                try {
                    const bmp = await createImageBitmap(f);
                    const crop = doc.createElement('dialog');
                    crop.className = 'crop-dialog';
                    crop.innerHTML =
                        '<h4>調整頭像</h4><canvas width="400" height="400"></canvas><label class="row">縮放<input type="range" min="100" max="400" value="100"></label><div class="row"><button data-cancel>取消</button><button data-confirm class="primary">套用</button></div>';
                    root.append(crop);
                    const canvas = crop.querySelector('canvas'), ctx = canvas.getContext('2d'), zoom = crop.querySelector('input');
                    const base = 400 / Math.min(bmp.width, bmp.height);
                    let scale = base, x = 0, y = 0, drag = null;
                    const paint = () => {
                        const w = bmp.width * scale, h = bmp.height * scale;
                        x = Math.max(200 - w / 2, Math.min(w / 2 - 200, x));
                        y = Math.max(200 - h / 2, Math.min(h / 2 - 200, y));
                        ctx.clearRect(0, 0, 400, 400);
                        ctx.drawImage(bmp, 200 + x - w / 2, 200 + y - h / 2, w, h);
                    };
                    canvas.onpointerdown = e => {
                        canvas.setPointerCapture(e.pointerId);
                        drag = { x: e.clientX, y: e.clientY };
                    };
                    canvas.onpointermove = e => {
                        if (!drag)
                            return;
                        x += ((e.clientX - drag.x) * 400) / canvas.clientWidth;
                        y += ((e.clientY - drag.y) * 400) / canvas.clientWidth;
                        drag = { x: e.clientX, y: e.clientY };
                        paint();
                    };
                    canvas.onlostpointercapture = () => {
                        drag = null;
                    };
                    zoom.oninput = () => {
                        const next = (base * Number(zoom.value)) / 100;
                        x *= next / scale;
                        y *= next / scale;
                        scale = next;
                        paint();
                    };
                    crop.querySelector('[data-cancel]').addEventListener('click', () => {
                        crop.close();
                        crop.remove();
                    });
                    crop.querySelector('[data-confirm]').addEventListener('click', () => {
                        const result = doc.createElement('canvas');
                        result.width = result.height = 160;
                        result.getContext('2d').drawImage(canvas, 0, 0, 160, 160);
                        contact.pic = result.toDataURL('image/jpeg', 0.86);
                        crop.close();
                        draw();
                    });
                    crop.addEventListener('close', () => {
                        bmp.close();
                        crop.remove();
                    });
                    paint();
                    crop.showModal();
                }
                catch {
                    toastr.error('無法讀取圖片');
                }
            };
    }
    function portraitEditor() {
        return ('<div class="poses"><div class="row"><label class="import-button">批量上傳本地檔案<input hidden multiple type="file" accept="image/*" data-poses></label></div>' +
            '<textarea data-links rows="3" placeholder="或上傳圖床地址，每行一個網址。"></textarea><button data-urls>匯入網址</button><small role="status"></small>' +
            (contact.portraits || [])
                .map((x, i) => '<div class="row"><button class="pose-thumbnail" data-crop="' +
                i +
                '" aria-label="調整立繪"><img src="' +
                esc(x.src) +
                '" referrerpolicy="no-referrer"></button><input type="text" aria-label="立繪代碼" data-code="' +
                i +
                '" value="' +
                esc(x.code) +
                '"><button data-drop="' +
                i +
                '" aria-label="移除立繪">×</button></div>')
                .join('') +
            '</div>');
    }
    async function readPortrait(file) {
        const bmp = await createImageBitmap(file);
        try {
            const canvas = doc.createElement('canvas');
            const scale = Math.min(1, 768 / Math.max(bmp.width, bmp.height));
            canvas.width = Math.max(1, Math.round(bmp.width * scale));
            canvas.height = Math.max(1, Math.round(bmp.height * scale));
            canvas.getContext('2d').drawImage(bmp, 0, 0, canvas.width, canvas.height);
            return canvas.toDataURL('image/webp', 0.88);
        }
        finally {
            bmp.close();
        }
    }
    function editPortrait(owner, portrait, onApply) {
        const current = tab === 3 ? draft : forSpeaker(draft, owner);
        const base = current.dialogueStyle === 'custom' ? current.dialogueBase : current.dialogueStyle;
        const scalable = getScalableArt(base);
        const decorated = (['fantasyVellum', 'gufengInk', 'daylightPaper', 'crimson', 'sapphire', 'chariot', 'luna', 'pinkcat', 'bluedog', 'school', 'warmwano'].includes(base) || !!scalable) && current.dialoguePortraitFrame !== 'none';
        const crop = doc.createElement('dialog');
        crop.className = 'crop-dialog';
        crop.innerHTML =
            '<h4>調整對白立繪</h4><div class="pose-crop-frame pose-viewport"><img alt="" referrerpolicy="no-referrer"></div>' +
                '<label class="row">縮放<input type="range" min="1" max="4" step="0.05" data-zoom></label>' +
                '<label class="row">左右<input type="range" min="-70" max="70" data-x></label>' +
                '<label class="row">上下<input type="range" min="-70" max="70" data-y></label>' +
                '<label class="row">允許立繪上方出框<input type="checkbox" data-popout></label>' +
                '<div class="row"><button data-cancel>取消</button><button data-confirm class="primary">套用</button></div>';
        root.append(crop);
        const image = crop.querySelector('img');
        image.src = portrait.src;
        if (decorated) {
            const overlay = doc.createElement('span');
            overlay.className = 'crop-decoration';
            overlay.style.backgroundImage = 'url("' + (scalable?.portrait ?? stationeryArt[base]?.portrait ?? (base === 'chariot' ? tarotArt.chariot.portrait : base === 'luna' ? tarotArt.luna.portrait : base === 'crimson' ? jewelArt.crimson.portrait : base === 'sapphire' ? jewelArt.sapphire.portrait : base === 'gufengInk' ? gufengArt.portrait : base === 'daylightPaper' ? daylightArt.portrait : dialogueAssets.portrait)) + '")';
            const holder = doc.createElement('div');
            holder.className = 'crop-art-holder';
            if (scalable) {
                holder.classList.add('scalable-crop');
                holder.style.setProperty('--portrait-inset', portraitInset(scalable));
                if (scalable.roundPortrait) {
                    holder.classList.add('round-art-crop');
                    holder.style.setProperty('--portrait-art', 'url("' + scalable.portrait + '")');
                }
            }
            if (base === 'music' || base === 'yakuza') {
                holder.classList.add('round-art-crop');
                holder.style.setProperty('--portrait-art', 'url("' + scalable.portrait + '")');
            }
            if (base === 'daylightPaper')
                holder.classList.add('daylight-crop');
            if (base === 'crimson' || base === 'sapphire')
                holder.classList.add('jewel-crop');
            if (base === 'chariot' || base === 'luna')
                holder.classList.add('tarot-crop');
            if (Object.hasOwn(stationeryArt, base))
                holder.classList.add('tarot-crop');
            image.parentElement.before(holder);
            holder.append(image.parentElement, overlay);
        }
        const zoom = crop.querySelector('[data-zoom]'), x = crop.querySelector('[data-x]'), y = crop.querySelector('[data-y]');
        zoom.value = String(portrait.zoom ?? 1);
        x.value = String(portrait.x ?? 0);
        y.value = String(portrait.y ?? 0);
        const popout = crop.querySelector('[data-popout]');
        popout.checked = portrait.popout === true;
        const update = () => {
            positionPortrait(image, {
                zoom: Number(zoom.value), x: Number(x.value), y: Number(y.value), popout: popout.checked,
            });
        };
        popout.oninput = update;
        const frame = crop.querySelector('.pose-crop-frame');
        let dragging;
        if (!decorated && current.dialoguePortraitFrame !== 'none') {
            const shape = current.dialogueCustom ? current.dialogueAvatarShape : 'circle';
            frame.style.borderRadius = shape === 'circle' ? '50%' : shape === 'rounded' ? '20%' : '3%';
        }
        frame.onpointerdown = event => {
            frame.setPointerCapture(event.pointerId);
            dragging = { x: event.clientX, y: event.clientY };
        };
        frame.onpointermove = event => {
            if (!dragging)
                return;
            const bounds = frame.getBoundingClientRect();
            x.value = String(Math.max(-70, Math.min(70, Number(x.value) + ((event.clientX - dragging.x) / bounds.width) * 100)));
            y.value = String(Math.max(-70, Math.min(70, Number(y.value) + ((event.clientY - dragging.y) / bounds.height) * 100)));
            dragging = { x: event.clientX, y: event.clientY };
            update();
        };
        frame.onpointerup = () => {
            dragging = undefined;
        };
        frame.onpointercancel = () => {
            dragging = undefined;
        };
        [zoom, x, y].forEach(control => (control.oninput = update));
        crop.querySelector('[data-cancel]').addEventListener('click', () => {
            crop.close();
            crop.remove();
        });
        crop.querySelector('[data-confirm]').addEventListener('click', () => {
            portrait.popout = popout.checked;
            previewPose = JSON.stringify([owner.name, portrait.code]);
            portrait.zoom = Number(zoom.value);
            portrait.x = Number(x.value);
            portrait.y = Number(y.value);
            crop.close();
            crop.remove();
            onApply();
        });
        crop.addEventListener('close', () => crop.remove());
        update();
        crop.showModal();
    }
    function bindPortraitEditor() {
        const portraits = (contact.portraits ??= []);
        section.querySelectorAll('[data-crop] img').forEach(img => {
            positionPortrait(img, portraits[Number(img.parentElement.dataset.crop)]);
        });
        const file = section.querySelector('[data-poses]');
        const links = section.querySelector('[data-links]');
        const status = section.querySelector('.poses small');
        section.querySelectorAll('[data-code]').forEach(input => (input.oninput = () => {
            portraits[Number(input.dataset.code)].code = input.value.trim();
            status.textContent = validPortraits(portraits) ? '' : '請使用不同的代碼，限文字、數字、底線和連字號。';
        }));
        section.querySelectorAll('[data-drop]').forEach(btn => (btn.onclick = () => {
            portraits.splice(Number(btn.dataset.drop), 1);
            draw();
        }));
        section.querySelectorAll('[data-crop]').forEach(button => (button.onclick = () => {
            const portrait = portraits[Number(button.dataset.crop)];
            editPortrait(contact, portrait, draw);
        }));
        function add(batch) {
            const used = new Set(portraits.map(x => norm(x.code)));
            for (const x of batch)
                portraits.push({ code: portraitName(x.name, contact, used), src: x.src });
            draw();
        }
        section.querySelector('[data-urls]').onclick = () => {
            const urls = links.value
                .split(/\r?\n/)
                .map(x => x.trim())
                .filter(Boolean);
            try {
                if (!urls.length || urls.some(x => !/^https:\/\/\S+$/i.test(x) || !new URL(x).hostname))
                    throw Error();
                add(urls.map(src => ({ src, name: src })));
            }
            catch {
                status.textContent = '每行請填一個完整的 HTTPS 圖片網址。';
            }
        };
        file.onchange = async () => {
            const files = Array.from(file.files || []);
            if (!files.length)
                return;
            const batch = [];
            const controls = Array.from(dlg.querySelectorAll('button:enabled,input:enabled,select:enabled'));
            controls.forEach(el => (el.disabled = true));
            try {
                for (const f of files) {
                    status.textContent = '讀取圖片 ' + (batch.length + 1) + ' / ' + files.length;
                    batch.push({ name: f.name, src: await readPortrait(f) });
                }
                if (file.isConnected && dlg.open)
                    add(batch);
            }
            catch {
                status.textContent = '圖片讀取失敗，請檢查檔案後重試。';
            }
            finally {
                controls.forEach(el => (el.disabled = false));
                file.value = '';
            }
        };
    }
    function applyContact() {
        if (!validPortraits(contact.portraits)) {
            toastr.warning('立繪代碼須唯一，限 1–48 個文字、數字、底線或連字號');
            return false;
        }
        if (!contact.name.trim() || (contact.pic && !safePic(contact.pic))) {
            toastr.warning('請填寫名稱，頭像可留空或使用 HTTPS 圖片');
            return false;
        }
        draft.contacts[index] = { ...contact, portraits: contact.portraits?.map(p => ({ ...p })) };
        return true;
    }
    section.oninput = e => {
        const el = e.target, k = el.dataset.key;
        if (!k)
            return;
        poseOnlyChange = false;
        if (k === 'hasFrame') {
            assignFrame(contact, el.checked ? contact.frameChoice || (draft.activeDialogueTheme >= 0
                ? 'saved:' + norm(draft.dialogueThemes[draft.activeDialogueTheme].name)
                : draft.dialogueStyle === 'custom' ? draft.dialogueBase : draft.dialogueStyle) : '');
            draw();
            return;
        }
        if (k === 'usePortraits') {
            contact.usePortraits = el.checked;
            draw();
            return;
        }
        if (k === 'dialogueMode') {
            contact.dialogueMode = el.value;
            draw();
            return;
        }
        if (tab === 3 && customTarget === 'bubble') {
            if (draft.customCSS) {
                if (!draft.customThemes.some(theme => theme.css === draft.customCSS)) {
                    const previousData = Object.fromEntries(Object.keys(skin).map(key => [key, draft[key]]));
                    draft.customThemes.push({
                        name: '原有 CSS 主題',
                        data: previousData,
                        css: draft.customCSS,
                        base: draft.customBase,
                        avatarShape: draft.avatarShape,
                    });
                }
                draft.customCSS = '';
            }
            draft.theme = 5;
            draft.activeTheme = -1;
        }
        if (tab === 3 && customTarget === 'dialogue') {
            if (draft.dialogueCSS) {
                if (!draft.dialogueThemes.some(theme => theme.css === draft.dialogueCSS)) {
                    draft.dialogueThemes.push({
                        name: '原有對白 CSS',
                        data: {
                            ...skin,
                            incoming: draft.dialogueBubbleColor,
                            leftInk: draft.dialogueTextColor,
                            edge: draft.dialogueBorderColor,
                            stroke: draft.dialogueBorderWidth,
                            curve: draft.dialogueCurve,
                            size: draft.dialogueSize,
                            gap: draft.dialogueGap,
                            font: draft.dialogueFont,
                        },
                        css: draft.dialogueCSS,
                    });
                }
                draft.dialogueCSS = '';
            }
            draft.dialogueCustom = true;
            draft.activeDialogueTheme = -1;
        }
        if (k === 'avatarShape') {
            draft.avatarShape = el.value;
            updateMiniPreview();
            return;
        }
        if (k === 'customBase') {
            draft.customBase = Number(el.value);
            updateMiniPreview();
            return;
        }
        if (k === 'dialogueFont') {
            draft.dialogueFontOverride = true;
        }
        if (k === 'dialogueBase') {
            const field = section.querySelector('[data-dialogue-theme-name]');
            const pendingName = field.value;
            draft.dialogueBase = el.value;
            if (getScalableArt(el.value))
                draft.dialogueTextColor = getScalableArt(el.value)?.textInk ?? (el.value === 'yakuza' ? '#f9e7c9' : '#292522');
            if (el.value === 'crimson' || el.value === 'sapphire')
                draft.dialogueTextColor = el.value === 'crimson' ? '#f6e4ce' : '#14234e';
            if (['fantasyVellum', 'gufengInk', 'daylightPaper'].includes(el.value)) {
                draft.dialogueTextColor = el.value === 'gufengInk' ? '#292822' : '#38271e';
            }
            draft.dialogueStyle = 'custom';
            draft.dialogueCustom = true;
            draft.activeDialogueTheme = -1;
            draw();
            section.querySelector('[data-dialogue-theme-name]').value = pendingName;
            return;
        }
        (tab === 2 ? contact : draft)[k] =
            el.type === 'checkbox' ? el.checked : el.type === 'range' || k === 'dialoguePortraitSize' ? Number(el.value) : el.value;
        if (k === 'individualFrames' || k === 'dialogueEnabled' || k === 'dialogueExpressions' || k === 'dialogueCustom') {
            draw();
            return;
        }
        if (k === 'promptInjectionEnabled' || k === 'textLanguage') {
            draw();
            return;
        }
        if (el.type === 'range')
            el.previousElementSibling.textContent = el.value + ' px';
        if (tab === 0 || tab === 3)
            updateMiniPreview();
    };
    dlg.querySelectorAll('aside > nav button').forEach((b, i) => (b.onclick = () => {
        if (tab === 2 && editing && contact.name && !applyContact())
            return;
        editing = false;
        planOpen = false;
        tab = i;
        draw();
    }));
    dlg.querySelector('[data-close]').addEventListener('click', () => dlg.close());
    function syncExportFlag(enabled) {
        const id = getScriptId();
        const find = (nodes) => nodes.flatMap(node => node.type === 'folder' ? node.scripts : [node]).filter(node => node.id === id);
        const matches = ['character', 'global', 'preset'].filter(type => {
            try {
                return find(getScriptTrees({ type })).length > 0;
            }
            catch {
                return false;
            }
        });
        if (matches.length !== 1)
            throw Error('無法辨識腳本');
        const type = matches[0];
        const scripts = find(getScriptTrees({ type }));
        if (scripts.length !== 1)
            throw Error('腳本重複');
        const [script] = scripts;
        if (script.export_with?.data === enabled)
            return;
        const updated = updateScriptTreesWith(nodes => {
            const targets = find(nodes);
            if (targets.length !== 1)
                throw Error('腳本重複');
            targets[0].export_with = { button: targets[0].export_with?.button ?? true, data: enabled };
            return nodes;
        }, { type });
        const verified = find(updated);
        if (verified.length !== 1 || verified[0].export_with?.data !== enabled)
            throw Error('匯出設定未寫入');
    }
    saveButton.addEventListener('click', () => {
        if (tab === 3 && !(poseOnlyChange && customTarget === 'dialogue' && !section.querySelector('[data-dialogue-theme-name]')?.value.trim())) {
            const dialogue = customTarget === 'dialogue';
            const field = section.querySelector('[data-theme-name],[data-dialogue-theme-name]');
            const name = field.value.trim();
            if (!name) {
                toastr.warning('請輸入主題名稱');
                field.focus();
                field.select();
                return;
            }
            else if (dialogue) {
                field.value = name;
                draft.dialogueCustom = true;
                draft.activeDialogueTheme = -1;
            }
            else {
                field.value = name;
                draft.theme = 5;
                draft.activeTheme = -1;
            }
        }
        if (tab === 2 && editing && contact.name && !applyContact())
            return;
        savePendingCustomThemes();
        try {
            syncExportFlag(draft.exportAll);
        }
        catch (error) {
            toastr.warning('匯出設定未同步，請在酒館助手確認「匯出時包含變量」。其他設定仍會儲存。');
        }
        replaceVariables({ ...getVariables(vars), bubbles: { ...draft, activePlan: legacyPlan } }, vars);
        s = draft;
        if (SillyTavern.getCurrentChatId?.()) {
            SillyTavern.chatMetadata.bubble_active_plan = draft.activePlan;
            void SillyTavern.saveMetadata().catch(error => console.warn('文中氣泡：儲存方案失敗', error));
        }
        syncPortraitPrompt();
        active.forEach(({ original }, el) => el.replaceWith(original));
        active.clear();
        schedule();
        dlg.close();
    });
    function open() {
        section.replaceChildren();
        pendingBubbleName = pendingDialogueName = frameOwner = '';
        draft = JSON.parse(JSON.stringify(s));
        draft.activePlan = savedChatPlan();
        selected = draft.activePlan === '@global' ? '' : draft.activePlan || chatKey();
        editing = false;
        planOpen = false;
        pick(0);
        draw();
        if (!dlg.open)
            dlg.showModal();
        if (typeof getScriptTrees === 'function')
            void upgrade(false);
    }
    const update = dlg.querySelector('[data-update]');
    const get = async (path) => {
        const r = await fetch(BASE + path, { cache: 'no-store', credentials: 'omit' });
        if (!r.ok)
            throw Error('GitHub ' + r.status);
        return r;
    };
    const getApi = async (path) => {
        const r = await fetch(CONTENTS + path + '?ref=main&t=' + Date.now(), {
            cache: 'no-store', credentials: 'omit', headers: { Accept: 'application/vnd.github.raw+json' },
        });
        if (!r.ok)
            throw Error('GitHub API ' + r.status);
        return r;
    };
    const check = createUpdateChecker(async () => {
        try {
            return await (await getApi('manifest-v2.json')).json();
        }
        catch {
            return await (await get('manifest-v2.json?t=' + Date.now())).json();
        }
    });
    async function upgrade(manual) {
        if (update.disabled)
            return;
        update.disabled = true;
        update.textContent = '檢查中…';
        try {
            const m = await check(true);
            if (!isNewer(m.version, VERSION)) {
                update.textContent = manual ? '已是最新版' : '檢查更新';
                return;
            }
            update.textContent = '更新 ' + m.version;
            if (manual
                ? !window.parent.confirm('安裝文中氣泡 v' + m.version + '？請先儲存未套用的設定。')
                : !s.autoUpdate || dlg.open)
                return;
            const releasePath = 'releases/' + m.version + '.js';
            let code = '';
            try {
                code = await (await get(releasePath)).text();
            }
            catch {
                // Retry through the GitHub Contents API below.
            }
            if (!code || (await sha256Hex(code)) !== m.sha256)
                code = await (await getApi(releasePath)).text();
            if (!code || code.length > 2000000 || (await sha256Hex(code)) !== m.sha256)
                throw Error('版本校驗失敗');
            const id = getScriptId();
            const count = (nodes) => nodes.reduce((n, x) => n + (x.type === 'folder' ? count(x.scripts) : Number(x.id === id)), 0);
            const matches = ['global', 'character', 'preset'].filter(type => {
                try {
                    return count(getScriptTrees({ type })) > 0;
                }
                catch {
                    return false;
                }
            });
            if (matches.length !== 1)
                throw Error('找不到唯一腳本');
            updateScriptTreesWith(t => replaceScriptContent(t, id, code), { type: matches[0] });
            update.textContent = '已提交更新';
            toastr.success('已提交更新 v' + m.version);
        }
        catch (e) {
            update.textContent = '重試更新';
            if (manual)
                toastr.error(String(e));
            else
                console.warn('文中氣泡更新', e);
        }
        finally {
            update.disabled = false;
        }
    }
    update.onclick = () => void upgrade(true);
    if (typeof getScriptTrees === 'function')
        void upgrade(false);
    let persona = SillyTavern.name1;
    if (tavern_events.SETTINGS_UPDATED)
        eventOn(tavern_events.SETTINGS_UPDATED, () => {
            if (persona !== SillyTavern.name1) {
                persona = SillyTavern.name1;
                active.forEach(({ rows }, el) => render(el.shadowRoot, rows));
            }
        });
    eventOn(QR_EVENT, open);
    eventOn(getButtonEvent('文中氣泡'), open);
    if (typeof uninjectPrompts === 'function')
        uninjectPrompts(promptIds);
    syncPortraitPrompt();
    eventOn(tavern_events.CHAT_CHANGED, () => {
        s.activePlan = savedChatPlan();
        syncPortraitPrompt();
        dlg.close();
        schedule();
    });
    enableQuickReply(api)
        .then(() => {
        qrReady = true;
        if (disposed)
            disableQuickReply(api);
    })
        .catch(e => console.warn('文中氣泡：可使用腳本庫按鈕', e));
    $(window).on('pagehide', () => {
        disposed = true;
        if (typeof uninjectPrompts === 'function')
            uninjectPrompts(promptIds);
        clearLegacyPromptVariables();
        clearTimeout(timer);
        obs.disconnect();
        host.remove();
        active.forEach(({ original }, el) => el.replaceWith(original));
        if (qrReady)
            disableQuickReply(api);
    });
    scan();
});
})();