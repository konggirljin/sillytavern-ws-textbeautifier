(()=>{const guide = "文中氣泡 · CSS 主題製作指南\n把下面整段交給 AI，最後加上你想要的風格。\n\n請為 SillyTavern 文中氣泡製作一份 UTF-8 JSON 檔，只輸出合法 JSON，不要 Markdown、HTML 或 JavaScript。格式如下，css 是一個 JSON 字串。檔案小於 64 KiB，CSS 最多 48000 字元。沿用這個 format。\n{\"format\":\"bubble-v1\",\"css\":\".msg{background:#fff4eb;color:#38251f;border:1px solid #c9997d;border-radius:18px 18px 18px 4px}.right .msg{background:#49352e;color:#fff5db;border-radius:18px 18px 4px 18px}.msg::after{content:'✦';color:#c39353;margin-left:5px}\"}\n\n每條 CSS 選擇器必須以 . 開頭。腳本會自動限定在 Custom 的 Shadow DOM。每個訊息的結構是 .line > .avatar 和 .line > .msg，右側為 .line.right，連續發言有 .same。頭像可能隱藏。氣泡內可用 .name、time、time b、blockquote、.voice、.wave span、.trans、.media。系統行用 .day。可用 .msg.kind-location a、.map-tile、.kind-contact、.kind-image、.kind-sticker、.kind-deleted、.kind-missed_call、.kind-call、.kind-video_call、.kind-reply、.kind-transfer、.kind-file、.kind-voice。\n支援漸層、多重陰影、文字陰影、邊框、圓角、:before、:after、Unicode 花紋、系統字型及 clamp()。覆蓋既有顏色可用 !important。請同時設計左右兩側，保留時間、語音按鈕和長文換行，兼容手機。使用百分比和 max-width，避免遮擋正文。禁止外部資源、url、image、@ 規則、CSS 註解、反斜線、巢狀規則、:host、fixed 或 sticky。勿使用不受信任的主題。\n可選欄位 incoming、out、leftInk、rightInk、edge 為六位 HEX，size 12–24、gap 和 curve 0–24、stroke 0–4 均為整數，font 可用 sans、serif、script、kai、oldsong、yuanti、pixel、shaohua、abbrfes。可選 base 為 0–7，依序代表 WhatsApp、iMessage、WeChat、Instagram、Novel、Custom、西方奇幻、古風。使用 CSS 時請在 CSS 直接指定文字色、邊框和字型。\n匯入方式為外觀 → 匯入自訂氣泡 → 儲存設定。每次匯入會新增一款獨立主題，名稱使用 JSON 的 name 欄位或檔案名稱。\r\n\r\n\r\n\n角色對白框：在「自訂氣泡」選「角色對白框」後匯入。短信 CSS 的 .msg、.name、.avatar 會分別對應對白框、名字及頭像。對白框採用左側頭像，短信專用的 .right 選擇器不會生效。\r\n";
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
const css = "* {\n  box-sizing: border-box;\n}\n:host {\n  display: block;\n  margin: 0;\n  color: #24372f;\n  font:\n    15px 'Segoe UI',\n    'Microsoft JhengHei',\n    sans-serif;\n  --green: #08765e;\n  --line: #e6eae6;\n  --r: 16px;\n}\nmain {\n  max-width: 1100px;\n  margin: auto;\n  display: grid;\n  grid-template-columns: 1.45fr 1fr;\n  gap: 5%;\n  align-items: center;\n  padding: 36px;\n}\narticle,\naside {\n  min-width: 0;\n}\nbutton,\ninput,\nselect {\n  font: inherit;\n  color: inherit;\n  accent-color: var(--green);\n}\nbutton,\nselect {\n  cursor: pointer;\n  border: 0;\n  background: none;\n  border-radius: 9px;\n  padding: 8px 12px;\n}\nbutton:hover {\n  background: #e1ebe5;\n}\nbutton:active {\n  transform: scale(0.97);\n}\nbutton.on,\n.primary {\n  color: white;\n  background: var(--green);\n}\n.primary:hover {\n  background: #065744;\n}\nheader,\nfooter,\n.row,\nnav,\n.line,\n.voice {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\nheader {\n  font-weight: 600;\n}\narticle header {\n  font-size: 13px;\n  color: #627269;\n}\np {\n  font:\n    17px/2 Georgia,\n    'PMingLiU',\n    serif;\n  letter-spacing: 0.04em;\n  margin: 20px 0;\n}\nnav {\n  background: #e7eae4;\n  border-radius: 11px;\n  padding: 3px;\n  font-size: 14px;\n  gap: 1px;\n}\nnav button {\n  flex: 1;\n  white-space: nowrap;\n}\nnav .on {\n  background: white;\n  color: var(--green);\n  box-shadow: 0 1px 4px #142f2114;\n}\naside {\n  background: white;\n  border: 1px solid #ffffff;\n  border-radius: 22px;\n  padding: 24px;\n  box-shadow:\n    0 14px 48px #344d4014,\n    0 2px 6px #344d4008;\n}\naside header {\n  font-size: 19px;\n  margin-bottom: 19px;\n}\naside nav {\n  background: #f1f4f1;\n}\naside footer {\n  border-top: 1px solid var(--line);\n  padding-top: 16px;\n  margin-top: 15px;\n  font-size: 14px;\n}\nfooter .primary {\n  padding: 10px 25px;\n}\nh4 {\n  font-size: 13px;\n  color: #697670;\n  margin: 22px 0 12px;\n  font-weight: 500;\n}\n.row {\n  min-height: 53px;\n  border-bottom: 1px solid var(--line);\n  font-size: 14px;\n}\n.row:last-child {\n  border: 0;\n}\n.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 9px;\n  margin-bottom: 14px;\n}\n.grid button {\n  border: 1px solid #dfe4df;\n  font-size: 13px;\n  padding: 13px 0 9px;\n}\n.grid .on {\n  border-color: var(--green);\n  background: #f1faf5;\n  color: var(--green);\n  font-weight: 600;\n  box-shadow: inset 0 0 0 0.5px;\n}\ni {\n  display: block;\n  width: 45px;\n  margin: 0 auto 10px;\n}\ni:before,\ni:after {\n  display: block;\n  content: '';\n  width: 31px;\n  height: 11px;\n  background: var(--a);\n  border-radius: 6px 6px 6px 1px;\n}\ni:after {\n  margin: 3px 0 0 auto;\n  background: var(--b);\n  border-radius: 6px 6px 1px 6px;\n}\ninput[type='checkbox'] {\n  appearance: none;\n  width: 38px;\n  height: 23px;\n  border-radius: 20px;\n  background: #ced5d0;\n  padding: 3px;\n  cursor: pointer;\n}\ninput:checked {\n  background: var(--green);\n}\ninput[type='checkbox']:before {\n  content: '';\n  display: block;\n  width: 17px;\n  height: 17px;\n  border-radius: 50%;\n  background: white;\n}\ninput:checked:before {\n  margin-left: auto;\n}\ninput[type='text'],\nselect {\n  border: 1px solid var(--line);\n  padding: 7px;\n  border-radius: 7px;\n  max-width: 60%;\n}\ninput[type='color'] {\n  border: none;\n  background: none;\n}\ninput[type='range'] {\n  max-width: 38%;\n}\n.help {\n  border: 1px solid #a9b5af;\n  font: 12px Georgia;\n  width: 17px;\n  height: 17px;\n  padding: 0;\n  color: #758079;\n  margin-left: 5px;\n}\n.tip {\n  font-size: 13px;\n  line-height: 1.7;\n  color: #48635a;\n  padding: 10px;\n  background: #f3f6f4;\n}\narticle.chat {\n  position: relative;\n  isolation: isolate;\n  background: var(--bg);\n  border-radius: var(--r);\n  padding: 18px 14px;\n  font:\n    var(--size)/1.45 'Segoe UI',\n    'Microsoft JhengHei',\n    sans-serif;\n  color: #171e1b;\n  overflow: hidden;\n}\narticle.chat > svg {\n  position: absolute;\n  inset: 0;\n  z-index: -1;\n  width: 100%;\n  height: 100%;\n}\n.day {\n  width: fit-content;\n  background: #fffc;\n  border-radius: 8px;\n  padding: 5px 12px;\n  margin: 0 auto 14px;\n  color: #526260;\n  font-size: 12px;\n  box-shadow: 0 1px 2px #0001;\n}\n.line {\n  justify-content: flex-start;\n  align-items: flex-start;\n  margin-top: 11px;\n}\n.right {\n  flex-direction: row-reverse;\n}\n.same {\n  margin-top: 4px;\n}\nimg {\n  flex-shrink: 0;\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  object-fit: cover;\n}\n.same img {\n  visibility: hidden;\n}\n.msg {\n  background: var(--in);\n  border-radius: var(--curve);\n  padding: 7px 10px;\n  max-width: 81%;\n  overflow-wrap: anywhere;\n  position: relative;\n  box-shadow: 0 1px 1px #0002;\n}\n.right .msg {\n  background: var(--out);\n  color: var(--ink);\n}\n.wa .line:not(.same) .msg:before {\n  content: '';\n  position: absolute;\n  top: 0;\n  left: -6px;\n  border-top: 12px solid var(--in);\n  border-left: 14px solid transparent;\n}\n.wa .right:not(.same) .msg:before {\n  right: -6px;\n  left: auto;\n  border-left: 0;\n  border-top-color: var(--out);\n  border-right: 14px solid transparent;\n}\ntime {\n  float: right;\n  margin: 6px 0 -3px 13px;\n  font: 11px/16px 'Segoe UI';\n  opacity: 0.73;\n}\ntime b {\n  color: #009de7;\n  letter-spacing: -4px;\n  margin-right: 4px;\n  font-size: 14px;\n}\n.name {\n  font-weight: 600;\n  font-size: 13px;\n  color: #08765e;\n  margin-bottom: 2px;\n}\n.voice {\n  max-width: 100%;\n  width: 207px;\n  color: #637575;\n}\n.voice button {\n  padding: 2px 6px;\n  font-size: 19px;\n}\n.wave {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n  flex: 1;\n}\n.wave span {\n  flex: 1;\n  background: currentColor;\n  border-radius: 2px;\n  opacity: 0.55;\n}\n.wave span:first-child {\n  background: #17afe7;\n  opacity: 1;\n}\n.trans {\n  font-size: 14px;\n  margin-top: 5px;\n}\n[hidden] {\n  display: none !important;\n}\n:host {\n  font-family: 'Segoe UI', 'Microsoft JhengHei', sans-serif;\n}\narticle.chat {\n  padding: 0;\n  background: transparent;\n  border-radius: 0;\n  overflow: visible;\n  margin: 9px 0;\n  text-align: left;\n}\n.day {\n  text-align: center;\n}\ndialog {\n  width: min(440px, 94vw);\n  max-height: 90dvh;\n  padding: 0;\n  border: 0;\n  border-radius: 22px;\n  background: white;\n  color: #24372f;\n  overscroll-behavior: contain;\n}\ndialog::backdrop {\n  background: #18271f66;\n}\naside {\n  padding: 20px;\n  box-shadow: none;\n}\n.line {\n  gap: 9px;\n}\n.msg {\n  max-width: min(80%, 38em);\n  white-space: pre-wrap;\n}\n.avatar {\n  width: 34px;\n  height: 34px;\n  border-radius: 100%;\n  background: #d1e8e0;\n  color: #175943;\n  display: grid;\n  place-items: center;\n  flex: none;\n}\n.same .avatar {\n  visibility: hidden;\n}\n.same {\n  margin-top: 0;\n}\n.media {\n  width: 100%;\n  height: auto;\n  border-radius: 8px;\n  display: block;\n  max-width: 280px;\n}\nblockquote {\n  margin: 0 0 4px;\n  border-left: 3px solid #289c85;\n  padding: 4px 8px;\n  background: #0001;\n  white-space: pre-wrap;\n}\na {\n  color: inherit;\n}\n.voice {\n  color: inherit;\n  max-width: 100%;\n}\n.voice button {\n  color: inherit;\n}\n.row input:not([type='checkbox']) {\n  min-width: 0;\n}\n.row input[type='file'] {\n  max-width: 60%;\n}\ntextarea {\n  width: 100%;\n  height: 100px;\n}\n@media (max-width: 500px) {\n  aside {\n    padding: 15px;\n  }\n  nav button {\n    padding: 8px;\n  }\n  .msg {\n    max-width: calc(100% - 44px);\n  }\n}\n:host(.inline-bubbles-host) {\n  display: flex;\n  flex-direction: column;\n  gap: 0;\n  white-space: normal;\n  margin: 6px 0;\n}\narticle.chat {\n  margin: 0;\n  padding: 0;\n  display: block;\n}\narticle.chat + article.chat {\n  margin-top: var(--gap);\n}\narticle.chat .line,\n.day {\n  margin: 0;\n}\n.day {\n  margin-inline: auto;\n}\n.chat .same .avatar {\n  height: 0;\n}\n.column {\n  max-width: 80%;\n  display: flex;\n  align-items: flex-start;\n  flex-direction: column;\n  gap: 3px;\n}\n.right .column {\n  align-items: flex-end;\n}\n.wc .msg {\n  max-width: 100%;\n  border-radius: 6px;\n  box-shadow: none;\n  padding: 8px 11px;\n}\n.wc .caption {\n  font:\n    12px/1.3 'Segoe UI',\n    sans-serif;\n  color: #838383;\n}\n.wc .avatar,\n.wc img:not(.media) {\n  border-radius: 3px;\n  width: 38px;\n  height: 38px;\n}\n.wc .line {\n  gap: 12px;\n}\n.wc .msg:before {\n  content: '';\n  position: absolute;\n  top: 12px;\n  left: -5px;\n  width: 10px;\n  height: 10px;\n  background: inherit;\n  transform: rotate(45deg);\n}\n.wc .right .msg:before {\n  left: auto;\n  right: -5px;\n}\n.wc time,\n.ig time,\n.ig .name {\n  display: none;\n}\n.ig .line {\n  align-items: flex-end;\n  gap: 6px;\n}\n.ig .msg {\n  background: var(--in);\n  color: white;\n  padding: 9px 14px;\n  box-shadow: none;\n  border-radius: 21px;\n}\n.ig .right .msg {\n  background: var(--out);\n}\n.ig .avatar,\n.ig img:not(.media) {\n  width: 26px;\n  height: 26px;\n}\n.book {\n  width: 100%;\n  max-width: 100%;\n  background: #f4f7f5;\n  padding: 12px;\n}\n.people {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 8px;\n  margin: 18px 0;\n}\n.people button {\n  display: flex;\n  align-items: center;\n  flex-direction: column;\n  gap: 7px;\n  font-size: 13px;\n  overflow-wrap: anywhere;\n}\n.people img,\n.people .avatar {\n  width: 46px;\n  height: 46px;\n  font-size: 19px;\n}\n.row label {\n  cursor: pointer;\n}\n.row {\n  overflow-wrap: anywhere;\n}\n.custom .name {\n  color: inherit !important;\n}\n.fantasy .msg,\n.gufeng .msg {\n  padding: 12px 21px;\n  border-radius: 3px;\n  line-height: 1.55;\n}\n.fantasy .msg {\n  color: #492907;\n  background-image:\n    radial-gradient(ellipse at 50% 40%, #fffcda77, transparent 73%),\n    repeating-linear-gradient(112deg, #7e49120a 0 1px, transparent 1px 4px);\n  border: 1px solid #95642f;\n  outline: 1px solid #96612199;\n  outline-offset: -5px;\n  box-shadow:\n    inset 0 0 17px #994b1d6b,\n    0 2px 3px #4d2f1626;\n  font:\n    italic 1.2em/1.45 'Monotype Corsiva',\n    'Apple Chancery',\n    'Segoe Script',\n    Georgia,\n    serif;\n}\n.fantasy .msg:before,\n.fantasy .msg:after {\n  content: '✥';\n  position: absolute;\n  font: 15px Georgia;\n  color: #805023;\n  top: -4px;\n  left: -3px;\n}\n.fantasy .msg:after {\n  inset: auto -3px -4px auto;\n}\n.fantasy .name {\n  color: #804419 !important;\n  font: small-caps 15px Georgia;\n  letter-spacing: 0.07em;\n}\n.fantasy .avatar,\n.fantasy img {\n  outline: 2px solid #a6783e;\n  outline-offset: 1px;\n}\n.gufeng .msg {\n  color: #233a36;\n  font:\n    1.09em/1.7 DFKai-SB,\n    KaiTi,\n    STKaiti,\n    'Songti TC',\n    serif;\n  border: 1px solid #849487;\n  border-inline: 4px double #658076;\n  background-image: linear-gradient(165deg, #ffffff54, transparent 48%, #466d5b14);\n  box-shadow: 0 2px 4px #36443713;\n}\n.gufeng .name {\n  color: #93382d !important;\n  font: inherit;\n  letter-spacing: 0.15em;\n}\n.gufeng .avatar,\n.gufeng img {\n  outline: 1px solid #758977;\n  outline-offset: 2px;\n}\n.gufeng time b,\n.fantasy time b {\n  color: inherit;\n}\nheader small,\nheader [data-update] {\n  font-size: 12px;\n  color: #08765e;\n  padding: 3px;\n}\n.kind-location a {\n  display: flex;\n  flex-direction: column;\n  gap: 7px;\n  text-decoration: none;\n  font-weight: bold;\n}\n.kind-location br {\n  display: none;\n}\n.map-tile {\n  display: grid;\n  place-items: center;\n  width: min(200px, 42vw);\n  height: 86px;\n  border-radius: 6px;\n  font-size: 23px;\n  background:\n    linear-gradient(26deg, transparent 36%, #fff 37% 42%, transparent 43%),\n    linear-gradient(113deg, transparent 51%, #fff 52% 57%, transparent 58%),\n    linear-gradient(145deg, #c1dcbc 25%, #ece8d6 25% 74%, #a6d7ed 74%);\n}\n.wc .kind-location a {\n  flex-direction: column-reverse;\n}\n.wc .kind-location,\n.wc .kind-contact,\n.wc .kind-file {\n  background: white;\n}\n.wc .kind-transfer {\n  background: #ef983d;\n  color: white;\n}\n.wa .kind-contact b,\n.wa .kind-location a {\n  color: #07604d;\n}\n.wc .kind-contact b,\n.wc .kind-file {\n  border-bottom: 1px solid #ddd;\n  padding-bottom: 4px;\n}\n.ig .map-tile,\n.im .map-tile {\n  border-radius: 15px;\n}\n.fantasy .map-tile,\n.gufeng .map-tile {\n  filter: sepia(0.6);\n}\n.ig .wave span,\n.im .wave span {\n  border-radius: 20px;\n}\n.wa .kind-missed_call {\n  color: #b12c36;\n}\n.wc .wave {\n  transform: scaleX(-1);\n}\n\n/* Shared card structure keeps long filenames and contact names readable. */\n.kind-contact,\n.kind-file,\n.kind-transfer,\n.kind-call,\n.kind-video_call,\n.kind-missed_call {\n  min-width: min(200px, 55vw);\n}\n.card-icon {\n  display: inline-grid;\n  place-items: center;\n  vertical-align: middle;\n  width: 38px;\n  height: 38px;\n  border-radius: 50%;\n  background: #0001;\n  font: 20px sans-serif;\n  margin-inline-end: 9px;\n}\n.card-detail {\n  display: inline-flex;\n  vertical-align: middle;\n  flex-direction: column;\n  max-width: calc(100% - 52px);\n  overflow-wrap: anywhere;\n  line-height: 1.35;\n}\n.card-detail small {\n  opacity: 0.7;\n  font-size: 0.8em;\n}\n.kind-deleted em {\n  opacity: 0.7;\n}\n.kind-reply blockquote {\n  border-radius: 5px;\n  font-size: 0.9em;\n}\n.kind-image button,\n.kind-sticker button {\n  border: 1px solid currentColor;\n  opacity: 0.85;\n}\n.wa .kind-contact,\n.wa .kind-file {\n  background: #f3f5ef;\n  border-radius: 8px;\n}\n.wa .card-icon {\n  background: #d5ede4;\n  color: #087d62;\n}\n.wa .kind-transfer {\n  background: #dff5e9;\n  border: 1px solid #a9d6c4;\n}\n.wa .kind-reply blockquote {\n  background: #0000000d;\n  border-color: #00a884;\n}\n.wa .kind-voice .wave {\n  color: #738d88;\n}\n.im .kind-contact,\n.im .kind-file,\n.im .kind-transfer {\n  border-radius: 18px;\n  padding: 12px 15px;\n}\n.im .card-icon {\n  background: #ffffff55;\n  color: inherit;\n}\n.im .kind-reply blockquote {\n  border: 0;\n  background: #0002;\n  border-radius: 12px;\n}\n.im .kind-deleted {\n  font-style: italic;\n  opacity: 0.72;\n}\n.im .kind-call,\n.im .kind-video_call,\n.im .kind-missed_call {\n  border-radius: 18px;\n}\n.wc .card-icon {\n  border-radius: 4px;\n  background: #e3e9e4;\n  color: #5b7f6f;\n}\n.wc .kind-transfer .card-icon {\n  background: #ffffff44;\n  color: white;\n}\n.wc .kind-call,\n.wc .kind-video_call,\n.wc .kind-missed_call {\n  border-radius: 5px;\n}\n.wc .kind-reply blockquote {\n  border: 0;\n  background: #0000000d;\n  border-radius: 3px;\n}\n.wc .kind-sticker {\n  background: transparent !important;\n  box-shadow: none;\n}\n.wc .kind-deleted {\n  background: #dedede !important;\n  color: #777;\n  font-size: 0.85em;\n}\n.ig .kind-contact,\n.ig .kind-file,\n.ig .kind-transfer {\n  border-radius: 20px;\n  border: 1px solid #ffffff33;\n}\n.ig .card-icon {\n  background: #ffffff33;\n  color: inherit;\n}\n.ig .kind-reply blockquote {\n  border: 0;\n  background: #ffffff26;\n  border-radius: 14px;\n}\n.ig .kind-call,\n.ig .kind-video_call,\n.ig .kind-missed_call {\n  border-radius: 20px;\n  font-weight: 600;\n}\n.ig .kind-deleted {\n  opacity: 0.7;\n  font-style: italic;\n}\n.novel .card-icon {\n  background: transparent;\n  border: 1px solid #b5a995;\n  color: #786b5b;\n}\n.novel .kind-contact,\n.novel .kind-file,\n.novel .kind-transfer,\n.novel .kind-location {\n  border: 1px solid #d4cbbb;\n  box-shadow: none;\n}\n.novel .kind-reply blockquote {\n  border-color: #aa9d86;\n  background: transparent;\n}\n.novel .kind-deleted {\n  color: #897e72;\n}\n.fantasy .card-icon {\n  border: 1px solid #a27235;\n  background: #e0be83;\n  color: #70461e;\n}\n.fantasy .kind-reply blockquote {\n  background: #a9753020;\n  border-color: #a27235;\n}\n.fantasy .kind-transfer,\n.fantasy .kind-contact,\n.fantasy .kind-file {\n  border-style: double;\n  border-width: 3px;\n}\n.fantasy .kind-deleted {\n  opacity: 0.72;\n}\n.gufeng .card-icon {\n  border: 1px solid #879c89;\n  background: #dce7da;\n  color: #506e5c;\n  border-radius: 3px;\n}\n.gufeng .kind-reply blockquote {\n  background: #7e988518;\n  border-color: #718b79;\n}\n.gufeng .kind-transfer,\n.gufeng .kind-contact,\n.gufeng .kind-file {\n  border-inline: 4px double #658076;\n}\n.gufeng .kind-deleted {\n  color: #8f8175;\n}\n.custom .card-icon {\n  color: inherit;\n  border: 1px solid currentColor;\n  background: transparent;\n}\n.custom .kind-reply blockquote {\n  color: inherit;\n  border-color: currentColor;\n}\n.custom .kind-contact,\n.custom .kind-file,\n.custom .kind-transfer {\n  border-color: currentColor;\n}\n.import-button {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  padding: 9px 14px;\n  border-radius: 9px;\n  color: white;\n  background: #08765e;\n  font-weight: 600;\n  cursor: pointer;\n}\n.import-button:hover {\n  background: #065744;\n}\n.import-button:focus-within {\n  outline: 2px solid #50a28d;\n  outline-offset: 2px;\n}\n\n.mini-preview {\n  padding: 12px;\n  background: #f4f5f1;\n  border-radius: 12px;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 6px;\n  margin: 12px 0;\n}\n.mini-left,\n.mini-right {\n  padding: 7px 12px;\n  max-width: 80%;\n  font-size: 13px;\n}\n.mini-right {\n  align-self: flex-end;\n}\n.mini-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  width: 100%;\n}\n.mini-row-right {\n  flex-direction: row-reverse;\n}\n.mini-avatar {\n  width: 26px;\n  height: 26px;\n  display: grid;\n  place-items: center;\n  flex: none;\n  background: #d3e7dc;\n  color: #326a53;\n  font-size: 12px;\n}\n.plan-row {\n  position: relative;\n  display: flex;\n  align-items: center;\n  border-bottom: 1px solid var(--line);\n  overflow: hidden;\n}\n.plan-row.plan-current {\n  background: #e4f4ea;\n  border: 1px solid #438a6b;\n  border-radius: 10px;\n  margin: 5px 0;\n}\n.plan-current [data-use-plan] {\n  color: #165c45;\n}\n.plan-create {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex: none;\n}\n.plan-create [data-new-plan] {\n  border: 1px solid #a9bdb0;\n  border-radius: 8px;\n  font-size: 19px;\n  padding: 3px 10px;\n}\n.dialogue-section {\n  margin: 18px -3px 8px;\n  padding: 4px 12px 12px;\n  border-radius: 12px;\n  background: rgba(218, 235, 226, 0.55);\n  border: 1px solid #bdd5c7;\n}\n.dialogue-section > .row:first-child {\n  font-weight: 600;\n  color: #245d48;\n}\n.dialogue-hint {\n  color: #526b5d;\n  font-size: 12px;\n  line-height: 1.5;\n  padding: 8px 0;\n}\n.dialogue-section h4 {\n  margin-top: 12px;\n}\n.plan-row > [data-use-plan] {\n  display: flex;\n  flex: 1;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 2px;\n  min-width: 0;\n  text-align: left;\n}\n.plan-row small {\n  font-size: 12px;\n  opacity: 0.7;\n}\n.plan-actions {\n  display: flex;\n  align-items: center;\n  overflow: hidden;\n  max-width: 0;\n  transition: max-width 0.2s ease;\n}\n.plan-row.revealed .plan-actions {\n  max-width: 180px;\n}\n.plan-actions button,\n.plan-row [data-plan-menu] {\n  padding: 9px;\n  flex: none;\n}\n.crop-dialog {\n  width: min(360px, 90vw);\n  padding: 20px;\n  border: 0;\n  border-radius: 16px;\n  background: white;\n  color: #24372f;\n}\n.crop-dialog canvas {\n  width: 100%;\n  height: auto;\n  display: block;\n  touch-action: none;\n  cursor: grab;\n}\n.crop-dialog input {\n  width: 70%;\n}\n.fantasy .column,\n.gufeng .column {\n  overflow: visible;\n}\n.fantasy .caption,\n.gufeng .caption {\n  font:\n    12px/1.35 Georgia,\n    serif;\n  color: #805b40;\n  padding: 0 3px;\n}\n.fantasy .emoji {\n  font-style: normal;\n  font-family: 'Segoe UI Emoji', 'Apple Color Emoji', sans-serif;\n}\n.fantasy .line,\n.gufeng .line {\n  padding: 3px;\n}\n.fantasy .avatar,\n.gufeng .avatar {\n  overflow: visible;\n  flex-shrink: 0;\n}\n.fantasy .avatar img,\n.gufeng .avatar img {\n  border-radius: inherit;\n}\n.custom .avatar img {\n  border-radius: inherit;\n}\n.wa .kind-transfer {\n  min-width: 200px;\n}\n.wa .kind-transfer .name {\n  display: block;\n  margin-bottom: 6px;\n  width: 100%;\n}\n.wa .kind-transfer time {\n  clear: both;\n  float: right;\n}\n.gufeng .msg {\n  background-color: #f7f2e3;\n  background-image: linear-gradient(110deg, #eee8d6, #fffcf2 57%, #ece9d8);\n  border: 1px solid #9b9876;\n  outline: 1px solid #bcb79e;\n  outline-offset: -5px;\n  border-radius: 3px;\n  padding: 15px 26px 14px 20px;\n}\n.gufeng .right .msg {\n  background-image: linear-gradient(95deg, #eaf0df, #dbe7d7);\n  border-color: #638674;\n}\n.gufeng .msg:before {\n  content: '';\n  position: absolute;\n  right: 5px;\n  bottom: 5px;\n  width: 60px;\n  height: 52px;\n  pointer-events: none;\n  opacity: 0.23;\n  background: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 90'%3E%3Cg fill='%2348684e'%3E%3Cpath d='M96 90Q81 50 40 12Q84 48 99 90M76 52Q54 33 23 40Q55 39 76 52M86 68Q93 33 83 8Q95 25 86 68M70 45Q44 42 28 69Q47 45 70 45M58 32Q32 7 4 16Q30 18 58 32M86 47Q75 21 58 10Q80 20 86 47M83 65Q57 53 38 83Q55 67 83 65'/%3E%3C/g%3E%3C/svg%3E\")\n    right bottom/contain no-repeat;\n}\n\n.column .msg {\n  max-width: 100%;\n  width: max-content;\n}\n.preview-container {\n  background: #f5f6f2;\n  border-radius: 10px;\n  padding: 8px 10px;\n  margin: 8px 0 16px;\n}\n.preview-container [data-preview] {\n  display: block;\n}\n.import-actions {\n  flex-wrap: wrap;\n  justify-content: flex-start;\n  gap: 8px;\n  padding: 8px 0;\n}\n.tip {\n  margin: 6px 0 10px;\n  padding: 10px 12px;\n  border-radius: 8px;\n  background: #edf5f0;\n  color: #36594a;\n  font-size: 13px;\n  line-height: 1.55;\n}\nnav {\n  flex-wrap: wrap;\n}\nnav button {\n  white-space: nowrap;\n}\n.poses {\n  background: #f5f8f5;\n  padding: 10px 12px;\n  border-radius: 12px;\n}\n.poses textarea {\n  height: 74px;\n  resize: vertical;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  padding: 8px;\n  font: inherit;\n  color: inherit;\n  background: #fff;\n}\n.poses img {\n  width: 46px;\n  height: 56px;\n  object-fit: contain;\n  border-radius: 5px;\n}\n.poses .row {\n  padding-block: 6px;\n}\n.poses small {\n  color: #805021;\n}\n.poses [data-urls] {\n  color: var(--green);\n  font-weight: 600;\n}\n.chat img.portrait-photo {\n  display: block;\n  max-width: 100%;\n  width: clamp(120px, 40vw, 240px);\n  height: auto;\n  max-height: 350px;\n  object-fit: contain;\n  border-radius: 6px;\n}\n:host(.inline-portrait-host) {\n  display: block;\n  margin: 8px 0;\n}\n.dialogue-portrait {\n  display: block;\n  width: auto;\n  height: auto;\n  max-width: min(100%, 320px);\n  max-height: 400px;\n  object-fit: contain;\n  border-radius: 0;\n}\n.gal-dialogue {\n  display: flex;\n  flex-direction: row;\n  align-items: flex-end;\n  gap: 11px;\n  width: min(100%, 580px);\n  margin: 14px auto;\n}\n.gal-portrait-frame {\n  width: 64px;\n  height: 64px;\n  flex: none;\n  overflow: hidden;\n  border-radius: 50%;\n  border: 2px solid #b9a68b;\n  background: #e6e9e1;\n}\n.gal-portrait {\n  display: block;\n  width: 100%;\n  height: 100%;\n  max-width: none;\n  max-height: none;\n  object-fit: cover;\n  object-position: 50% 15%;\n  border-radius: 0;\n}\n.gal-box {\n  position: relative;\n  width: auto;\n  max-width: calc(100% - 75px);\n  min-width: 100px;\n  padding: 20px 16px 12px;\n  color: #593047;\n  border: 1px solid #d89eb6;\n  border-radius: 8px;\n  background: linear-gradient(125deg, #fff1f7f2, #f5d4e3ee);\n  box-shadow:\n    0 4px 14px #15282130,\n    inset 0 0 0 3px #ffffff0d;\n}\n.gal-name {\n  position: absolute;\n  z-index: 2;\n  left: 12px;\n  top: -14px;\n  padding: 4px 14px;\n  color: #fff9fc;\n  background: #b96085;\n  border: 1px solid #dcacc0;\n  border-radius: 5px;\n  font-size: 13px;\n  font-weight: 600;\n}\n.gal-text {\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n  font:\n    16px/1.65 Georgia,\n    'Microsoft JhengHei',\n    serif;\n}\n.gal-modern .gal-box {\n  color: #f6f6f6;\n  background: rgba(20, 20, 22, 0.72);\n  border: 1px solid rgba(255, 255, 255, 0.56);\n  box-shadow: 0 3px 12px #00000024;\n  border-radius: 16px;\n}\n.gal-modern .gal-name {\n  color: #171717;\n  background: #ffffff;\n  border-color: rgba(255, 255, 255, 0.7);\n  border-radius: 12px;\n}\n.quiet-button {\n  color: #627169;\n  background: rgba(106, 119, 111, 0.08);\n  border: 1px solid rgba(106, 119, 111, 0.24);\n  border-radius: 7px;\n  padding: 6px 8px;\n  font-size: 12px;\n}\n.import-actions .import-button {\n  font-size: 12px;\n  padding: 7px 9px;\n  white-space: nowrap;\n}\n.import-actions {\n  flex-wrap: nowrap;\n  gap: 4px;\n}\n.import-actions .quiet-button {\n  white-space: nowrap;\n}\n.editor-tabs {\n  margin-bottom: 12px;\n}\n.gal-modern .gal-portrait-frame {\n  border-color: #dedede;\n}\n.gal-fantasy .gal-box {\n  color: #492907;\n  border: 3px double #95642f;\n  border-radius: 3px;\n  background: radial-gradient(ellipse, #fff1cd, #e6c58e);\n  box-shadow:\n    inset 0 0 15px #994b1d50,\n    0 3px 7px #4d2f1626;\n}\n.gal-fantasy .gal-name {\n  background: #704a26;\n  border-color: #d7ad68;\n  border-radius: 2px;\n  font-family: Georgia, serif;\n}\n.gal-fantasy .gal-portrait-frame {\n  border-color: #a6783e;\n}\n.gal-gufeng .gal-box {\n  color: #233a36;\n  border: 1px solid #9b9876;\n  outline: 1px solid #bcb79e;\n  outline-offset: -5px;\n  border-radius: 3px;\n  background: linear-gradient(110deg, #eee8d6, #fffcf2 57%, #ece9d8);\n  box-shadow: 0 2px 5px #62552d22;\n}\n.gal-gufeng .gal-name {\n  color: #fffaf0;\n  background: #8c4939;\n  border-color: #b59579;\n  border-radius: 2px;\n  font-family: KaiTi, serif;\n}\n.gal-gufeng .gal-text {\n  font-family: KaiTi, DFKai-SB, serif;\n}\n.gal-gufeng .gal-portrait-frame {\n  border-color: #9b9876;\n}\n.gal-comic .gal-box {\n  color: #202020;\n  background: #fff;\n  border: 3px solid #202020;\n  border-radius: 12px;\n  box-shadow: 4px 4px 0 #202020;\n}\n.gal-comic .gal-name {\n  color: #202020;\n  background: #ffe88c;\n  border: 2px solid #202020;\n  border-radius: 4px;\n}\n.gal-comic .gal-text {\n  font-family: 'Segoe UI', 'Microsoft JhengHei', sans-serif;\n  font-weight: 600;\n}\n.gal-comic .gal-portrait-frame {\n  border: 3px solid #202020;\n}\ndialog:not(.crop-dialog) {\n  background: transparent;\n}\ndialog:not(.crop-dialog)::backdrop {\n  background: #15271f26;\n}\ndialog:not(.crop-dialog) aside {\n  background: rgba(255, 255, 255, 0.7);\n  border-color: #ffffff8c;\n  backdrop-filter: blur(5px);\n}\n.footer-actions {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 6px;\n}\n[data-reset] {\n  border: 1px solid #8f9b95;\n  background: #77777714;\n  color: #45514a;\n}\nbutton.delete-contact {\n  border: 1px solid #cf8984;\n  background: #d7524b1c;\n  color: #a13e38;\n  font-size: 12px;\n}\n.pose-crop-frame {\n  touch-action: none;\n  cursor: grab;\n}\n.pose-crop-frame:active {\n  cursor: grabbing;\n}\n.contact-avatar {\n  display: flex;\n  align-items: center;\n  flex-direction: column;\n  gap: 6px;\n  margin: 16px 0;\n}\n.contact-avatar [data-avatar-menu] {\n  width: 78px;\n  height: 78px;\n  display: grid;\n  place-items: center;\n  border-radius: 50%;\n  border: 1px solid #a9c9b7;\n  background: #edf5ef;\n  overflow: hidden;\n  font-size: 28px;\n  color: #397e65;\n  padding: 0;\n}\n.contact-avatar [data-avatar-menu] img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.avatar-options {\n  width: 100%;\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: center;\n  gap: 8px;\n  margin: 10px 0;\n}\n.avatar-options input[type='text'] {\n  max-width: 100%;\n  flex: 1;\n}\n.pose-thumbnail {\n  padding: 0 !important;\n  overflow: hidden;\n}\n.pose-crop-frame {\n  width: 180px;\n  height: 180px;\n  margin: 12px auto;\n  overflow: hidden;\n  border-radius: 50%;\n  border: 2px solid #a6b9ad;\n}\n.pose-crop-frame img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  object-position: 50% 15%;\n  border-radius: 0;\n}\n.chat .avatar img.pose-avatar {\n  object-position: 50% 15%;\n}\n\n/* Secondary tabs sit below the main navigation. */\nnav.editor-tabs {\n  display: inline-flex;\n  justify-content: flex-start;\n  width: fit-content;\n  max-width: 100%;\n  padding: 2px;\n  gap: 2px;\n  background: #edf0ed;\n  border: 1px solid #dfe5df;\n  border-radius: 8px;\n  font-size: 12px;\n  margin: 12px 0 8px;\n}\nnav.editor-tabs button {\n  flex: 0 1 auto;\n  padding: 5px 10px;\n  border-radius: 6px;\n  font-weight: 400;\n}\nnav.editor-tabs button.on {\n  background: #fff;\n  color: var(--green);\n  box-shadow: 0 1px 3px #24372f1a;\n  font-weight: 600;\n}\n.appearance-tabs + .dialogue-section {\n  margin-top: 0;\n}\r\n\n/* Illustrated dialogue frames. Only the surface stretches, ornaments stay crisp. */\n.gal-illustrated .gal-box {\n  flex: 1;\n  min-width: 0;\n  padding: 22px 49px 14px 17px;\n  background: transparent;\n  border: 0;\n  outline: 0;\n  box-shadow: none;\n  filter: drop-shadow(0 3px 4px #201a2529);\n}\n.gal-surface {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  border: 1px solid;\n}\n.gal-ornament {\n  position: absolute;\n  right: 8px;\n  bottom: 6px;\n  width: 45px;\n  height: 38px;\n  fill: currentColor;\n  opacity: 0.7;\n  pointer-events: none;\n}\n.gal-illustrated .gal-text {\n  position: relative;\n  z-index: 1;\n  line-height: 1.65;\n}\n.gal-illustrated .gal-name {\n  top: -12px;\n  left: 15px;\n}\n.gal-illustrated.gal-galgame .gal-surface {\n  color: #c88da9;\n  background: linear-gradient(118deg, #fff3faf5, #f3cde5ed 75%, #eac0dcf2);\n  clip-path: polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px);\n}\n.gal-illustrated.gal-galgame .gal-text {\n  font-family: 'Segoe UI', 'Microsoft JhengHei', 'Yu Gothic', sans-serif;\n  letter-spacing: 0.025em;\n}\n.gal-illustrated.gal-galgame .gal-name {\n  background: #a85280;\n  border-color: #e3aecb;\n  border-radius: 3px 10px 3px 10px;\n}\n.gal-illustrated.gal-galgame .gal-ornament { color: #a85280; }\n.gal-illustrated.gal-modern .gal-surface {\n  color: #a3a5ab;\n  background: linear-gradient(105deg, #222329ed, #101116e6);\n  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 13px), calc(100% - 13px) 100%, 0 100%);\n}\n.gal-illustrated.gal-modern .gal-text {\n  font-family: 'Segoe UI', 'Microsoft JhengHei', sans-serif;\n  font-weight: 400;\n}\n.gal-illustrated.gal-modern .gal-name { border-radius: 2px; }\n.gal-illustrated.gal-modern .gal-ornament { color: #c8d1dc; }\n.gal-illustrated.gal-fantasy .gal-surface {\n  color: #98642c;\n  background: linear-gradient(110deg, #ddbc85, #fff0c9 23%, #f4dfac 75%, #d4ad73);\n  clip-path: polygon(10px 0, calc(100% - 10px) 0, 100% 50%, calc(100% - 10px) 100%, 10px 100%, 0 50%);\n  border-width: 3px;\n  border-style: double;\n}\n.gal-illustrated.gal-fantasy .gal-text {\n  font-family: Georgia, 'PMingLiU', serif;\n  font-style: italic;\n}\n.gal-illustrated.gal-fantasy .gal-name {\n  font-family: Georgia, 'PMingLiU', serif;\n  border-radius: 2px;\n}\n.gal-illustrated.gal-fantasy .gal-ornament { color: #86531f; }\n.gal-illustrated.gal-gufeng .gal-surface {\n  color: #8e9477;\n  background: linear-gradient(105deg, #eee9d7, #fffaf0 60%, #e6e7d7);\n  clip-path: polygon(9px 0, calc(100% - 9px) 0, calc(100% - 9px) 5px, 100% 5px, 100% calc(100% - 9px), calc(100% - 5px) calc(100% - 9px), calc(100% - 5px) 100%, 9px 100%, 9px calc(100% - 5px), 0 calc(100% - 5px), 0 9px, 9px 9px);\n}\n.gal-illustrated.gal-gufeng .gal-text {\n  font-family: 'KingHwaOldSong', 'Songti TC', 'PMingLiU', serif;\n  letter-spacing: 0.08em;\n}\n.gal-illustrated.gal-gufeng .gal-name {\n  font-family: 'KingHwaOldSong', KaiTi, serif;\n  border-radius: 1px;\n}\n.gal-illustrated.gal-gufeng .gal-ornament { color: #63755e; }\n.gal-illustrated.gal-comic .gal-surface {\n  color: #242424;\n  background: linear-gradient(135deg, #fff 70%, #fff3b2);\n  clip-path: polygon(8px 0, 100% 0, calc(100% - 5px) 25%, 100% 43%, calc(100% - 5px) 65%, 100% 100%, 24px 100%, 9px calc(100% - 5px), 0 100%, 3px 50%, 0 8px);\n  border-width: 2px;\n}\n.gal-illustrated.gal-comic .gal-text {\n  font-family: 'Arial Black', 'Segoe UI', 'Microsoft JhengHei', sans-serif;\n  font-weight: 700;\n}\n.gal-illustrated.gal-comic .gal-name {\n  border-radius: 0;\n  transform: skew(-8deg);\n}\n.gal-illustrated.gal-comic .gal-ornament { color: #272727; }\n.gal-initial {\n  display: grid;\n  place-items: center;\n  width: 100%;\n  height: 100%;\n  font: 600 23px/1 'Segoe UI', 'Microsoft JhengHei', sans-serif;\n  color: #54655c;\n}\n.gal-illustrated .gal-box { padding-right: 61px; }\n.gal-illustrated:not(.gal-custom).gal-galgame .gal-surface {\n  background: linear-gradient(118deg, #fff3faf5 55%, #f3cde5ed 76%, #e7b5d8f2);\n}\n.gal-illustrated:not(.gal-custom).gal-fantasy .gal-surface {\n  background: repeating-linear-gradient(115deg, #91602a08 0 1px, transparent 1px 6px),\n    linear-gradient(110deg, #ddbc85, #fff0c9 23%, #f4dfac 75%, #d4ad73);\n}\n.gal-illustrated:not(.gal-custom).gal-gufeng .gal-surface {\n  background: radial-gradient(ellipse at 100% 100%, #a3ae8c55, transparent 34%),\n    linear-gradient(105deg, #eee9d7, #fffaf0 60%, #e6e7d7);\n}\n.gal-illustrated:not(.gal-custom).gal-comic .gal-surface {\n  background: linear-gradient(135deg, #fff 70%, #fff3b2);\n}\n.gal-illustrated:not(.gal-custom).gal-comic .gal-surface::after {\n  content: '';\n  position: absolute;\n  right: 0;\n  bottom: 0;\n  width: 80px;\n  height: 50px;\n  background: radial-gradient(#28282835 1px, transparent 1.5px) 0 0 / 6px 6px;\n  mask-image: linear-gradient(to right, transparent, black);\n}\n@media (max-width: 420px) {\n  .gal-illustrated .gal-box { padding-right: 40px; }\n  .gal-ornament { width: 29px; height: 25px; right: 5px; }\n}\n";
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
const VERSION = '0.19.0';
const BASE = 'https://raw.githubusercontent.com/konggirljin/sillytavern-ws-textbeautifier/main/';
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
    dialogueStyle: 'galgame',
    dialogueBase: 'galgame',
    dialogueEnabled: false,
    dialogueCustom: false,
    dialogueSize: 16,
    dialogueGap: 14,
    dialogueCurve: 8,
    dialogueFont: 'serif',
    dialogueTextColor: '#f8f5ed',
    dialogueBubbleColor: '#263934',
    dialogueBorderColor: '#b9a68b',
    dialogueBorderWidth: 1,
    dialogueCSS: '',
    dialogueThemes: [],
    activeDialogueTheme: -1,
    dialogueAvatarShape: 'circle',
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
    };
}
$(() => {
    const doc = window.parent.document, api = window.parent.quickReplyApi;
    const vars = { type: 'script', script_id: getScriptId() };
    const stored = getVariables(vars).bubbles;
    let s = {
        ...defaults,
        ...stored,
        dialogueEnabled: stored?.dialogueEnabled ?? !!stored?.contacts?.some(c => c.usePortraits),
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
    const availableContacts = () => s.contacts
        .filter(c => s.activePlan
        ? c.scope === (s.activePlan === '@global' ? '' : s.activePlan)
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
    function syncPortraitPrompt() {
        const entries = availableContacts()
            .filter(c => s.dialogueEnabled && c.usePortraits === true && person(c.name).contact === c)
            .map(c => JSON.stringify(c.name) + ':' + (c.portraits?.length ? c.portraits.map(x => x.code).join(',') : 'default'));
        if (!SillyTavern.getCurrentChatId?.())
            return;
        const metadata = SillyTavern.chatMetadata;
        metadata.variables ??= {};
        const content = entries.length
            ? '以下角色已開啟特殊對白格式+對應立繪。這些角色面對面說話時，每句台詞獨立一行，使用 [[角色名字|立繪代碼]]: 台詞。根據當下情緒選擇該角色的代碼。未列出的角色的其對白照常書寫。旁白照常書寫。\n手機或網絡訊息繼續用上述 [[text|發言者名字]]: 訊息，不影響，不用普通對白格式\n可用角色與立繪代碼：\n' +
                entries.join('\n')
            : '';
        const textLanguageRules = {
            story: '',
            zh: '手機或網絡訊息只用中文，勿附翻譯。普通正文和對白不受此規則限制。',
            yue: '手機或網絡訊息只用廣東話書面語，勿附翻譯。普通正文和對白不受此規則限制。',
            en: '手機或網絡訊息只用英文，勿附翻譯。普通正文和對白不受此規則限制。',
            ja: '手機或網絡訊息只用日文，勿附翻譯。普通正文和對白不受此規則限制。',
            ko: '手機或網絡訊息只用韓文，勿附翻譯。普通正文和對白不受此規則限制。',
            bilingual: '手機或網絡訊息可用雙語，每則先寫原文再附翻譯。普通正文和對白照常。',
            custom: s.textLanguageCustom.trim()
                ? '手機或網絡訊息只用' + s.textLanguageCustom.trim().slice(0, 40) + '，勿附翻譯。普通正文和對白不受此規則限制。'
                : '',
        };
        const textRule = textLanguageRules[s.textLanguage] || '';
        const changed = metadata.variables.bubble_gal_instruction !== content || metadata.variables.bubble_text_instruction !== textRule;
        metadata.variables.bubble_text_instruction = textRule;
        if (changed) {
            metadata.variables.bubble_gal_instruction = content;
            void SillyTavern.saveMetadata().catch(error => console.warn('文中氣泡：儲存立繪變數失敗', error));
        }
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
        for (const fontId of [fontUrls[s.font], ...(s.dialogueCustom ? [fontUrls[s.dialogueFont]] : s.dialogueStyle === 'gufeng' ? [fontUrls.oldsong] : [])]) {
            if (!fontId || doc.querySelector('link[data-bubble-font="' + fontId + '"]'))
                continue;
            const link = doc.createElement('link');
            link.rel = 'stylesheet';
            link.href = 'https://fontsapi.zeoseven.com/' + fontId + '/main/result.css';
            link.dataset.bubbleFont = fontId;
            doc.head.append(link);
        }
        root.querySelector('style[data-extra]')?.remove();
        if (s.customCSS) {
            const extra = doc.createElement('style');
            extra.dataset.extra = '';
            extra.textContent = customRules(s.customCSS);
            root.append(extra);
        }
        root.querySelector('style[data-gal-extra]')?.remove();
        if (s.dialogueCustom && s.dialogueCSS) {
            const extra = doc.createElement('style');
            extra.dataset.galExtra = '';
            extra.textContent = customRules(s.dialogueCSS)
                .replaceAll('article.custom ', 'article.gal-dialogue ')
                .replace(/\.msg\b/g, '.gal-box')
                .replace(/\.name\b/g, '.gal-name')
                .replace(/\.avatar\b/g, '.gal-portrait-frame');
            root.append(extra);
        }
        root.querySelectorAll('article').forEach(x => x.remove());
        let last = '', theme = s.theme, time = '';
        let pos = 0;
        for (const row of rows) {
            const { theme: t, who, body } = row;
            if (row.pose) {
                const character = person(who);
                const portrait = character.contact?.usePortraits && character.contact.portraits?.find(x => norm(x.code) === norm(row.pose));
                const art = doc.createElement('article');
                const dialogueStyles = ['galgame', 'modern', 'fantasy', 'gufeng', 'comic', 'custom'];
                const dialogueBase = s.dialogueStyle === 'custom' ? s.dialogueBase : s.dialogueStyle;
                art.className =
                    'gal-dialogue gal-' +
                        (dialogueStyles.includes(dialogueBase) ? dialogueBase : 'galgame') +
                        (s.dialogueStyle === 'custom' ? ' gal-custom' : '');
                const frame = doc.createElement('div');
                frame.className = 'gal-portrait-frame';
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
                if (portrait) {
                    const clamp = (value, min, max, fallback) => typeof value === 'number' && Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : fallback;
                    image.style.transform =
                        'translate(' +
                            clamp(portrait.x, -70, 70, 0) +
                            '%, ' +
                            clamp(portrait.y, -70, 70, 0) +
                            '%) scale(' +
                            clamp(portrait.zoom, 1, 4, 1) +
                            ')';
                }
                image.onerror = fallback;
                const box = doc.createElement('div');
                box.className = 'gal-box';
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
                if (s.dialogueCustom && !s.dialogueCSS) {
                    box.style.color = s.dialogueTextColor;
                    box.style.background = art.classList.contains('gal-illustrated') ? 'transparent' : s.dialogueBubbleColor;
                    box.style.border = art.classList.contains('gal-illustrated') ? '0' : s.dialogueBorderWidth + 'px solid ' + s.dialogueBorderColor;
                    box.style.borderRadius = s.dialogueCurve + 'px';
                    frame.style.borderRadius =
                        { circle: '50%', rounded: '20%', square: '3%' }[s.dialogueAvatarShape] || '50%';
                }
                const name = doc.createElement('div');
                name.className = 'gal-name';
                name.textContent = character.label;
                const dialogue = doc.createElement('div');
                dialogue.className = 'gal-text';
                dialogue.textContent = body;
                dialogue.style.fontSize = (s.dialogueSize ?? 16) + 'px';
                if (s.dialogueCustom && !s.dialogueCSS) {
                    dialogue.style.fontFamily = fonts[s.dialogueFont] || fonts.serif;
                }
                box.append(name, dialogue);
                if (portrait || character.pic)
                    frame.append(image);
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
        const parseForDisplay = (line) => {
            const row = parse(line);
            if (row?.pose) {
                const contact = person(row.who).contact;
                if (!s.dialogueEnabled ||
                    !contact?.usePortraits ||
                    !(contact.portraits?.some(x => norm(x.code) === norm(row.pose)) ||
                        (!contact.portraits?.length && norm(row.pose) === 'default')))
                    return undefined;
            }
            return row;
        };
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
        '<aside><header>文中氣泡 <small>v' +
            VERSION +
            '</small><button data-update>檢查更新</button><button aria-label="關閉">×</button></header><nav>' +
            ['外觀', '顯示', '自訂頭像', '自訂氣泡'].map(x => '<button>' + x + '</button>').join('') +
            '</nav><section></section><footer><div class="footer-actions"><button data-reset>重設外觀</button></div><button class="primary">儲存</button></footer></aside>';
    const section = dlg.querySelector('section');
    let tab = 0, index = 0, planOpen = false;
    let customTarget = 'bubble';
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
        const v = (tab === 2 ? contact : draft);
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
                        dialogueEnabled: true,
                        dialogueCustom: customTarget === 'dialogue' ? true : draft.dialogueCustom,
                    }
                    : draft;
            if (host)
                render(host.shadowRoot || shadow(host), [
                    { theme: -1, who: SillyTavern.name2 || 'Char', body: '你好！ Hello ✨' },
                    { theme: -1, who: 'user', body: '收到！' },
                ]);
            const sample = availableContacts().find(c => c.usePortraits);
            if (dialogueHost) {
                const dialogueRoot = dialogueHost.shadowRoot || shadow(dialogueHost);
                render(dialogueRoot, [
                    {
                        theme: -1,
                        who: sample?.name || SillyTavern.name2 || 'Char',
                        pose: sample?.portraits?.[0]?.code || 'default',
                        body: '你好，今天過得怎麼樣？',
                    },
                ]);
            }
        }
        finally {
            s = previous;
        }
    }
    function savePendingCustomThemes() {
        const uniqueName = (requested, used) => {
            const base = requested.trim() || '我的自訂主題';
            let name = base;
            for (let i = 2; used.some(existing => norm(existing) === norm(name)); i++)
                name = base + ' ' + i;
            return name;
        };
        if (draft.theme === 5 && draft.activeTheme < 0) {
            const name = uniqueName(section.querySelector('[data-theme-name]')?.value || '我的自訂氣泡', draft.customThemes.map(t => t.name));
            const data = Object.fromEntries(Object.keys(skin).map(k => [k, draft[k]]));
            draft.customThemes.push({
                name,
                data,
                css: draft.customCSS,
                base: draft.customBase,
                avatarShape: draft.avatarShape,
            });
            draft.activeTheme = draft.customThemes.length - 1;
        }
        if (draft.dialogueCustom && draft.activeDialogueTheme < 0) {
            const name = uniqueName(section.querySelector('[data-dialogue-theme-name]')?.value || '我的自訂對白框', draft.dialogueThemes.map(t => t.name));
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
            draft.dialogueThemes.push({ name, data, css: draft.dialogueCSS, base, avatarShape: draft.dialogueAvatarShape });
            draft.dialogueBase = base;
            draft.dialogueStyle = 'custom';
            draft.activeDialogueTheme = draft.dialogueThemes.length - 1;
        }
    }
    function draw() {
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
                        '<div class="row import-actions"><label class="import-button">匯入 CSS 氣泡<input type="file" hidden accept=".json" data-skin></label><button class="quiet-button" data-guide>下載 CSS 指南</button>' +
                        (draft.customCSS ? '<button class="quiet-button" data-remove-css>移除 CSS</button>' : '') +
                        '</div>' +
                        (draft.theme === 5 ? '<div class="row"><button class="quiet-button" data-download>匯出</button></div>' : '') +
                        ''
                    : '<section class="dialogue-section"><div class="row"><span>角色對白</span><input type="checkbox" aria-label="角色對白" data-key="dialogueEnabled" ' +
                        (draft.dialogueEnabled ? 'checked' : '') +
                        '></div>' +
                        '<div class="dialogue-hint">可到自訂頭像設置立繪。如果無設置，默認用短信的頭像。</div>' +
                        (draft.dialogueEnabled
                            ? '<div class="preview-container"><div data-dialogue-preview></div></div><h4>對白框主題</h4><div class="grid">' +
                                [
                                    ['galgame', 'Galgame', '#f5d4e3', '#b96085'],
                                    ['modern', '現代', '#eeeeee', '#222222'],
                                    ['fantasy', '西方奇幻', '#fff1cd', '#95642f'],
                                    ['gufeng', '古風', '#f5eddd', '#8c4939'],
                                    ['comic', '漫畫', '#ffffff', '#ffe88c'],
                                ]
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
                        row('usePortraits', '開啟此角色對白立繪', 'checkbox', '開啟後，此角色的面對面對白會以遊戲對話框顯示，並按對話情緒切換立繪。手機聊天仍使用上方頭像。請先上傳此角色的立繪，並將預設條目中的 {{getvar::bubble_gal_instruction}} 保留在深度 4。') +
                        (contact.usePortraits ? portraitEditor() : '') +
                        '',
            '<nav class="editor-tabs"><button data-edit-bubble class="' +
                (customTarget === 'bubble' ? 'on' : '') +
                '">短信氣泡</button><button data-edit-dialogue class="' +
                (customTarget === 'dialogue' ? 'on' : '') +
                '">角色對白框</button></nav>' +
                (customTarget === 'bubble'
                    ? '<div class="preview-container"><div data-preview></div></div><label class="row">主題名稱<input type="text" data-theme-name maxlength="80" placeholder="例如 玫瑰奶茶" value="' +
                        esc(draft.customThemes[draft.activeTheme]?.name || '') +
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
                        (draft.customCSS ? '<div class="tip">已匯入的 CSS 可能覆蓋這些設定。可在外觀頁移除 CSS。</div>' : '') +
                        row('incoming', '左側底色', 'color') +
                        row('out', '右側底色', 'color') +
                        row('leftInk', '左側文字', 'color') +
                        row('rightInk', '右側文字', 'color') +
                        row('edge', '邊框顏色', 'color') +
                        row('stroke', '邊框粗細', 'range') +
                        row('curve', '氣泡圓角', 'range') +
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
                        '</select></div><div class="row"><button class="primary" data-save-theme>儲存為新主題</button></div>'
                    : '<div class="preview-container"><div data-dialogue-preview></div></div><label class="row">主題名稱<input type="text" data-dialogue-theme-name maxlength="80" placeholder="例如 月光" value="' +
                        esc(draft.dialogueThemes[draft.activeDialogueTheme]?.name || '') +
                        '"></label>' +
                        '<label class="row">對白框樣式<select data-key="dialogueStyle">' +
                        [
                            ['galgame', 'Galgame'],
                            ['modern', '現代'],
                            ['fantasy', '西方奇幻'],
                            ['gufeng', '古風'],
                            ['comic', '漫畫'],
                            ['custom', '基本'],
                        ]
                            .map(([v, n]) => '<option value="' + v + '" ' + (draft.dialogueStyle === v ? 'selected' : '') + '>' + n + '</option>')
                            .join('') +
                        '</select></label>' +
                        row('dialogueSize', '文字大小', 'range') +
                        row('dialogueGap', '對白間距', 'range') +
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
                        '<div class="row import-actions"><label class="import-button">匯入 CSS 對白框<input hidden type="file" accept=".json" data-dialogue-import></label><button class="quiet-button" data-dialogue-guide>下載 CSS 指南</button>' +
                        (draft.dialogueCSS ? '<button class="quiet-button" data-dialogue-clear>移除 CSS</button>' : '') +
                        '</div>' +
                        '<div class="row"><button class="quiet-button" data-dialogue-export>匯出</button><button class="primary" data-save-dialogue-theme>儲存為新主題</button></div>'),
        ][tab];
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
        section.querySelector('[data-save-dialogue-theme]')?.addEventListener('click', () => {
            const field = section.querySelector('[data-dialogue-theme-name]');
            const name = field.value.trim();
            if (!name) {
                field.focus();
                toastr.warning('請輸入主題名稱');
                return;
            }
            if (draft.dialogueThemes.some(theme => norm(theme.name) === norm(name))) {
                field.focus();
                toastr.warning('此名稱已存在，請使用另一個名稱');
                return;
            }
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
            draft.dialogueThemes.push({ name, data, css: draft.dialogueCSS, base, avatarShape: draft.dialogueAvatarShape });
            draft.dialogueStyle = 'custom';
            draft.dialogueCustom = true;
            draft.dialogueBase = base;
            draft.activeDialogueTheme = draft.dialogueThemes.length - 1;
            savePendingCustomThemes();
            replaceVariables({ ...getVariables(vars), bubbles: { ...draft, activePlan: legacyPlan } }, vars);
            s = draft;
            syncPortraitPrompt();
            active.forEach(({ original }, el) => el.replaceWith(original));
            active.clear();
            schedule();
            tab = 0;
            draw();
            toastr.success('已儲存主題');
        });
        section.querySelector('[data-save-theme]')?.addEventListener('click', () => {
            const input = section.querySelector('[data-theme-name]');
            const name = input.value.trim();
            if (!name) {
                input.focus();
                toastr.warning('請輸入主題名稱');
                return;
            }
            if (draft.customThemes.some(theme => norm(theme.name) === norm(name))) {
                input.focus();
                toastr.warning('此名稱已存在，請使用另一個名稱');
                return;
            }
            const data = Object.fromEntries(Object.keys(skin).map(k => [k, draft[k]]));
            draft.customThemes.push({
                name,
                data,
                css: draft.customCSS,
                base: draft.customBase,
                avatarShape: draft.avatarShape,
            });
            draft.theme = 5;
            draft.activeTheme = draft.customThemes.length - 1;
            savePendingCustomThemes();
            replaceVariables({ ...getVariables(vars), bubbles: { ...draft, activePlan: legacyPlan } }, vars);
            s = draft;
            syncPortraitPrompt();
            active.forEach(({ original }, el) => el.replaceWith(original));
            active.clear();
            schedule();
            tab = 0;
            draw();
            toastr.success('已儲存主題');
        });
        section.querySelectorAll('[data-dialogue-style]').forEach(button => (button.onclick = () => {
            draft.dialogueStyle = button.dataset.dialogueStyle;
            draft.dialogueCustom = draft.dialogueStyle === 'custom';
            draft.dialogueCSS = '';
            draft.activeDialogueTheme = -1;
            draw();
        }));
        function selectDialogueTheme(theme) {
            Object.assign(draft, {
                dialogueStyle: 'custom',
                dialogueCustom: true,
                dialogueCSS: theme.css,
                dialogueBase: theme.base ?? 'galgame',
                dialogueAvatarShape: theme.avatarShape ?? 'circle',
                dialogueBubbleColor: theme.data.incoming,
                dialogueTextColor: theme.data.leftInk,
                dialogueBorderColor: theme.data.edge,
                dialogueBorderWidth: theme.data.stroke,
                dialogueCurve: theme.data.curve,
                dialogueSize: theme.data.size,
                dialogueGap: theme.data.gap,
                dialogueFont: theme.data.font,
            });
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
                    const base = ['galgame', 'modern', 'fantasy', 'gufeng', 'comic'].includes(raw.dialogueBase)
                        ? raw.dialogueBase
                        : 'galgame';
                    const avatarShape = ['circle', 'rounded', 'square'].includes(raw.avatarShape) ? raw.avatarShape : 'circle';
                    const theme = { name, data, css: raw.css || '', base, avatarShape };
                    draft.dialogueThemes.push(theme);
                    selectDialogueTheme(theme);
                    draft.activeDialogueTheme = draft.dialogueThemes.length - 1;
                    draw();
                }
                catch {
                    toastr.error('請選擇有效的自訂氣泡 JSON');
                }
            };
        section.querySelector('[data-dialogue-clear]')?.addEventListener('click', () => {
            draft.dialogueCSS = '';
            draw();
        });
        section.querySelector('[data-dialogue-export]')?.addEventListener('click', () => {
            const file = doc.createElement('a');
            const data = {
                format: 'bubble-v1',
                name: '自訂對白框',
                dialogueBase: draft.dialogueStyle === 'custom' ? draft.dialogueBase : draft.dialogueStyle,
                avatarShape: draft.dialogueAvatarShape,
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
        section.querySelector('[data-remove-css]')?.addEventListener('click', () => {
            draft.customCSS = '';
            draw();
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
                    draft.customThemes.push({ name, data, css: raw.css || '', base, avatarShape });
                    Object.assign(draft, data, {
                        theme: 5,
                        customCSS: raw.css || '',
                        customBase: base,
                        avatarShape: avatarShape ?? draft.avatarShape,
                        activeTheme: draft.customThemes.length - 1,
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
                name: draft.customThemes[draft.activeTheme]?.name || '自訂氣泡',
                base: draft.customBase,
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
        if (editing && contact.usePortraits)
            bindPortraitEditor();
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
                    crop.querySelector('[data-cancel]').addEventListener('click', () => crop.close());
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
    function bindPortraitEditor() {
        const portraits = (contact.portraits ??= []);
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
            const crop = doc.createElement('dialog');
            crop.className = 'crop-dialog';
            crop.innerHTML =
                '<h4>調整對白頭像</h4><div class="pose-crop-frame"><img alt="" referrerpolicy="no-referrer"></div>' +
                    '<label class="row">縮放<input type="range" min="1" max="4" step="0.05" data-zoom></label>' +
                    '<label class="row">左右<input type="range" min="-70" max="70" data-x></label>' +
                    '<label class="row">上下<input type="range" min="-70" max="70" data-y></label>' +
                    '<div class="row"><button data-cancel>取消</button><button data-confirm class="primary">套用</button></div>';
            root.append(crop);
            const image = crop.querySelector('img');
            image.src = portrait.src;
            const zoom = crop.querySelector('[data-zoom]'), x = crop.querySelector('[data-x]'), y = crop.querySelector('[data-y]');
            zoom.value = String(portrait.zoom ?? 1);
            x.value = String(portrait.x ?? 0);
            y.value = String(portrait.y ?? 0);
            const update = () => {
                image.style.transform = 'translate(' + x.value + '%, ' + y.value + '%) scale(' + zoom.value + ')';
            };
            const frame = crop.querySelector('.pose-crop-frame');
            let dragging;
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
            crop.querySelector('[data-cancel]').addEventListener('click', () => crop.close());
            crop.querySelector('[data-confirm]').addEventListener('click', () => {
                portrait.zoom = Number(zoom.value);
                portrait.x = Number(x.value);
                portrait.y = Number(y.value);
                crop.close();
                draw();
            });
            crop.addEventListener('close', () => crop.remove());
            update();
            crop.showModal();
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
        draft.contacts[index] = { ...contact };
        return true;
    }
    section.oninput = e => {
        const el = e.target, k = el.dataset.key;
        if (!k)
            return;
        if (k === 'usePortraits') {
            contact.usePortraits = el.checked;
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
        (tab === 2 ? contact : draft)[k] =
            el.type === 'checkbox' ? el.checked : el.type === 'range' ? Number(el.value) : el.value;
        if (k === 'dialogueEnabled' || k === 'dialogueCustom') {
            draw();
            return;
        }
        if (k === 'textLanguage') {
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
    dlg.querySelector('header button:last-child').addEventListener('click', () => dlg.close());
    dlg.querySelector('[data-reset]').addEventListener('click', () => {
        Object.assign(draft, skin, { theme: 0, customCSS: '' });
        draw();
    });
    dlg.querySelector('.primary').addEventListener('click', () => {
        if (tab === 2 && editing && contact.name && !applyContact())
            return;
        savePendingCustomThemes();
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
    const check = createUpdateChecker(async () => (await get('manifest.json?t=' + Date.now())).json());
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
            const code = await (await get('releases/' + m.version + '.js')).text();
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
        uninjectPrompts(['bubble-portraits-' + vars.script_id]);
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
        if (SillyTavern.getCurrentChatId?.() && SillyTavern.chatMetadata?.variables) {
            SillyTavern.chatMetadata.variables.bubble_gal_instruction = '';
            SillyTavern.chatMetadata.variables.bubble_text_instruction = '';
            void SillyTavern.saveMetadata().catch(error => console.warn('文中氣泡：清理立繪變數失敗', error));
        }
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