(()=>{const guide = "文中氣泡 · CSS 主題製作指南\n把本指南交給 AI，說明你要製作短信氣泡或角色對白框，並附上風格需求。\n\n請為 SillyTavern 文中氣泡製作一份 UTF-8 JSON 檔，只輸出合法 JSON，不要 Markdown、HTML 或 JavaScript。格式如下，css 是一個 JSON 字串。檔案小於 64 KiB，CSS 最多 48000 字元。沿用這個 format。\n{\"format\":\"bubble-v1\",\"css\":\".msg{background:#fff4eb;color:#38251f;border:1px solid #c9997d;border-radius:18px 18px 18px 4px}.right .msg{background:#49352e;color:#fff5db;border-radius:18px 18px 4px 18px}.msg::after{content:'✦';color:#c39353;margin-left:5px}\"}\n\n每條 CSS 選擇器必須以 . 開頭。腳本會自動限定在 Custom 的 Shadow DOM。每個訊息的結構是 .line > .avatar 和 .line > .msg，右側為 .line.right，連續發言有 .same。頭像可能隱藏。氣泡內可用 .name、time、time b、blockquote、.voice、.wave span、.trans、.media。系統行用 .day。可用 .msg.kind-location a、.map-tile、.kind-contact、.kind-image、.kind-sticker、.kind-deleted、.kind-missed_call、.kind-call、.kind-video_call、.kind-reply、.kind-transfer、.kind-file、.kind-voice。\n支援漸層、多重陰影、文字陰影、邊框、圓角、:before、:after、Unicode 花紋、系統字型及 clamp()。覆蓋既有顏色可用 !important。請同時設計左右兩側，保留時間、語音按鈕和長文換行，兼容手機。使用百分比和 max-width，避免遮擋正文。禁止外部資源、url、image、@ 規則、CSS 註解、反斜線、巢狀規則、:host、fixed 或 sticky。勿使用不受信任的主題。\n可選欄位 incoming、out、leftInk、rightInk、edge 為六位 HEX，size 12–24、gap 和 curve 0–24、stroke 0–4 均為整數，font 可用 sans、serif、script、kai、oldsong、yuanti、pixel、shaohua、abbrfes。可選 base 為 0–7，依序代表 WhatsApp、iMessage、WeChat、Instagram、Novel、Custom、西方奇幻、古風。使用 CSS 時請在 CSS 直接指定文字色、邊框和字型。\n匯入方式為外觀 → 匯入自訂氣泡 → 儲存設定。每次匯入會新增一款獨立主題，名稱使用 JSON 的 name 欄位或檔案名稱。\r\n\r\n\r\n\n角色對白框：在「自訂氣泡」選「角色對白框」後匯入。短信 CSS 的 .msg、.name、.avatar 會分別對應對白框、名字及頭像。使用者的對白可顯示在右側，請以匯出範本及目前版本為準。\n\n＝＝＝＝ 給 AI 的角色對白框製作指南 ＝＝＝＝\n\n先確認交付方式。只使用 ST 設定介面的使用者選 A。擁有文中氣泡原始碼與素材倉庫寫入權限的開發者可選 B。一般匯入 JSON 不會安裝 PNG 或修改腳本。不要聲稱 JSON 支援任意圖片欄位。若需要真正的圖像邊框而沒有原始碼，請說明限制並交付素材規格。\n\nA｜可直接匯入的 CSS 對白框\n請產生 bubble-v1 JSON。沿用上方完整範例的欄位與合法值，設定 name、dialogueBase（使用已有的對白框 ID）、avatarShape，以及 css。css 僅使用允許的選擇器，.msg 對應對白框、.name 對應名牌、.avatar 對應頭像框。保留可讀的文字、留白與名牌位置。勿使用外部圖片、URL、@import 或 JavaScript。對白框以「自訂氣泡 → 角色對白框 → 匯入」載入。若要精確格式，請從介面匯出一份自訂對白框 JSON 作為範本，保留其餘欄位，只修改名稱、樣式和合法設定。不要把 CSS 當成可上傳圖片的方式。\n\nB｜有原始碼時，製作帶圖片的內建對白框\n先讀專案 AGENTS.md、CLAUDE.md、docs/文中氣泡-素材與主題製作規範.md，以及 src/文中氣泡 下的 index.ts、style.css、dialogue-assets.ts、scalable-art.ts。以現有主題為範本，先核對目前版本的資料結構。素材需由使用者提供或已取得使用授權。\n\n準備 3–4 個獨立 PNG，檔名以主題英文 ID 開頭。\n1. theme-frame.png：對白框邊框，中央與外部透明。四角固定大小，上下水平邊線可裝飾，左右垂直中段保持簡潔。不要畫名牌、名字、人物或台詞。\n2. theme-name.png：獨立透明名字牌，不畫文字。為中文和英文長名字預留可寫區。名牌隱藏後，對白框仍須完整。\n3. theme-portrait.png：獨立頭像框，開口及外部透明。採圓形或平底，記錄真正的開口位置。普通照片和透明立繪都要能裁切，開啟突出時只允許上方出框，側邊和底部裝飾留在人物前方。\n4. theme-paper.png：選用的無縫底紋。四邊接合、亮度一致，沒有邊框或角飾。可重用現有底紋或使用 CSS 純色；不需要底紋時只交付前三張。\n\n每張圖先檢查像素尺寸、透明通道、角飾邊界及寫字區。四角裝飾固定比例，只延展無細節的中段。記錄 frame 的上、右、下、左切片像素，以及底紋內縮和 portrait 開口百分比。若原圖含名牌，須先分離並補完整下方邊框。不要把整張概念圖拉成背景。若邊飾無法安全切片，拆成固定角飾與水平裝飾圖層，再依現有渲染方式接入。不要刪掉已認可的裝飾。\n\n接入步驟供能修改原始碼的 AI 使用\n1. 將 PNG 分開存入素材倉庫，使用可直接載入的 HTTPS 圖片網址。避免把圖片 Base64 嵌入腳本。確認網址回傳圖片並核對檔名。\n2. 在 dialogue-assets.ts 登記素材網址，或依現有主題的方式引用獨立網址。在 scalable-art.ts 的 Art 與 scalableArt 登記 frame、name、portrait、paper、slice、paperInset、portraitInset、nameInk，依素材實測填值。沒有底紋時使用空字串 paper 和 fill 純色。必要時參照 fixedCorners 或 centerTop、centerBottom 的既有實作。\n3. 在 index.ts 的 dialogueOptions 加入唯一 ID、顯示名稱與配色；在 themeGroups 放入適合分類。確認 getScalableArt 能取得該 ID，檢查自動頭像框與自訂頭像框的選擇。保留既有 ID 和使用者設定。需要特殊樣式時僅限定新主題的 CSS，避免改動其他主題。\n4. 執行專案現有建置與測試工具。用手機窄屏和桌面測短句、長句、中文英文長名字、左右對白、名牌開關、照片與透明立繪、突出開關。預覽、裁切編輯器與正文須一致。檢查上下文字間距、底紋接縫、角飾遮擋及側邊拉伸。等待圖片載入後實際查看畫面。\n5. 使用者授權發布時，依專案流程更新版本、產生腳本與更新清單、核對 SHA-256，再推送。未取得發布授權時交付變更與測試結果即可。\n\n可附給 AI 的需求\n主題名稱和風格為「＿＿」。交付方式選 A 或 B。現有素材網址及用途為「＿＿」。請保留其他主題和使用者資料。若是 B，先檢查素材能否安全切片，缺少原圖或透明素材時明確指出。請說明已實測的項目及仍需在 ST 確認的部分。\n"; // Artwork is hosted separately so updates do not embed image data.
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
const css = "* {\n  box-sizing: border-box;\n}\n:host {\n  display: block;\n  margin: 0;\n  color: #24372f;\n  font:\n    15px 'Segoe UI',\n    'Microsoft JhengHei',\n    sans-serif;\n  --green: #08765e;\n  --line: #e6eae6;\n  --r: 16px;\n}\nmain {\n  max-width: 1100px;\n  margin: auto;\n  display: grid;\n  grid-template-columns: 1.45fr 1fr;\n  gap: 5%;\n  align-items: center;\n  padding: 36px;\n}\narticle,\naside {\n  min-width: 0;\n}\nbutton,\ninput,\nselect {\n  font: inherit;\n  color: inherit;\n  accent-color: var(--green);\n}\nbutton,\nselect {\n  cursor: pointer;\n  border: 0;\n  background: none;\n  border-radius: 9px;\n  padding: 8px 12px;\n}\nbutton:hover {\n  background: #e1ebe5;\n}\nbutton:active {\n  transform: scale(0.97);\n}\nbutton.on,\n.primary {\n  color: white;\n  background: var(--green);\n}\n.primary:hover {\n  background: #065744;\n}\nheader,\nfooter,\n.row,\nnav,\n.line,\n.voice {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\nheader {\n  font-weight: 600;\n}\n.header-title {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  white-space: nowrap;\n}\n.header-title small {\n  padding: 0;\n}\n.header-prompt-toggle {\n  display: inline-flex;\n  align-items: center;\n  margin: 0 0 0 2px;\n  color: #48635a;\n  font-size: 12px;\n  font-weight: 500;\n}\n.header-prompt-toggle input[type='checkbox'] {\n  width: 32px;\n  height: 19px;\n  padding: 2px;\n}\n.header-prompt-toggle input[type='checkbox']:before {\n  width: 15px;\n  height: 15px;\n}\narticle header {\n  font-size: 13px;\n  color: #627269;\n}\np {\n  font:\n    17px/2 Georgia,\n    'PMingLiU',\n    serif;\n  letter-spacing: 0.04em;\n  margin: 20px 0;\n}\nnav {\n  background: #e7eae4;\n  border-radius: 11px;\n  padding: 3px;\n  font-size: 14px;\n  gap: 1px;\n}\nnav button {\n  flex: 1;\n  white-space: nowrap;\n}\nnav .on {\n  background: white;\n  color: var(--green);\n  box-shadow: 0 1px 4px #142f2114;\n}\naside {\n  background: white;\n  border: 1px solid #ffffff;\n  border-radius: 22px;\n  padding: 24px;\n  box-shadow:\n    0 14px 48px #344d4014,\n    0 2px 6px #344d4008;\n}\naside header {\n  font-size: 19px;\n  margin-bottom: 19px;\n}\naside nav {\n  background: #f1f4f1;\n}\naside footer {\n  border-top: 1px solid var(--line);\n  padding-top: 16px;\n  margin-top: 15px;\n  font-size: 14px;\n}\nfooter .primary {\n  padding: 10px 25px;\n}\nh4 {\n  font-size: 13px;\n  color: #697670;\n  margin: 22px 0 12px;\n  font-weight: 500;\n}\n.row {\n  min-height: 53px;\n  border-bottom: 1px solid var(--line);\n  font-size: 14px;\n}\n.row:last-child {\n  border: 0;\n}\n.theme-category {\n  border-bottom: 1px solid var(--line);\n}\n.theme-category summary {\n  cursor: pointer;\n  padding: 10px 3px;\n  font-size: 14px;\n  font-weight: 600;\n}\n.theme-category[open] summary { color: var(--green); }\n.theme-category .grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }\n.theme-category .grid button { overflow-wrap: anywhere; }\n.grid {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 9px;\n  margin-bottom: 14px;\n}\n.grid button {\n  border: 1px solid #dfe4df;\n  font-size: 13px;\n  padding: 13px 0 9px;\n}\n.grid .on {\n  border-color: var(--green);\n  background: #f1faf5;\n  color: var(--green);\n  font-weight: 600;\n  box-shadow: inset 0 0 0 0.5px;\n}\ni {\n  display: block;\n  width: 45px;\n  margin: 0 auto 10px;\n}\ni:before,\ni:after {\n  display: block;\n  content: '';\n  width: 31px;\n  height: 11px;\n  background: var(--a);\n  border-radius: 6px 6px 6px 1px;\n}\ni:after {\n  margin: 3px 0 0 auto;\n  background: var(--b);\n  border-radius: 6px 6px 1px 6px;\n}\ninput[type='checkbox'] {\n  appearance: none;\n  width: 38px;\n  height: 23px;\n  border-radius: 20px;\n  background: #ced5d0;\n  padding: 3px;\n  cursor: pointer;\n}\ninput:checked {\n  background: var(--green);\n}\ninput[type='checkbox']:before {\n  content: '';\n  display: block;\n  width: 17px;\n  height: 17px;\n  border-radius: 50%;\n  background: white;\n}\ninput:checked:before {\n  margin-left: auto;\n}\ninput[type='text'],\nselect {\n  border: 1px solid var(--line);\n  padding: 7px;\n  border-radius: 7px;\n  max-width: 60%;\n}\ninput[type='color'] {\n  border: none;\n  background: none;\n}\ninput[type='range'] {\n  max-width: 38%;\n}\n.help {\n  border: 1px solid #a9b5af;\n  font: 12px Georgia;\n  width: 17px;\n  height: 17px;\n  padding: 0;\n  color: #758079;\n  margin-left: 5px;\n}\n.tip {\n  font-size: 13px;\n  line-height: 1.7;\n  color: #48635a;\n  padding: 10px;\n  background: #f3f6f4;\n}\narticle.chat {\n  position: relative;\n  isolation: isolate;\n  background: var(--bg);\n  border-radius: var(--r);\n  padding: 18px 14px;\n  font:\n    var(--size)/1.45 'Segoe UI',\n    'Microsoft JhengHei',\n    sans-serif;\n  color: #171e1b;\n  overflow: hidden;\n}\narticle.chat > svg {\n  position: absolute;\n  inset: 0;\n  z-index: -1;\n  width: 100%;\n  height: 100%;\n}\n.day {\n  width: fit-content;\n  background: #fffc;\n  border-radius: 8px;\n  padding: 5px 12px;\n  margin: 0 auto 14px;\n  color: #526260;\n  font-size: 12px;\n  box-shadow: 0 1px 2px #0001;\n}\n.line {\n  justify-content: flex-start;\n  align-items: flex-start;\n  margin-top: 11px;\n}\n.right {\n  flex-direction: row-reverse;\n}\n.same {\n  margin-top: 4px;\n}\nimg {\n  flex-shrink: 0;\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  object-fit: cover;\n}\n.same img {\n  visibility: hidden;\n}\n.msg {\n  background: var(--in);\n  border-radius: var(--curve);\n  padding: 7px 10px;\n  max-width: 81%;\n  overflow-wrap: anywhere;\n  position: relative;\n  box-shadow: 0 1px 1px #0002;\n}\n.right .msg {\n  background: var(--out);\n  color: var(--ink);\n}\n.wa .line:not(.same) .msg:before {\n  content: '';\n  position: absolute;\n  top: 0;\n  left: -6px;\n  border-top: 12px solid var(--in);\n  border-left: 14px solid transparent;\n}\n.wa .right:not(.same) .msg:before {\n  right: -6px;\n  left: auto;\n  border-left: 0;\n  border-top-color: var(--out);\n  border-right: 14px solid transparent;\n}\ntime {\n  float: right;\n  margin: 6px 0 -3px 13px;\n  font: 11px/16px 'Segoe UI';\n  opacity: 0.73;\n}\ntime b {\n  color: #009de7;\n  letter-spacing: -4px;\n  margin-right: 4px;\n  font-size: 14px;\n}\n.name {\n  font-weight: 600;\n  font-size: 13px;\n  color: #08765e;\n  margin-bottom: 2px;\n}\n.voice {\n  max-width: 100%;\n  width: 207px;\n  color: #637575;\n}\n.voice button {\n  padding: 2px 6px;\n  font-size: 19px;\n}\n.wave {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n  flex: 1;\n}\n.wave span {\n  flex: 1;\n  background: currentColor;\n  border-radius: 2px;\n  opacity: 0.55;\n}\n.wave span:first-child {\n  background: #17afe7;\n  opacity: 1;\n}\n.trans {\n  font-size: 14px;\n  margin-top: 5px;\n}\n[hidden] {\n  display: none !important;\n}\n:host {\n  font-family: 'Segoe UI', 'Microsoft JhengHei', sans-serif;\n}\narticle.chat {\n  padding: 0;\n  background: transparent;\n  border-radius: 0;\n  overflow: visible;\n  margin: 9px 0;\n  text-align: left;\n}\n.day {\n  text-align: center;\n}\ndialog {\n  width: min(440px, 94vw);\n  max-height: 90dvh;\n  padding: 0;\n  border: 0;\n  border-radius: 22px;\n  background: white;\n  color: #24372f;\n  overscroll-behavior: contain;\n}\ndialog::backdrop {\n  background: #18271f66;\n}\naside {\n  padding: 20px;\n  box-shadow: none;\n}\n.line {\n  gap: 9px;\n}\n.msg {\n  max-width: min(80%, 38em);\n  white-space: pre-wrap;\n}\n.avatar {\n  width: 34px;\n  height: 34px;\n  border-radius: 100%;\n  background: #d1e8e0;\n  color: #175943;\n  display: grid;\n  place-items: center;\n  flex: none;\n}\n.same .avatar {\n  visibility: hidden;\n}\n.same {\n  margin-top: 0;\n}\n.media {\n  width: 100%;\n  height: auto;\n  border-radius: 8px;\n  display: block;\n  max-width: 280px;\n}\nblockquote {\n  margin: 0 0 4px;\n  border-left: 3px solid #289c85;\n  padding: 4px 8px;\n  background: #0001;\n  white-space: pre-wrap;\n}\na {\n  color: inherit;\n}\n.voice {\n  color: inherit;\n  max-width: 100%;\n}\n.voice button {\n  color: inherit;\n}\n.row input:not([type='checkbox']) {\n  min-width: 0;\n}\n.row input[type='file'] {\n  max-width: 60%;\n}\ntextarea {\n  width: 100%;\n  height: 100px;\n}\n@media (max-width: 500px) {\n  aside {\n    padding: 15px;\n  }\n  nav button {\n    padding: 8px;\n  }\n  .msg {\n    max-width: calc(100% - 44px);\n  }\n}\n:host(.inline-bubbles-host) {\n  display: flex;\n  color: inherit;\n  flex-direction: column;\n  gap: 0;\n  white-space: normal;\n  margin: 6px 0;\n}\narticle.chat {\n  margin: 0;\n  padding: 0;\n  display: block;\n}\narticle.chat + article.chat {\n  margin-top: var(--gap);\n}\narticle.chat .line,\n.day {\n  margin: 0;\n}\n.day {\n  margin-inline: auto;\n}\narticle.notice-row {\n  margin: 0;\n  padding: max(4px, calc(var(--gap, 6px) / 2)) 0;\n}\narticle.notice-row .day {\n  margin: 0 auto;\n}\n.chat .same .avatar {\n  height: 0;\n}\n.column {\n  max-width: 80%;\n  display: flex;\n  align-items: flex-start;\n  flex-direction: column;\n  gap: 3px;\n}\n.right .column {\n  align-items: flex-end;\n}\n.wc .msg {\n  max-width: 100%;\n  border-radius: 6px;\n  box-shadow: none;\n  padding: 8px 11px;\n}\n.wc .caption {\n  font:\n    12px/1.3 'Segoe UI',\n    sans-serif;\n  color: #838383;\n}\n.wc .avatar,\n.wc img:not(.media) {\n  border-radius: 3px;\n  width: 38px;\n  height: 38px;\n}\n.wc .line {\n  gap: 12px;\n}\n.wc .msg:before {\n  content: '';\n  position: absolute;\n  top: 12px;\n  left: -5px;\n  width: 10px;\n  height: 10px;\n  background: inherit;\n  transform: rotate(45deg);\n}\n.wc .right .msg:before {\n  left: auto;\n  right: -5px;\n}\n.wc time,\n.ig time,\n.ig .name {\n  display: none;\n}\n.ig .line {\n  align-items: flex-end;\n  gap: 6px;\n}\n.ig .msg {\n  background: var(--in);\n  color: white;\n  padding: 9px 14px;\n  box-shadow: none;\n  border-radius: 21px;\n}\n.ig .right .msg {\n  background: var(--out);\n}\n.ig .avatar,\n.ig img:not(.media) {\n  width: 26px;\n  height: 26px;\n}\n.book {\n  width: 100%;\n  max-width: 100%;\n  background: #f4f7f5;\n  padding: 12px;\n}\n.people {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 8px;\n  margin: 18px 0;\n}\n.people button {\n  display: flex;\n  align-items: center;\n  flex-direction: column;\n  gap: 7px;\n  font-size: 13px;\n  overflow-wrap: anywhere;\n}\n.people img,\n.people .avatar {\n  width: 46px;\n  height: 46px;\n  font-size: 19px;\n}\n.row label {\n  cursor: pointer;\n}\n.row {\n  overflow-wrap: anywhere;\n}\n.custom .name {\n  color: inherit !important;\n}\n.fantasy .msg,\n.gufeng .msg {\n  padding: 12px 21px;\n  border-radius: 3px;\n  line-height: 1.55;\n}\n.fantasy .msg {\n  color: #492907;\n  background-image:\n    radial-gradient(ellipse at 50% 40%, #fffcda77, transparent 73%),\n    repeating-linear-gradient(112deg, #7e49120a 0 1px, transparent 1px 4px);\n  border: 1px solid #95642f;\n  outline: 1px solid #96612199;\n  outline-offset: -5px;\n  box-shadow:\n    inset 0 0 17px #994b1d6b,\n    0 2px 3px #4d2f1626;\n  font:\n    italic 1.2em/1.45 'Monotype Corsiva',\n    'Apple Chancery',\n    'Segoe Script',\n    Georgia,\n    serif;\n}\n.fantasy .msg:before,\n.fantasy .msg:after {\n  content: '✥';\n  position: absolute;\n  font: 15px Georgia;\n  color: #805023;\n  top: -4px;\n  left: -3px;\n}\n.fantasy .msg:after {\n  inset: auto -3px -4px auto;\n}\n.fantasy .name {\n  color: #804419 !important;\n  font: small-caps 15px Georgia;\n  letter-spacing: 0.07em;\n}\n.fantasy .avatar,\n.fantasy img {\n  outline: 2px solid #a6783e;\n  outline-offset: 1px;\n}\n.gufeng .msg {\n  color: #233a36;\n  font:\n    1.09em/1.7 DFKai-SB,\n    KaiTi,\n    STKaiti,\n    'Songti TC',\n    serif;\n  border: 1px solid #849487;\n  border-inline: 4px double #658076;\n  background-image: linear-gradient(165deg, #ffffff54, transparent 48%, #466d5b14);\n  box-shadow: 0 2px 4px #36443713;\n}\n.gufeng .name {\n  color: #93382d !important;\n  font: inherit;\n  letter-spacing: 0.15em;\n}\n.gufeng .avatar,\n.gufeng img {\n  outline: 1px solid #758977;\n  outline-offset: 2px;\n}\n.gufeng time b,\n.fantasy time b {\n  color: inherit;\n}\nheader small,\nheader [data-update] {\n  font-size: 12px;\n  color: #08765e;\n  padding: 3px;\n}\n.kind-location a {\n  display: flex;\n  flex-direction: column;\n  gap: 7px;\n  text-decoration: none;\n  font-weight: bold;\n}\n.kind-location br {\n  display: none;\n}\n.map-tile {\n  display: grid;\n  place-items: center;\n  width: min(200px, 42vw);\n  height: 86px;\n  border-radius: 6px;\n  font-size: 23px;\n  background:\n    linear-gradient(26deg, transparent 36%, #fff 37% 42%, transparent 43%),\n    linear-gradient(113deg, transparent 51%, #fff 52% 57%, transparent 58%),\n    linear-gradient(145deg, #c1dcbc 25%, #ece8d6 25% 74%, #a6d7ed 74%);\n}\n.wc .kind-location a {\n  flex-direction: column-reverse;\n}\n.wc .kind-location,\n.wc .kind-contact,\n.wc .kind-file {\n  background: white;\n}\n.wc .kind-transfer {\n  background: #ef983d;\n  color: white;\n}\n.wa .kind-contact b,\n.wa .kind-location a {\n  color: #07604d;\n}\n.wc .kind-contact b,\n.wc .kind-file {\n  border-bottom: 1px solid #ddd;\n  padding-bottom: 4px;\n}\n.ig .map-tile,\n.im .map-tile {\n  border-radius: 15px;\n}\n.fantasy .map-tile,\n.gufeng .map-tile {\n  filter: sepia(0.6);\n}\n.ig .wave span,\n.im .wave span {\n  border-radius: 20px;\n}\n.wa .kind-missed_call {\n  color: #b12c36;\n}\n.wc .wave {\n  transform: scaleX(-1);\n}\n\n/* Shared card structure keeps long filenames and contact names readable. */\n.kind-contact,\n.kind-file,\n.kind-transfer,\n.kind-call,\n.kind-video_call,\n.kind-missed_call {\n  min-width: min(200px, 55vw);\n}\n.card-icon {\n  display: inline-grid;\n  place-items: center;\n  vertical-align: middle;\n  width: 38px;\n  height: 38px;\n  border-radius: 50%;\n  background: #0001;\n  font: 20px sans-serif;\n  margin-inline-end: 9px;\n}\n.card-detail {\n  display: inline-flex;\n  vertical-align: middle;\n  flex-direction: column;\n  max-width: calc(100% - 52px);\n  overflow-wrap: anywhere;\n  line-height: 1.35;\n}\n.card-detail small {\n  opacity: 0.7;\n  font-size: 0.8em;\n}\n.kind-deleted em {\n  opacity: 0.7;\n}\n.kind-reply blockquote {\n  border-radius: 5px;\n  font-size: 0.9em;\n}\n.kind-image button,\n.kind-sticker button {\n  border: 1px solid currentColor;\n  opacity: 0.85;\n}\n.wa .kind-contact,\n.wa .kind-file {\n  background: #f3f5ef;\n  border-radius: 8px;\n}\n.wa .card-icon {\n  background: #d5ede4;\n  color: #087d62;\n}\n.wa .kind-transfer {\n  background: #dff5e9;\n  border: 1px solid #a9d6c4;\n}\n.wa .kind-reply blockquote {\n  background: #0000000d;\n  border-color: #00a884;\n}\n.wa .kind-voice .wave {\n  color: #738d88;\n}\n.im .kind-contact,\n.im .kind-file,\n.im .kind-transfer {\n  border-radius: 18px;\n  padding: 12px 15px;\n}\n.im .card-icon {\n  background: #ffffff55;\n  color: inherit;\n}\n.im .kind-reply blockquote {\n  border: 0;\n  background: #0002;\n  border-radius: 12px;\n}\n.im .kind-deleted {\n  font-style: italic;\n  opacity: 0.72;\n}\n.im .kind-call,\n.im .kind-video_call,\n.im .kind-missed_call {\n  border-radius: 18px;\n}\n.wc .card-icon {\n  border-radius: 4px;\n  background: #e3e9e4;\n  color: #5b7f6f;\n}\n.wc .kind-transfer .card-icon {\n  background: #ffffff44;\n  color: white;\n}\n.wc .kind-call,\n.wc .kind-video_call,\n.wc .kind-missed_call {\n  border-radius: 5px;\n}\n.wc .kind-reply blockquote {\n  border: 0;\n  background: #0000000d;\n  border-radius: 3px;\n}\n.wc .kind-sticker {\n  background: transparent !important;\n  box-shadow: none;\n}\n.wc .kind-deleted {\n  background: #dedede !important;\n  color: #777;\n  font-size: 0.85em;\n}\n.ig .kind-contact,\n.ig .kind-file,\n.ig .kind-transfer {\n  border-radius: 20px;\n  border: 1px solid #ffffff33;\n}\n.ig .card-icon {\n  background: #ffffff33;\n  color: inherit;\n}\n.ig .kind-reply blockquote {\n  border: 0;\n  background: #ffffff26;\n  border-radius: 14px;\n}\n.ig .kind-call,\n.ig .kind-video_call,\n.ig .kind-missed_call {\n  border-radius: 20px;\n  font-weight: 600;\n}\n.ig .kind-deleted {\n  opacity: 0.7;\n  font-style: italic;\n}\n.novel .card-icon {\n  background: transparent;\n  border: 1px solid #b5a995;\n  color: #786b5b;\n}\n.novel .kind-contact,\n.novel .kind-file,\n.novel .kind-transfer,\n.novel .kind-location {\n  border: 1px solid #d4cbbb;\n  box-shadow: none;\n}\n.novel .kind-reply blockquote {\n  border-color: #aa9d86;\n  background: transparent;\n}\n.novel .kind-deleted {\n  color: #897e72;\n}\n.fantasy .card-icon {\n  border: 1px solid #a27235;\n  background: #e0be83;\n  color: #70461e;\n}\n.fantasy .kind-reply blockquote {\n  background: #a9753020;\n  border-color: #a27235;\n}\n.fantasy .kind-transfer,\n.fantasy .kind-contact,\n.fantasy .kind-file {\n  border-style: double;\n  border-width: 3px;\n}\n.fantasy .kind-deleted {\n  opacity: 0.72;\n}\n.gufeng .card-icon {\n  border: 1px solid #879c89;\n  background: #dce7da;\n  color: #506e5c;\n  border-radius: 3px;\n}\n.gufeng .kind-reply blockquote {\n  background: #7e988518;\n  border-color: #718b79;\n}\n.gufeng .kind-transfer,\n.gufeng .kind-contact,\n.gufeng .kind-file {\n  border-inline: 4px double #658076;\n}\n.gufeng .kind-deleted {\n  color: #8f8175;\n}\n.custom .card-icon {\n  color: inherit;\n  border: 1px solid currentColor;\n  background: transparent;\n}\n.custom .kind-reply blockquote {\n  color: inherit;\n  border-color: currentColor;\n}\n.custom .kind-contact,\n.custom .kind-file,\n.custom .kind-transfer {\n  border-color: currentColor;\n}\n.import-button {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  padding: 9px 14px;\n  border-radius: 9px;\n  color: white;\n  background: #08765e;\n  font-weight: 600;\n  cursor: pointer;\n}\n.import-button:hover {\n  background: #065744;\n}\n.import-button:focus-within {\n  outline: 2px solid #50a28d;\n  outline-offset: 2px;\n}\n\n.mini-preview {\n  padding: 12px;\n  background: #f4f5f1;\n  border-radius: 12px;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 6px;\n  margin: 12px 0;\n}\n.mini-left,\n.mini-right {\n  padding: 7px 12px;\n  max-width: 80%;\n  font-size: 13px;\n}\n.mini-right {\n  align-self: flex-end;\n}\n.mini-row {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  width: 100%;\n}\n.mini-row-right {\n  flex-direction: row-reverse;\n}\n.mini-avatar {\n  width: 26px;\n  height: 26px;\n  display: grid;\n  place-items: center;\n  flex: none;\n  background: #d3e7dc;\n  color: #326a53;\n  font-size: 12px;\n}\n.plan-row {\n  position: relative;\n  display: flex;\n  align-items: center;\n  border-bottom: 1px solid var(--line);\n  overflow: hidden;\n}\n.plan-row.plan-current {\n  background: #e4f4ea;\n  border: 1px solid #438a6b;\n  border-radius: 10px;\n  margin: 5px 0;\n}\n.plan-current [data-use-plan] {\n  color: #165c45;\n}\n.plan-create {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  flex: none;\n}\n.plan-create [data-new-plan] {\n  border: 1px solid #a9bdb0;\n  border-radius: 8px;\n  font-size: 19px;\n  padding: 3px 10px;\n}\n.dialogue-section {\n  margin: 18px -3px 8px;\n  padding: 4px 12px 12px;\n  border-radius: 12px;\n  background: rgba(218, 235, 226, 0.55);\n  border: 1px solid #bdd5c7;\n}\n.dialogue-section > .row:first-child {\n  font-weight: 600;\n  color: #245d48;\n}\n.dialogue-hint {\n  color: #526b5d;\n  font-size: 12px;\n  line-height: 1.5;\n  padding: 8px 0;\n}\n.dialogue-suboption {\n  margin: 4px 0 12px 12px;\n  padding: 4px 10px 8px 12px;\n  border-left: 2px solid #7da99e;\n  background: rgba(105, 150, 138, .09);\n  border-radius: 0 8px 8px 0;\n}\n.dialogue-suboption > .row { min-height: 36px; }\n.gal-plain { margin: .6em 0; color: inherit; white-space: pre-wrap; }\n.dialogue-section h4 {\n  margin-top: 12px;\n}\n.plan-row > [data-use-plan] {\n  display: flex;\n  flex: 1;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 2px;\n  min-width: 0;\n  text-align: left;\n}\n.plan-row small {\n  font-size: 12px;\n  opacity: 0.7;\n}\n.plan-actions {\n  display: flex;\n  align-items: center;\n  overflow: hidden;\n  max-width: 0;\n  transition: max-width 0.2s ease;\n}\n.plan-row.revealed .plan-actions {\n  max-width: 180px;\n}\n.plan-actions button,\n.plan-row [data-plan-menu] {\n  padding: 9px;\n  flex: none;\n}\n.crop-dialog {\n  width: min(360px, 90vw);\n  padding: 20px;\n  border: 0;\n  border-radius: 16px;\n  background: white;\n  color: #24372f;\n}\n.crop-dialog canvas {\n  width: 100%;\n  height: auto;\n  display: block;\n  touch-action: none;\n  cursor: grab;\n}\n.crop-dialog input {\n  width: 70%;\n}\n.fantasy .column,\n.gufeng .column {\n  overflow: visible;\n}\n.fantasy .caption,\n.gufeng .caption {\n  font:\n    12px/1.35 Georgia,\n    serif;\n  color: #805b40;\n  padding: 0 3px;\n}\n.fantasy .emoji {\n  font-style: normal;\n  font-family: 'Segoe UI Emoji', 'Apple Color Emoji', sans-serif;\n}\n.fantasy .line,\n.gufeng .line {\n  padding: 3px;\n}\n.fantasy .avatar,\n.gufeng .avatar {\n  overflow: visible;\n  flex-shrink: 0;\n}\n.fantasy .avatar img,\n.gufeng .avatar img {\n  border-radius: inherit;\n}\n.custom .avatar img {\n  border-radius: inherit;\n}\n.wa .kind-transfer {\n  min-width: 200px;\n}\n.wa .kind-transfer .name {\n  display: block;\n  margin-bottom: 6px;\n  width: 100%;\n}\n.wa .kind-transfer time {\n  clear: both;\n  float: right;\n}\n.gufeng .msg {\n  background-color: #f7f2e3;\n  background-image: linear-gradient(110deg, #eee8d6, #fffcf2 57%, #ece9d8);\n  border: 1px solid #9b9876;\n  outline: 1px solid #bcb79e;\n  outline-offset: -5px;\n  border-radius: 3px;\n  padding: 15px 26px 14px 20px;\n}\n.gufeng .right .msg {\n  background-image: linear-gradient(95deg, #eaf0df, #dbe7d7);\n  border-color: #638674;\n}\n.gufeng .msg:before {\n  content: '';\n  position: absolute;\n  right: 5px;\n  bottom: 5px;\n  width: 60px;\n  height: 52px;\n  pointer-events: none;\n  opacity: 0.23;\n  background: url(\"https://raw.githubusercontent.com/konggirljin/sillytavern-ws-textbeautifier/main/assets/dialogue-v1/gufeng-bamboo.svg\")\n    right bottom/contain no-repeat;\n}\n\n.column .msg {\n  max-width: 100%;\n  width: max-content;\n}\n.preview-container {\n  background: #f5f6f2;\n  border-radius: 10px;\n  padding: 8px 10px;\n  margin: 8px 0 16px;\n}\n.preview-container [data-preview] {\n  display: block;\n}\n.import-actions {\n  flex-wrap: wrap;\n  justify-content: flex-start;\n  gap: 8px;\n  padding: 8px 0;\n}\n.tip {\n  margin: 6px 0 10px;\n  padding: 10px 12px;\n  border-radius: 8px;\n  background: #edf5f0;\n  color: #36594a;\n  font-size: 13px;\n  line-height: 1.55;\n}\nnav {\n  flex-wrap: wrap;\n}\nnav button {\n  white-space: nowrap;\n}\n.poses {\n  background: #f5f8f5;\n  padding: 10px 12px;\n  border-radius: 12px;\n}\n.poses textarea {\n  height: 74px;\n  resize: vertical;\n  border: 1px solid var(--line);\n  border-radius: 8px;\n  padding: 8px;\n  font: inherit;\n  color: inherit;\n  background: #fff;\n}\n.poses img {\n  width: 46px;\n  height: 56px;\n  object-fit: contain;\n  border-radius: 5px;\n}\n.poses .row {\n  padding-block: 6px;\n}\n.poses small {\n  color: #805021;\n}\n.poses [data-urls] {\n  color: var(--green);\n  font-weight: 600;\n}\n.chat img.portrait-photo {\n  display: block;\n  max-width: 100%;\n  width: clamp(120px, 40vw, 240px);\n  height: auto;\n  max-height: 350px;\n  object-fit: contain;\n  border-radius: 6px;\n}\n:host(.inline-portrait-host) {\n  display: block;\n  margin: 8px 0;\n}\n.dialogue-portrait {\n  display: block;\n  width: auto;\n  height: auto;\n  max-width: min(100%, 320px);\n  max-height: 400px;\n  object-fit: contain;\n  border-radius: 0;\n}\n.gal-dialogue {\n  display: flex;\n  flex-direction: row;\n  align-items: flex-end;\n  gap: 5.5px;\n  width: min(100%, 580px);\n  margin: 14px auto;\n}\n.gal-portrait-frame {\n  width: 64px;\n  height: 64px;\n  flex: none;\n  overflow: hidden;\n  border-radius: 50%;\n  border: 2px solid #b9a68b;\n  background: #e6e9e1;\n}\n.gal-portrait {\n  display: block;\n  width: 100%;\n  height: 100%;\n  max-width: none;\n  max-height: none;\n  object-fit: contain;\n  object-position: center bottom;\n  border-radius: 0;\n}\n.gal-box {\n  position: relative;\n  width: auto;\n  max-width: calc(100% - 75px);\n  min-width: 100px;\n  padding: 20px 16px 12px;\n  color: #593047;\n  border: 1px solid #d89eb6;\n  border-radius: 8px;\n  background: linear-gradient(125deg, #fff1f7f2, #f5d4e3ee);\n  box-shadow:\n    0 4px 14px #15282130,\n    inset 0 0 0 3px #ffffff0d;\n}\n.gal-name {\n  position: absolute;\n  z-index: 2;\n  left: 12px;\n  top: -14px;\n  padding: 4px 14px;\n  color: #fff9fc;\n  background: #b96085;\n  border: 1px solid #dcacc0;\n  border-radius: 5px;\n  font-size: 13px;\n  font-weight: 600;\n}\n.gal-text {\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n  font:\n    16px/1.65 Georgia,\n    'Microsoft JhengHei',\n    serif;\n}\n.quiet-button {\n  color: #627169;\n  background: rgba(106, 119, 111, 0.08);\n  border: 1px solid rgba(106, 119, 111, 0.24);\n  border-radius: 7px;\n  padding: 6px 8px;\n  font-size: 12px;\n}\n.import-actions .import-button {\n  font-size: 12px;\n  padding: 7px 9px;\n  white-space: nowrap;\n}\n.import-actions {\n  flex-wrap: nowrap;\n  gap: 4px;\n}\n.import-actions .quiet-button {\n  white-space: nowrap;\n}\n.editor-tabs {\n  margin-bottom: 12px;\n}\n.gal-fantasy .gal-box {\n  color: #492907;\n  border: 3px double #95642f;\n  border-radius: 3px;\n  background: radial-gradient(ellipse, #fff1cd, #e6c58e);\n  box-shadow:\n    inset 0 0 15px #994b1d50,\n    0 3px 7px #4d2f1626;\n}\n.gal-fantasy .gal-name {\n  background: #704a26;\n  border-color: #d7ad68;\n  border-radius: 2px;\n  font-family: Georgia, serif;\n}\n.portrait-style-fantasy {\n  border-color: #a6783e;\n}\n.gal-gufeng .gal-box {\n  color: #233a36;\n  border: 1px solid #9b9876;\n  outline: 1px solid #bcb79e;\n  outline-offset: -5px;\n  border-radius: 3px;\n  background: linear-gradient(110deg, #eee8d6, #fffcf2 57%, #ece9d8);\n  box-shadow: 0 2px 5px #62552d22;\n}\n.gal-gufeng .gal-name {\n  color: #fffaf0;\n  background: #8c4939;\n  border-color: #b59579;\n  border-radius: 2px;\n  font-family: KaiTi, serif;\n}\n.gal-gufeng .gal-text {\n  font-family: KaiTi, DFKai-SB, serif;\n}\n.portrait-style-gufeng {\n  border-color: #9b9876;\n}\ndialog:not(.crop-dialog) {\n  background: transparent;\n}\ndialog:not(.crop-dialog)::backdrop {\n  background: #15271f26;\n}\ndialog:not(.crop-dialog) aside {\n  background: rgba(255, 255, 255, 0.7);\n  border-color: #ffffff8c;\n  backdrop-filter: blur(5px);\n}\n.footer-actions {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 6px;\n}\n[data-reset] {\n  border: 1px solid #8f9b95;\n  background: #77777714;\n  color: #45514a;\n}\nbutton.delete-contact {\n  border: 1px solid #cf8984;\n  background: #d7524b1c;\n  color: #a13e38;\n  font-size: 12px;\n}\n.pose-crop-frame {\n  touch-action: none;\n  cursor: grab;\n}\n.pose-crop-frame:active {\n  cursor: grabbing;\n}\n.contact-avatar {\n  display: flex;\n  align-items: center;\n  flex-direction: column;\n  gap: 6px;\n  margin: 16px 0;\n}\n.contact-avatar [data-avatar-menu] {\n  width: 78px;\n  height: 78px;\n  display: grid;\n  place-items: center;\n  border-radius: 50%;\n  border: 1px solid #a9c9b7;\n  background: #edf5ef;\n  overflow: hidden;\n  font-size: 28px;\n  color: #397e65;\n  padding: 0;\n}\n.contact-avatar [data-avatar-menu] img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n.avatar-options {\n  width: 100%;\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: center;\n  gap: 8px;\n  margin: 10px 0;\n}\n.avatar-options input[type='text'] {\n  max-width: 100%;\n  flex: 1;\n}\n.pose-thumbnail {\n  padding: 0 !important;\n  overflow: hidden;\n}\n.pose-crop-frame {\n  width: 180px;\n  height: 180px;\n  margin: 12px auto;\n  overflow: hidden;\n  border-radius: 50%;\n  border: 2px solid #a6b9ad;\n}\n.pose-crop-frame img {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  object-position: 50% 15%;\n  border-radius: 0;\n}\n.chat .avatar img.pose-avatar {\n  object-position: 50% 15%;\n}\n\n/* Secondary tabs sit below the main navigation. */\nnav.editor-tabs {\n  display: inline-flex;\n  justify-content: flex-start;\n  width: fit-content;\n  max-width: 100%;\n  padding: 2px;\n  gap: 2px;\n  background: #edf0ed;\n  border: 1px solid #dfe5df;\n  border-radius: 8px;\n  font-size: 12px;\n  margin: 12px 0 8px;\n}\nnav.editor-tabs button {\n  flex: 0 1 auto;\n  padding: 5px 10px;\n  border-radius: 6px;\n  font-weight: 400;\n}\nnav.editor-tabs button.on {\n  background: #fff;\n  color: var(--green);\n  box-shadow: 0 1px 3px #24372f1a;\n  font-weight: 600;\n}\n.appearance-tabs + .dialogue-section {\n  margin-top: 0;\n}\n\n/* Illustrated dialogue frames. Only the surface stretches, ornaments stay crisp. */\n.gal-illustrated .gal-box {\n  flex: 1;\n  min-width: 0;\n  padding: 22px 49px 14px 17px;\n  background: transparent;\n  border: 0;\n  outline: 0;\n  box-shadow: none;\n  filter: drop-shadow(0 3px 4px #201a2529);\n}\n.gal-surface {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  border: 1px solid;\n}\n.gal-ornament {\n  position: absolute;\n  right: 8px;\n  bottom: 6px;\n  width: 45px;\n  height: 38px;\n  fill: currentColor;\n  opacity: 0.7;\n  pointer-events: none;\n}\n.gal-illustrated .gal-text {\n  position: relative;\n  z-index: 1;\n  line-height: 1.65;\n}\n.gal-illustrated .gal-name {\n  top: -12px;\n  left: 15px;\n}\n.gal-illustrated.gal-fantasy .gal-surface {\n  color: #98642c;\n  background: linear-gradient(110deg, #ddbc85, #fff0c9 23%, #f4dfac 75%, #d4ad73);\n  clip-path: polygon(10px 0, calc(100% - 10px) 0, 100% 50%, calc(100% - 10px) 100%, 10px 100%, 0 50%);\n  border-width: 3px;\n  border-style: double;\n}\n.gal-illustrated.gal-fantasy .gal-text {\n  font-family: Georgia, 'PMingLiU', serif;\n  font-style: italic;\n}\n.gal-illustrated.gal-fantasy .gal-name {\n  font-family: Georgia, 'PMingLiU', serif;\n  border-radius: 2px;\n}\n.gal-illustrated.gal-fantasy .gal-ornament { color: #86531f; }\n.gal-illustrated.gal-gufeng .gal-surface {\n  color: #8e9477;\n  background: linear-gradient(105deg, #eee9d7, #fffaf0 60%, #e6e7d7);\n  clip-path: polygon(9px 0, calc(100% - 9px) 0, calc(100% - 9px) 5px, 100% 5px, 100% calc(100% - 9px), calc(100% - 5px) calc(100% - 9px), calc(100% - 5px) 100%, 9px 100%, 9px calc(100% - 5px), 0 calc(100% - 5px), 0 9px, 9px 9px);\n}\n.gal-illustrated.gal-gufeng .gal-text {\n  font-family: 'KingHwaOldSong', 'Songti TC', 'PMingLiU', serif;\n  letter-spacing: 0.08em;\n}\n.gal-illustrated.gal-gufeng .gal-name {\n  font-family: 'KingHwaOldSong', KaiTi, serif;\n  border-radius: 1px;\n}\n.gal-illustrated.gal-gufeng .gal-ornament { color: #63755e; }\n.gal-initial {\n  display: grid;\n  place-items: center;\n  width: 100%;\n  height: 100%;\n  font: 600 23px/1 'Segoe UI', 'Microsoft JhengHei', sans-serif;\n  color: #54655c;\n}\n.gal-illustrated .gal-box { padding-right: 61px; }\n.gal-illustrated:not(.gal-custom).gal-fantasy .gal-surface {\n  background: repeating-linear-gradient(115deg, #91602a08 0 1px, transparent 1px 6px),\n    linear-gradient(110deg, #ddbc85, #fff0c9 23%, #f4dfac 75%, #d4ad73);\n}\n.gal-illustrated:not(.gal-custom).gal-gufeng .gal-surface {\n  background: radial-gradient(ellipse at 100% 100%, #a3ae8c55, transparent 34%),\n    linear-gradient(105deg, #eee9d7, #fffaf0 60%, #e6e7d7);\n}\n@media (max-width: 420px) {\n  .gal-illustrated .gal-box { padding-right: 40px; }\n  .gal-ornament { width: 29px; height: 25px; right: 5px; }\n}\n\n/* Artwork uses fixed-size borders and a tiled paper center. */\n.gal-asset-frame .gal-box {\n  flex: 1;\n  min-width: 0;\n  padding: 28px 29px 21px;\n  color: #38271e;\n  background: transparent;\n  border: 0;\n  border-radius: 0;\n  box-shadow: none;\n}\n.gal-asset-surface {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n}\n.gal-asset-surface::after {\n  content: '';\n  position: absolute;\n  inset: 0;\n  border: 26px solid transparent;\n  border-image-source: var(--frame-art);\n  border-image-slice: 85 120;\n  border-image-width: 26px 42px;\n  border-image-repeat: stretch;\n}\n.gal-asset-surface::before {\n  content: '';\n  position: absolute;\n  inset: 12px 18px;\n  z-index: 0;\n  background: #f3dfbb var(--paper-art) repeat;\n  background-size: 128px 128px;\n}\n.gal-asset-frame .gal-name {\n  left: 16px;\n  top: -17px;\n  min-width: 100px;\n  text-align: center;\n  padding: 5px 12px;\n  color: #f5d79d;\n  background: transparent;\n  border: 10px solid transparent;\n  border-image-source: var(--name-art);\n  border-image-slice: 20 70 fill;\n  border-image-width: 10px 22px;\n  border-radius: 0;\n  font: 600 14px/1.2 Georgia, 'PMingLiU', serif;\n}\n.gal-asset-frame .gal-text {\n  position: relative;\n  z-index: 1;\n  font-family: Georgia, 'PMingLiU', serif;\n  line-height: 1.65;\n}\n.gal-daylight-paper .gal-box {\n  padding: 28px 34px 20px 27px;\n  color: #38271e;\n}\n.gal-daylight-paper .gal-asset-surface::after {\n  border-image-slice: 40 215 30 80 fill;\n  border-image-width: 18px 48px 15px 25px;\n}\n.gal-daylight-paper .gal-asset-surface::before {\n  content: none;\n}\n.gal-daylight-paper .gal-name {\n  left: 22px;\n  min-width: 95px;\n  padding: 5px 19px;\n  color: #fff4e8;\n  border: 0;\n  background: var(--name-art) center / 100% 100% no-repeat;\n  font: 600 14px/1.2 Georgia, 'PMingLiU', serif;\n}\n.gal-jewel .gal-box {\n  padding: 24px 16px 22px;\n}\n.gal-jewel .gal-asset-surface::after {\n  border-image-slice: 38 120 38 120;\n  border-image-width: 19px 36px 19px 36px;\n}\n.gal-jewel .gal-asset-surface::before {\n  inset: 5px 3px;\n  border-radius: 10px;\n}\n.gal-jewel .jewel-top, .gal-jewel .jewel-bottom {\n  position: absolute;\n  z-index: 1;\n  left: 50%;\n  transform: translateX(-50%);\n  width: 68px;\n  height: 30px;\n  background-position: center;\n  background-size: contain;\n  background-repeat: no-repeat;\n}\n.gal-jewel .jewel-top {\n  top: 0;\n  background-image: var(--jewel-top);\n  clip-path: polygon(0 0, 100% 0, 100% 70%, 88% 59%, 76% 51%, 65% 57%, 56% 73%, 50% 90%, 44% 73%, 35% 57%, 24% 51%, 12% 59%, 0 70%);\n}\n.gal-jewel .jewel-bottom {\n  bottom: 0;\n  background-image: var(--jewel-bottom);\n  clip-path: polygon(0 55%, 12% 51%, 24% 43%, 35% 41%, 44% 32%, 50% 20%, 56% 32%, 65% 41%, 76% 43%, 88% 51%, 100% 55%, 100% 79%, 57% 79%, 50% 97%, 43% 79%, 0 79%);\n}\n.gal-jewel .gal-name {\n  left: 20px;\n  top: -17px;\n  min-width: 100px;\n  padding: 5px 17px;\n  color: inherit;\n  border: 0;\n  background: var(--name-art) center / 100% 100% no-repeat;\n}\n.gal-jewel.gal-crimson .gal-name { color: #f6e4ce; }\n.gal-jewel.gal-sapphire .gal-name { color: #14234e; }\n.gal-tarot .gal-name {\n  left: 50%;\n  top: 8px;\n  transform: translateX(-50%);\n  min-width: 100px;\n  padding: 5px 16px;\n  border: 0;\n  background: var(--name-art) center / 100% 100% no-repeat;\n  color: inherit;\n  white-space: nowrap;\n}\n.gal-tarot.gal-chariot .gal-box { padding: 68px 16px 33px; }\n.gal-tarot.gal-chariot .gal-name { color: #f5ead7; }\n.gal-tarot.gal-chariot .gal-asset-surface::after {\n  border-image-slice: 165 320 70 320;\n  border-image-width: 66px 128px 28px 128px;\n}\n.gal-tarot.gal-chariot .gal-asset-surface::before {\n  inset: 53px 10px 24px;\n  border-radius: 0;\n  background: linear-gradient(#f1e7d5a8, #f1e7d5a8), #f1e7d5 var(--paper-art) repeat;\n  background-size: 128px 128px;\n}\n@media (max-width: 600px) {\n  .gal-jewel .gal-asset-surface::after { border-image-width: 19px 36px 19px 36px; }\n  .gal-tarot.gal-chariot .gal-box { padding: 50px 12px 25px; }\n  .gal-tarot.gal-chariot .gal-asset-surface::after {\n    border-image-width: 48px 92px 21px 92px;\n  }\n  .gal-tarot.gal-chariot .gal-asset-surface::before { inset: 39px 8px 18px; }\n}\n.gal-tarot.gal-luna .gal-box { padding: 32px 40px 26px; }\n.gal-tarot.gal-luna .gal-name { top: -13px; color: #493575; }\n.gal-tarot.gal-luna .gal-asset-surface::after {\n  /* Keep the entire crescent inside the fixed upper-left corner. */\n  border-image-slice: 180 150 85 230;\n  border-image-width: 67px 50px 32px 86px;\n}\n.gal-tarot.gal-luna .gal-box { padding: 54px 48px 30px 88px; }\n.gal-tarot.gal-luna .gal-asset-surface::before {\n  inset: 19px 20px;\n  border-radius: 14px;\n}\n@media (max-width: 600px) {\n  .gal-tarot.gal-luna .gal-box { padding: 36px 24px 20px 54px; }\n  .gal-tarot.gal-luna .gal-asset-surface::after { border-image-width: 42px 28px 20px 53px; }\n}\n.tarot-portrait.gal-gilded-portrait:not(.gal-no-frame) > .pose-viewport {\n  inset: 14% 22%;\n  border-radius: 2px;\n}\n.tarot-crop .pose-crop-frame { border-radius: 2px; }\n.gal-stationery .gal-name {\n  left: 20px;\n  top: -15px;\n  transform: none;\n  min-width: 95px;\n  color: #54382e;\n  padding: 5px 17px;\n}\n.gal-stationery .gal-box { padding: 29px 30px 23px; }\n.gal-stationery .gal-asset-surface::before { inset: 10px 14px; border-radius: 3px; }\n.gal-stationery.gal-pinkcat .gal-asset-surface::after {\n  border-image-slice: 70 160 32 180;\n  border-image-width: 24px 48px 13px 54px;\n}\n.gal-stationery.gal-bluedog .gal-asset-surface::after {\n  border-image-slice: 85 200 55 145;\n  border-image-width: 26px 61px 18px 44px;\n}\n.gal-stationery.gal-school .gal-asset-surface::after {\n  /* The three round holes stay within the fixed top-left slice. */\n  border-image-slice: 145 240 30 90;\n  border-image-width: 65px 65px 14px 40px;\n}\n.gal-stationery.gal-school .gal-box { padding: 18px 14px 14px 16px; }\n.gal-stationery.gal-school .gal-asset-surface::before { background-size: 112px 128px; }\n.gal-stationery.gal-school .gal-text { line-height: 32px; }\n.gal-stationery.gal-school .gal-name { top: -26px; }\n.gal-stationery.gal-warmwano .gal-asset-surface::after {\n  border-image-slice: 70 280 48 240;\n  border-image-width: 22px 71px 16px 61px;\n}\n.stationery-portrait.gal-gilded-portrait:not(.gal-no-frame) > .pose-viewport {\n  inset: 10%;\n  border-radius: 3px;\n}\n/* Stationery corners are cropped at a fixed scale. Never stretch a side\n   containing a sticker, punched hole, tape or torn-paper decoration. */\n.gal-stationery {\n  --stationery-edge: #dda5a0;\n  --stationery-art-width: 560px;\n}\n.gal-stationery.gal-bluedog { --stationery-edge: #bc8859; }\n.gal-stationery.gal-school { --stationery-edge: #d8bc75; }\n.gal-stationery.gal-warmwano { --stationery-edge: #bb8170; }\n.gal-stationery .gal-asset-surface {\n  overflow: hidden;\n  border: 1px solid var(--stationery-edge);\n}\n.gal-stationery .gal-asset-surface::after { content: none; }\n.gal-stationery .gal-asset-surface::before {\n  inset: 0;\n  border-radius: 0;\n  background: #f7e9dc var(--paper-art) repeat;\n  background-size: 128px 128px;\n}\n.gal-stationery .stationery-corner {\n  position: absolute;\n  z-index: 1;\n  width: min(23%, 112px);\n  height: 43px;\n  background-image: var(--frame-art);\n  background-size: var(--stationery-art-width) auto;\n  background-repeat: no-repeat;\n  pointer-events: none;\n}\n.stationery-corner.corner-tl { top: 0; left: 0; background-position: left top; }\n.stationery-corner.corner-tr { top: 0; right: 0; background-position: right top; }\n.stationery-corner.corner-bl { bottom: 0; left: 0; background-position: left bottom; }\n.stationery-corner.corner-br { bottom: 0; right: 0; background-position: right bottom; }\n.gal-stationery .corner-bl, .gal-stationery .corner-br { height: 30px; }\n.gal-stationery.gal-pinkcat .gal-asset-surface,\n.gal-stationery.gal-bluedog .gal-asset-surface {\n  background-image: none;\n}\n.gal-stationery.gal-pinkcat .gal-asset-surface::before,\n.gal-stationery.gal-bluedog .gal-asset-surface::before {\n  background:\n    repeating-conic-gradient(#ffffff65 0 25%, transparent 0 50%) left bottom / 16px 16px repeat-x,\n    #f7e9dc var(--paper-art) repeat;\n  background-size: 16px 10px, 128px 128px;\n  background-position: left bottom, left top;\n}\n.gal-stationery.gal-bluedog .gal-asset-surface::before {\n  background-color: #a8d5ed;\n}\n.gal-stationery.gal-school .gal-asset-surface::before {\n  background: #f8eadc var(--school-paper) repeat;\n  background-size: 128px 128px;\n}\n.gal-stationery.gal-school .corner-tl {\n  width: 36px;\n  height: 100px;\n  background:\n    radial-gradient(circle at 12px 12px, #c8b8a4 0 4px, #f4e5d4 4.5px 5.5px, transparent 6px),\n    radial-gradient(circle at 12px 40px, #c8b8a4 0 4px, #f4e5d4 4.5px 5.5px, transparent 6px),\n    radial-gradient(circle at 12px 68px, #c8b8a4 0 4px, #f4e5d4 4.5px 5.5px, transparent 6px),\n    linear-gradient(90deg, transparent 30px, #d68c88 30px 31px, transparent 31px);\n  background-size: auto;\n}\n.gal-stationery.gal-school .corner-bl,\n.gal-stationery.gal-school .corner-br { display: none; }\n.gal-stationery.gal-school .gal-asset-surface {\n  border-bottom: 5px solid #e8c56c;\n}\n.gal-stationery.gal-school .gal-text {\n  line-height: 1.65;\n  background: none;\n  text-align: start;\n}\n.gal-stationery.gal-warmwano .gal-asset-surface::after {\n  content: '';\n  position: absolute;\n  inset: 0;\n  border: solid transparent;\n  border-width: 0 0 16px;\n  border-image-source: var(--frame-art);\n  border-image-slice: 0 0 48 0;\n  border-image-width: 0 0 16px 0;\n  border-image-repeat: stretch;\n}\n.gal-stationery.gal-warmwano .corner-tl,\n.gal-stationery.gal-warmwano .corner-tr { height: 38px; }\n.gal-stationery.gal-warmwano .gal-box {\n  padding-left: clamp(32px, 5vw, 42px);\n}\n.gal-stationery .gal-name {\n  padding-left: 22px;\n  padding-right: 28px;\n}\n.gal-stationery.gal-school .gal-name { padding-left: 28px; }\n/* Leave the paw prints clear and center the lettering on the paper labels. */\n.gal-stationery.gal-pinkcat .gal-name,\n.gal-stationery.gal-bluedog .gal-name {\n  padding: 5px 42px 5px 10px;\n  min-width: 112px;\n  text-align: center;\n}\n.gal-stationery.gal-school .gal-name {\n  top: -18px;\n  padding: 9px 23px 3px 30px;\n  line-height: 1.2;\n}\n.gal-stationery.gal-warmwano .gal-name {\n  top: -10px;\n  padding: 8px 20px 3px 25px;\n  line-height: 1.2;\n}\n.jewel-portrait.gal-gilded-portrait:not(.gal-no-frame) > .pose-viewport {\n  inset: 10%;\n  border-radius: 50%;\n}\n.jewel-portrait.gal-gilded-portrait:not(.gal-no-frame) > .pose-viewport.pose-raised {\n  border-radius: 0;\n  clip-path: ellipse(50% 75% at 50% 25%);\n}\n.crop-art-holder.jewel-crop .pose-crop-frame { border-radius: 50%; }\n.crop-art-holder.jewel-crop .crop-decoration { inset: -11.11%; }\n@media (max-width: 420px) {\n  .gal-asset-frame .gal-box { padding: 25px 16px 16px; }\n  .gal-asset-surface::after { border-image-width: 19px 25px; }\n  .gal-asset-surface::before { inset: 9px 11px; }\n  .gal-daylight-paper .gal-box { padding: 25px 18px 16px 17px; }\n  .gal-daylight-paper .gal-asset-surface::after { border-image-width: 16px 35px 12px 18px; }\n}\n.gal-gilded-portrait {\n  position: relative;\n  width: 76px;\n  height: 76px;\n  overflow: visible;\n  border: 0;\n  border-radius: 0;\n  background: transparent;\n}\n.gal-gilded-portrait .gal-initial {\n  position: absolute;\n  inset: 8%;\n  width: 84%;\n  height: 84%;\n  border-radius: 2px;\n  background-color: transparent;\n}\n\n.gal-portrait-frame .gal-portrait { background: transparent; }\n.gal-portrait-frame:not(.gal-gilded-portrait) {\n  width: var(--portrait-size, 76px);\n  height: var(--portrait-size, 76px);\n  background: transparent;\n  overflow: visible;\n}\n\n.gal-gilded-portrait {\n  width: var(--portrait-size, 76px);\n  height: var(--portrait-size, 76px);\n}\n.gal-portrait-frame.gal-no-frame {\n  overflow: visible;\n  border: 0;\n  border-radius: 0 !important;\n  background: transparent;\n}\n.gal-no-frame::after { display: none; }\n.gal-no-frame .gal-initial {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  object-fit: contain;\n}\n.gal-gilded-portrait::after {\n  content: '';\n  position: absolute;\n  inset: 0;\n  background: var(--portrait-art) center / contain no-repeat;\n  pointer-events: none;\n}\n.gal-ink-frame .gal-box {\n  flex: 1;\n  min-width: 0;\n  padding: 28px 65px 20px 18px;\n  color: #292822;\n  background: transparent;\n  border: 0;\n  border-radius: 0;\n  box-shadow: none;\n}\n.gal-ink-frame .gal-asset-surface::before {\n  background-image: var(--ink-paper);\n}\n.gal-ink-frame .gal-asset-surface::after {\n  border-image-source: var(--ink-frame);\n  border-image-slice: 100 550 100 100;\n  border-image-width: 22px 78px 22px 20px;\n}\n.gal-ink-frame .gal-name {\n  top: -15px;\n  left: 12px;\n  min-width: 90px;\n  padding: 3px 14px;\n  color: #fff8e9;\n  background: var(--ink-name) center / 100% 100% no-repeat;\n  border: 0;\n  border-radius: 0;\n  text-align: center;\n  font-family: 'KingHwaOldSong', 'PMingLiU', serif;\n}\n.gal-ink-frame .gal-text {\n  position: relative;\n  z-index: 1;\n  font-family: 'KingHwaOldSong', 'Songti TC', 'PMingLiU', serif;\n}\n\n.custom-group {\n  margin: 8px 0;\n  border: 1px solid #dce4de;\n  border-radius: 10px;\n  background: #ffffff55;\n}\n.custom-group > summary {\n  cursor: pointer;\n  padding: 11px 13px;\n  font-size: 14px;\n  font-weight: 600;\n  color: #385448;\n}\n.custom-group[open] > summary {\n  border-bottom: 1px solid #dce4de;\n}\n.custom-group > div { padding: 0 12px; }\n@media (max-width: 420px) {\n  .gal-ink-frame .gal-box { padding: 25px 35px 16px 12px; }\n  .gal-ink-frame .gal-asset-surface::after { border-image-width: 16px 38px 16px 13px; }\n}\n\n/* A single square crop window for the editor, thumbnail and dialogue. */\n.pose-viewport, .pose-thumbnail {\n  display: block;\n  position: relative;\n  overflow: hidden;\n  isolation: isolate;\n}\n.pose-thumbnail {\n  flex: none;\n  width: 54px;\n  height: 54px;\n  border-radius: 6px;\n}\n.pose-crop-frame { border-radius: 4px; }\n.gal-portrait-frame { position: relative; }\n.gal-portrait-frame > .pose-viewport {\n  position: absolute;\n  inset: 0;\n  border-radius: inherit;\n}\n.gal-gilded-portrait:not(.gal-no-frame) > .pose-viewport {\n  inset: 5%;\n  border-radius: 2px;\n}\n.gal-dialogue .pose-viewport > img.gal-portrait,\n.poses .pose-thumbnail > img,\n.pose-crop-frame > img {\n  display: block;\n  position: static;\n  width: 100%;\n  height: 100%;\n  max-width: none;\n  max-height: none;\n  border-radius: 0;\n  object-fit: cover;\n  object-position: center top;\n  transform-origin: center;\n  pointer-events: none;\n}\n.gal-dialogue .pose-viewport > img.portrait-transparent,\n.poses .pose-thumbnail > img.portrait-transparent,\n.pose-crop-frame > img.portrait-transparent {\n  object-fit: contain;\n  object-position: center bottom;\n}\n.pose-viewport.pose-raised, .pose-thumbnail.pose-raised {\n  overflow: visible;\n  clip-path: inset(-25% 0 0);\n}\n.gal-headroom { overflow: visible; margin-top: calc(var(--portrait-size) / 4); }\n.pose-thumbnail.pose-raised { margin-top: 14px; }\n.pose-crop-frame.pose-raised { margin-top: 46px; }\n[data-preview-pose] {\n  display: block;\n  max-width: 100%;\n  margin: 6px auto 0;\n  font-size: 12px;\n}\ndialog:not(.crop-dialog) aside { background: rgba(250,252,250,.93); }\n.custom-group { background: #fff; border-color: #d4dfd9; }\n.custom-group > summary { background: #f3f7f4; border-radius: 10px; color: #244437; }\n.custom-group[open] > summary { border-radius: 10px 10px 0 0; }\n.crop-dialog input[type=\"checkbox\"] {\n  flex: 0 0 38px;\n  width: 38px;\n  min-width: 38px;\n  max-width: 38px;\n  height: 23px;\n  min-height: 23px;\n  max-height: 23px;\n  box-sizing: border-box;\n  border: 0;\n  padding: 3px;\n}\n.gal-headroom > .pose-raised { z-index: 2; }\n.gal-headroom.gal-gilded-portrait::after { z-index: 1; }\n\n/* Keep the corner ornaments above the portrait, including raised portraits. */\n.stationery-portrait.gal-gilded-portrait:not(.gal-no-frame)::after {\n  z-index: 3;\n}\n/* Raised portraits pass the upper rim. The lower corner remains in front. */\n.stationery-portrait.gal-headroom:not(.gal-no-frame)::after { z-index: 1; }\n.stationery-portrait.gal-headroom:not(.gal-no-frame)::before {\n  content: '';\n  position: absolute;\n  inset: 0;\n  background: var(--portrait-art) center / contain no-repeat;\n  clip-path: inset(65% 0 0 65%);\n  z-index: 3;\n  pointer-events: none;\n}\n\n/* The daylight frame has a slanted opening. Match its transparent aperture. */\n.daylight-portrait.gal-gilded-portrait:not(.gal-no-frame) > .pose-viewport,\n.daylight-crop .pose-crop-frame {\n  inset: 0;\n  border-radius: 0;\n  clip-path: polygon(15% 15%, 90% 8%, 73% 87%, 7% 87%);\n}\n.daylight-portrait.gal-gilded-portrait:not(.gal-no-frame) > .pose-viewport.pose-raised,\n.daylight-crop .pose-crop-frame.pose-raised {\n  clip-path: polygon(15% -25%, 90% -25%, 90% 8%, 73% 87%, 7% 87%, 15% 15%);\n}\n.daylight-crop .crop-decoration { inset: 0; }\n/* Fit the entire source inside the aperture before applying user zoom. */\n.daylight-portrait.gal-gilded-portrait:not(.gal-no-frame) .pose-viewport > img.gal-portrait,\n.daylight-crop .pose-crop-frame > img {\n  position: absolute;\n  left: 13%;\n  top: 16%;\n  width: 76%;\n  height: 71%;\n  object-fit: cover;\n  object-position: center top;\n}\n.daylight-portrait.gal-gilded-portrait:not(.gal-no-frame) .pose-viewport > img.portrait-transparent,\n.daylight-crop .pose-crop-frame > img.portrait-transparent {\n  object-fit: contain;\n  object-position: center bottom;\n}\n.daylight-portrait.gal-gilded-portrait:not(.gal-no-frame) .pose-raised > img.gal-portrait,\n.daylight-crop .pose-crop-frame.pose-raised > img {\n  top: 0;\n  height: 87%;\n}\n.crop-decoration {\n  position: absolute;\n  inset: -5.55%;\n  background: center / contain no-repeat;\n  pointer-events: none;\n}\n.crop-art-holder {\n  position: relative;\n  width: 180px;\n  height: 180px;\n  margin: 56px auto 18px;\n}\n.crop-art-holder .pose-crop-frame { margin: 0; border: 0; }\n.crop-art-holder .pose-crop-frame.pose-raised { z-index: 2; }\n.gal-scalable .gal-box {\n  --art-top: var(--art-top-desktop);\n  --art-width: var(--art-width-desktop);\n  --paper-inset: var(--paper-inset-desktop);\n  --paper-top: var(--paper-top-desktop);\n  padding: calc(var(--art-top) + 4px) 16px 16px 14px;\n}\n.gal-scalable .gal-asset-surface::before {\n  inset: var(--paper-inset);\n  border-radius: 0;\n  background: var(--art-fill, #f2e9dc) var(--paper-art) repeat;\n  background-size: 179px 179px;\n}\n.gal-scalable.gal-blackTerminal .gal-asset-surface::before {\n  inset: 1px;\n  background: #e1e5e3;\n  clip-path: polygon(4px 0, calc(100% - 4px) 0, 100% 4px, 100% calc(100% - 4px),\n    calc(100% - 4px) 100%, 4px 100%, 0 calc(100% - 4px), 0 4px);\n}\n.gal-scalable .gal-asset-surface::after {\n  border: solid transparent;\n  border-width: var(--art-width);\n  border-image-source: var(--frame-art);\n  border-image-slice: var(--art-slice);\n  border-image-width: var(--art-width);\n  border-image-repeat: stretch;\n}\n.gal-scalable .gal-name {\n  left: 12px;\n  top: calc(var(--paper-top) - 21px);\n  padding: 4px 18px;\n  min-width: 100px;\n  max-width: calc(100% - 100px);\n  border: 0;\n  border-radius: 0;\n  background: var(--name-art) center / 100% 100% no-repeat;\n  color: var(--name-ink);\n  font: 600 14px/1.25 Georgia, 'Microsoft JhengHei', serif;\n  text-align: center;\n  overflow-wrap: anywhere;\n}\n.scalable-portrait.gal-gilded-portrait:not(.gal-no-frame) > .pose-viewport {\n  inset: var(--portrait-inset);\n  border-radius: 0;\n}\n.scalable-crop .crop-decoration { inset: 0; }\n.scalable-crop .pose-crop-frame {\n  position: absolute;\n  inset: var(--portrait-inset);\n  width: auto;\n  height: auto;\n  border-radius: 0;\n}\n@media (max-width: 600px) {\n  .gal-scalable .gal-box {\n    --art-top: var(--art-top-small);\n    --art-width: var(--art-width-small);\n    --paper-inset: var(--paper-inset-small);\n    --paper-top: var(--paper-top-small);\n    padding: calc(var(--art-top) + 3px) 10px 12px 10px;\n  }\n  .gal-scalable .gal-asset-surface::before { background-size: 128px 128px; }\n  .gal-scalable .gal-name { left: 8px; min-width: 78px; padding: 3px 12px; font-size: 12px; }\n}\n.pose-crop-frame.pose-raised img { position: relative; z-index: 2; }\n.pose-tools { display: flex; gap: 8px; padding: 12px; align-items: center; }\n.pose-tools [data-pose-picker] { min-width: 0; flex: 1; }\n.pose-tools select { width: 100%; max-width: 100%; margin: 0; }\n.theme-tools { display: flex; align-items: center; gap: 4px; margin: 14px 0 10px; flex-wrap: wrap; }\n.theme-tools h4 { flex: 1; font-size: 16px; font-weight: 650; color: #213e34; margin: 0; white-space: nowrap; }\n.theme-tools button {\n  display: inline-grid;\n  place-items: center;\n  width: 32px;\n  height: 32px;\n  padding: 0;\n  border-radius: 8px;\n  background: #edf1ef;\n  color: #42594f;\n}\n.theme-tools button:hover { background: #dceae3; }\n.theme-tools button:disabled { opacity: .38; cursor: default; }\n.theme-tools button[data-delete-theme]:enabled { color: #a33838; background: #fbeaea; }\n.theme-tools button.primary { color: white; background: var(--green); }\n.theme-tools .theme-guide { order: 1; }\naside footer.theme-footer { display: none; }\n@media (max-width: 400px) {\n  .theme-tools { gap: 3px; }\n  .theme-tools button { width: 29px; height: 31px; }\n  .theme-tools h4 { font-size: 15px; }\n}\n.theme-tools button.primary { order: 3; }\n.theme-tools .theme-guide { order: 0; }\n\n/* Fixed-size corner artwork keeps the dragon and vinyl details out of the text. */\n.gal-scalable.gal-music .gal-box,\n.gal-scalable.gal-yakuza .gal-box {\n  padding: 30px 16px 28px;\n}\n.gal-scalable.gal-yakuza .gal-box { padding: 52px 16px 46px; }\n.gal-scalable.gal-music .gal-asset-surface::after,\n.gal-scalable.gal-yakuza .gal-asset-surface::after { content: none; }\n.gal-scalable.gal-music .gal-asset-surface::before,\n.gal-scalable.gal-yakuza .gal-asset-surface::before {\n  inset: 3px;\n  background: var(--art-fill);\n  border: 2px solid #aa8049;\n  box-shadow: inset 0 0 0 1px #4c312c;\n}\n.gal-corner {\n  position: absolute;\n  background-repeat: no-repeat;\n  background-size: contain;\n  pointer-events: none;\n  width: min(25%, 78px);\n  aspect-ratio: 390 / 110;\n}\n.gal-band {\n  position: absolute;\n  left: 0;\n  right: 0;\n  height: 22px;\n  border: solid transparent;\n  border-width: 0 min(20%, 78px);\n  border-image-slice: 0 390 0 390 fill;\n  border-image-width: 0 min(20%, 78px);\n  border-image-width: 0 min(20%, 78px);\n  border-image-repeat: stretch;\n  pointer-events: none;\n}\n.gal-band-top { top: 0; border-image-source: var(--band-top); }\n.gal-band-bottom { bottom: 0; border-image-source: var(--band-bottom); }\n.gal-yakuza .gal-band {\n  height: 45px;\n  border-width: 0 min(20%, 70px) 0 min(40%, 140px);\n  border-image-slice: 0 350 0 700 fill;\n  border-image-width: 0 min(20%, 70px) 0 min(40%, 140px);\n}\n.gal-yakuza .gal-band-bottom { height: 41px; }\n.gal-corner-tl { top: 0; left: 0; background-image: var(--corner-tl); background-position: top left; }\n.gal-corner-tr { top: 0; right: 0; background-image: var(--corner-tr); background-position: top right; }\n.gal-corner-bl { bottom: 0; left: 0; background-image: var(--corner-bl); background-position: bottom left; }\n.gal-corner-br { bottom: 0; right: 0; background-image: var(--corner-br); background-position: bottom right; }\n.gal-yakuza .gal-corner { width: min(23%, 70px); aspect-ratio: 350 / 205; }\n.gal-yakuza .gal-corner-tl { width: min(35%, 140px); aspect-ratio: 700 / 225; }\n.gal-yakuza .gal-corner-tr { aspect-ratio: 350 / 190; }\n.gal-scalable.gal-music .gal-name,\n.gal-scalable.gal-yakuza .gal-name {\n  top: -22px;\n  left: 12px;\n  min-width: 128px;\n  max-width: calc(100% - 24px);\n  min-height: 28px;\n  padding: 5px 18px;\n  z-index: 3;\n}\n.gal-scalable.gal-music .gal-name { padding-left: 32px; }\n.gal-scalable.gal-yakuza .gal-name { top: -38px; }\n/* Keep the frame above the portrait, with an opening for the raised head at the top. */\n.portrait-style-music.gal-headroom.gal-gilded-portrait:not(.gal-no-frame)::after,\n.portrait-style-yakuza.gal-headroom.gal-gilded-portrait:not(.gal-no-frame)::after {\n  z-index: 3;\n  clip-path: polygon(0 0, 25% 0, 25% 20%, 75% 20%, 75% 0, 100% 0, 100% 100%, 0 100%);\n}\n.portrait-style-music.gal-headroom.gal-gilded-portrait:not(.gal-no-frame)::before,\n.portrait-style-yakuza.gal-headroom.gal-gilded-portrait:not(.gal-no-frame)::before {\n  content: '';\n  position: absolute;\n  inset: 0;\n  background: var(--portrait-art) center / contain no-repeat;\n  z-index: 1;\n  pointer-events: none;\n}\n.portrait-style-music.gal-headroom > .pose-raised,\n.portrait-style-yakuza.gal-headroom > .pose-raised { z-index: 2; }\n.portrait-style-music.scalable-portrait:not(.gal-no-frame) > .pose-viewport,\n.portrait-style-yakuza.scalable-portrait:not(.gal-no-frame) > .pose-viewport,\n.round-art-crop .pose-crop-frame {\n  border-radius: 50%;\n}\n.portrait-style-music.scalable-portrait:not(.gal-no-frame) > .pose-raised,\n.portrait-style-yakuza.scalable-portrait:not(.gal-no-frame) > .pose-raised,\n.round-art-crop .pose-crop-frame.pose-raised {\n  border-radius: 0;\n  clip-path: polygon(25% -25%, 75% -25%, 100% 25%, 100% 50%, 96% 70%, 85% 85%, 70% 96%, 50% 100%, 30% 96%, 15% 85%, 4% 70%, 0 50%, 0 25%);\n}\n.round-art-crop::before {\n  content: '';\n  position: absolute;\n  inset: 0;\n  background: var(--portrait-art) center / contain no-repeat;\n  z-index: 1;\n  pointer-events: none;\n}\n.round-art-crop .pose-crop-frame { z-index: 2; }\n.round-art-crop .crop-decoration { z-index: 3; }\n.round-art-crop:has(.pose-raised) .crop-decoration {\n  clip-path: polygon(0 0, 25% 0, 25% 20%, 75% 20%, 75% 0, 100% 0, 100% 100%, 0 100%);\n}\n/* The straight side rails meet the shaped artwork inside its corners. */\n.gal-scalable.gal-music .gal-asset-surface::before,\n.gal-scalable.gal-yakuza .gal-asset-surface::before {\n  inset: 2px;\n  border: 0;\n  border-left: 2px solid #aa8049;\n  border-right: 2px solid #aa8049;\n  border-radius: 0;\n  box-shadow: none;\n}\n.gal-scalable.gal-yakuza .gal-asset-surface::before {\n  inset: 0;\n  border: 0;\n  clip-path: polygon(38px 0, calc(100% - 38px) 0, calc(100% - 21px) 5px,\n    calc(100% - 12px) 13px, calc(100% - 3px) 30px, 100% 40px,\n    100% calc(100% - 38px), calc(100% - 4px) calc(100% - 25px),\n    calc(100% - 15px) calc(100% - 12px), calc(100% - 28px) 100%,\n    28px 100%, 15px calc(100% - 12px), 4px calc(100% - 25px), 0 calc(100% - 38px),\n    0 40px, 3px 30px, 12px 13px, 21px 5px);\n}\n.gal-scalable.gal-yakuza .gal-asset-surface::after {\n  content: '';\n  position: absolute;\n  border: 0;\n  border-image: none;\n  inset: 45px 3px 41px;\n  border-left: 2px solid #aa8049;\n  border-right: 2px solid #aa8049;\n}\n/* Preserve the source corners; extend only the straight rails between the bands. */\n.gal-yakuza .gal-band { border-image-repeat: round stretch; }\n.gal-dialogue.gal-reverse { flex-direction: row-reverse; }\n.gal-dialogue.gal-reverse .gal-box .gal-name { left: auto; right: 12px; }\n\n/* The detective ornament rises above the actual top rail. Keep text just\n   below that rail and extend the paper underneath the lower border. */\n.gal-scalable.gal-detective .gal-box { padding: 42px 16px 15px 14px; }\n\n/* Sea and sky artwork uses larger source images and circular apertures. */\n.gal-scalable:is(.gal-oceanFish, .gal-skyWings) .gal-box {\n  padding: calc(var(--art-top) + 4px) 16px 34px 16px;\n}\n.gal-scalable:is(.gal-oceanFish, .gal-skyWings) .gal-name {\n  top: -24px;\n  min-width: 120px;\n  padding: 5px 22px;\n}\n.gal-scalable.gal-reverse:is(.gal-oceanFish, .gal-skyWings) .gal-name {\n  right: min(18%, 64px);\n}\n.round-portrait .gal-initial { border-radius: 50%; }\n.round-portrait.gal-gilded-portrait:not(.gal-no-frame) > .pose-viewport {\n  border-radius: 50%;\n}\n.round-portrait.gal-headroom.gal-gilded-portrait:not(.gal-no-frame)::after {\n  z-index: 3;\n  clip-path: polygon(0 0, 25% 0, 25% 20%, 75% 20%, 75% 0, 100% 0, 100% 100%, 0 100%);\n}\n.round-portrait.gal-headroom.gal-gilded-portrait:not(.gal-no-frame)::before {\n  content: '';\n  position: absolute;\n  inset: 0;\n  background: var(--portrait-art) center / contain no-repeat;\n  z-index: 1;\n  pointer-events: none;\n}\n.round-portrait.gal-headroom > .pose-raised { z-index: 2; }\n.round-portrait.gal-gilded-portrait:not(.gal-no-frame) > .pose-raised {\n  border-radius: 0;\n  clip-path: polygon(25% -25%, 75% -25%, 100% 25%, 100% 50%, 96% 70%, 85% 85%, 70% 96%, 50% 100%, 30% 96%, 15% 85%, 4% 70%, 0 50%, 0 25%);\n}\n@media (max-width: 600px) {\n  .gal-scalable.gal-detective .gal-box { padding: 31px 12px 11px 10px; }\n  .gal-scalable:is(.gal-oceanFish, .gal-skyWings) .gal-box {\n    padding: calc(var(--art-top) + 3px) 12px 27px 10px;\n  }\n  .gal-scalable:is(.gal-oceanFish, .gal-skyWings) .gal-name {\n    top: -20px;\n    min-width: 94px;\n    padding: 4px 16px;\n  }\n  .gal-scalable.gal-reverse:is(.gal-oceanFish, .gal-skyWings) .gal-name { right: min(18%, 44px); }\n}\n\n/* The detective's visible rails sit inside the transparent ornament margins. */\n.gal-scalable.gal-detective .gal-box { padding: 57px 16px 23px 14px; }\n@media (max-width: 600px) {\n  .gal-scalable.gal-detective .gal-box { padding: 41px 12px 17px 10px; }\n}\n\n/* Keep the ocean's painted corners at their original proportions. Draw the\n   repeating centre waves separately so long boxes never stretch their pixels. */\n.gal-scalable.gal-oceanFish .gal-box { --ocean-unit: .4px; }\n.gal-scalable.gal-oceanFish .gal-asset-surface::after { content: none; }\n.gal-ocean-piece { position: absolute; pointer-events: none; }\n.gal-ocean-rail {\n  inset: calc(var(--ocean-unit) * 36) calc(var(--ocean-unit) * 5) calc(var(--ocean-unit) * 15);\n  border-inline: 2px solid #82adc0;\n}\n.gal-ocean-edge-top, .gal-ocean-edge-bottom {\n  left: calc(var(--ocean-unit) * 115 - 1px);\n  right: calc(var(--ocean-unit) * 256 - 1px);\n  height: calc(var(--ocean-unit) * 20);\n}\n.gal-ocean-edge-top { top: calc(var(--ocean-unit) * 26); }\n.gal-ocean-edge-bottom { bottom: calc(var(--ocean-unit) * 5); transform: scaleY(-1); }\n.gal-ocean-edge-top::before, .gal-ocean-edge-bottom::before,\n.gal-ocean-edge-top::after, .gal-ocean-edge-bottom::after {\n  content: '';\n  position: absolute;\n  inset: 0;\n  background-size: calc(var(--ocean-unit) * 220) calc(var(--ocean-unit) * 20);\n  background-repeat: repeat-x;\n}\n.gal-ocean-edge-top::before, .gal-ocean-edge-bottom::before {\n  background: var(--art-fill);\n  mask: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 220 20'%3E%3Cpath d='M0 10 C27.5 10 27.5 2 55 2 S82.5 18 110 10 S137.5 2 165 2 S192.5 10 220 10 V20 H0Z'/%3E%3C/svg%3E\") left top / calc(var(--ocean-unit) * 220) calc(var(--ocean-unit) * 20) repeat-x;\n}\n.gal-ocean-edge-top::after, .gal-ocean-edge-bottom::after {\n  background-image: url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 220 20'%3E%3Cpath d='M0 10 C27.5 10 27.5 2 55 2 S82.5 18 110 10 S137.5 2 165 2 S192.5 10 220 10' fill='none' stroke='%236d9fb5' stroke-width='5'/%3E%3Cpath d='M0 10 C27.5 10 27.5 2 55 2 S82.5 18 110 10 S137.5 2 165 2 S192.5 10 220 10' fill='none' stroke='%23c5e1eb' stroke-width='2.2'/%3E%3C/svg%3E\");\n}\n.gal-ocean-tl, .gal-ocean-tr, .gal-ocean-bl, .gal-ocean-br {\n  background-image: var(--frame-art);\n  background-repeat: no-repeat;\n  background-size: calc(var(--ocean-unit) * 1056) calc(var(--ocean-unit) * 333);\n}\n.gal-ocean-tl, .gal-ocean-bl { left: 0; width: calc(var(--ocean-unit) * 115); }\n.gal-ocean-tr, .gal-ocean-br { right: 0; width: calc(var(--ocean-unit) * 256); }\n.gal-ocean-tl, .gal-ocean-tr { top: 0; height: calc(var(--ocean-unit) * 80); }\n.gal-ocean-bl, .gal-ocean-br { bottom: 0; height: calc(var(--ocean-unit) * 73); }\n.gal-ocean-tl { background-position: left top; }\n.gal-ocean-tr { background-position: right top; }\n.gal-ocean-bl { background-position: left bottom; }\n.gal-ocean-br { background-position: right bottom; }\n@media (max-width: 600px) {\n  .gal-scalable.gal-oceanFish .gal-box { --ocean-unit: .32px; }\n}\n@media (max-width: 600px) {\n  .gal-music .gal-band { height: 14px; border-width: 0 min(20%, 50px); border-image-width: 0 min(20%, 50px); }\n  .gal-yakuza .gal-band { height: 30px; border-width: 0 min(20%, 47px) 0 min(40%, 94px); border-image-width: 0 min(20%, 47px) 0 min(40%, 94px); }\n  .gal-yakuza .gal-band-bottom { height: 28px; }\n  .gal-scalable.gal-yakuza .gal-asset-surface::after { inset: 30px 2px 28px; }\n  .gal-scalable.gal-music .gal-box { padding: 23px 12px 23px; }\n  .gal-scalable.gal-yakuza .gal-box { padding: 40px 12px 44px; }\n  .gal-scalable.gal-music .gal-name,\n  .gal-scalable.gal-yakuza .gal-name { min-width: 96px; left: 8px; padding: 4px 12px; }\n  .gal-scalable.gal-music .gal-name { padding-left: 26px; }\n}\n\n/* Fixed-size ornaments and separate nameplates for the two ink themes. */\n.gal-scalable:is(.gal-swordsman, .gal-pearLetter) .gal-box {\n  padding: 24px 16px;\n}\n.gal-scalable:is(.gal-swordsman, .gal-pearLetter) .gal-name {\n  top: -16px;\n  min-width: 120px;\n  padding: 4px 18px;\n}\n.gal-scalable.gal-swordsman .gal-name { padding: 4px 28px 4px 12px; }\n.gal-scalable.gal-pearLetter .gal-asset-surface::before {\n  background-image: linear-gradient(#f8e4df70, #f8e4df70), var(--paper-art);\n  background-size: auto, 128px 128px;\n}\n.gal-frame-ornament {\n  position: absolute;\n  left: 50%;\n  width: 32px;\n  height: 12px;\n  transform: translateX(-50%);\n  background: var(--frame-ornament) center / contain no-repeat;\n  pointer-events: none;\n}\n.gal-frame-ornament-top { top: 5px; }\n.gal-frame-ornament-bottom { bottom: 5px; transform: translateX(-50%) rotate(180deg); }\n@media (max-width: 600px) {\n  .gal-scalable:is(.gal-swordsman, .gal-pearLetter) .gal-box { padding: 20px 12px; }\n  .gal-scalable:is(.gal-swordsman, .gal-pearLetter) .gal-name {\n    top: -14px;\n    min-width: 92px;\n    padding: 3px 12px;\n  }\n  .gal-frame-ornament { width: 26px; height: 10px; }\n  .gal-frame-ornament-top { top: 4px; }\n  .gal-frame-ornament-bottom { bottom: 4px; }\n}\n\n/* Seasonal and gothic frames keep their center ornaments at a fixed size. */\n.gal-seasonal .gal-box {\n  --center-width: var(--center-width-desktop);\n  --center-top-height: var(--center-top-desktop);\n  --center-bottom-height: var(--center-bottom-desktop);\n  padding: calc(var(--center-top-height) + 5px) 16px calc(var(--center-bottom-height) + 5px) 14px;\n}\n.gal-seasonal .gal-name {\n  top: -17px;\n  min-width: 112px;\n  padding: 4px 17px;\n}\n.gal-season-center {\n  position: absolute;\n  z-index: 1;\n  left: 50%;\n  width: var(--center-width);\n  transform: translateX(-50%);\n  pointer-events: none;\n  background-repeat: no-repeat;\n  background-size: 100% 100%;\n}\n.gal-season-center-top {\n  top: 0;\n  height: var(--center-top-height);\n  background-image: var(--center-top-art);\n}\n.gal-season-center-bottom {\n  bottom: 0;\n  height: var(--center-bottom-height);\n  background-image: var(--center-bottom-art);\n}\n.gal-fixed-gothic .gal-box {\n  --corner-left: var(--corner-left-desktop);\n  --corner-right: var(--corner-right-desktop);\n}\n.gal-fixed-gothic .gal-asset-surface::after {\n  inset: var(--paper-inset);\n  border: 1px solid #a27b50;\n  border-image: none;\n  box-shadow: inset 0 0 0 1px #77513d;\n}\n.gal-season-corner {\n  position: absolute;\n  z-index: 1;\n  pointer-events: none;\n  background-size: 100% 100%;\n  background-repeat: no-repeat;\n}\n.gal-season-tl, .gal-season-bl { left: 0; width: var(--corner-left); }\n.gal-season-tr, .gal-season-br { right: 0; width: var(--corner-right); }\n.gal-season-tl, .gal-season-tr { top: 0; height: var(--center-top-height); }\n.gal-season-bl, .gal-season-br { bottom: 0; height: var(--center-bottom-height); }\n.gal-season-tl { background-image: var(--corner-tl); }\n.gal-season-tr { background-image: var(--corner-tr); }\n.gal-season-bl { background-image: var(--corner-bl); }\n.gal-season-br { background-image: var(--corner-br); }\n.gal-fixed-gothic .gal-season-center { z-index: 2; }\n.gal-ribbon {\n  position: absolute;\n  z-index: 1;\n  pointer-events: none;\n  background-size: 100% 100%;\n  background-repeat: no-repeat;\n}\n.gal-ribbon-top-left, .gal-ribbon-bottom-left {\n  left: var(--corner-left);\n  right: calc(50% + var(--center-width) / 2);\n}\n.gal-ribbon-top-right, .gal-ribbon-bottom-right {\n  left: calc(50% + var(--center-width) / 2);\n  right: var(--corner-right);\n}\n.gal-ribbon-top-left, .gal-ribbon-top-right { top: 0; height: var(--center-top-height); }\n.gal-ribbon-bottom-left, .gal-ribbon-bottom-right { bottom: 0; height: var(--center-bottom-height); }\n.gal-ribbon-top-left { background-image: var(--ribbon-top-left); }\n.gal-ribbon-top-right { background-image: var(--ribbon-top-right); }\n.gal-ribbon-bottom-left { background-image: var(--ribbon-bottom-left); }\n.gal-ribbon-bottom-right { background-image: var(--ribbon-bottom-right); }\n.gal-ribbon-frame .gal-asset-surface::after {\n  border: 0;\n  border-left: 3px double #c99959;\n  border-right: 3px double #c99959;\n  box-shadow: inset 1px 0 #762b36, inset -1px 0 #762b36;\n}\n.gal-ribbon-frame .gal-box { padding-inline: 30px; }\n.gal-ribbon-frame .gal-text { text-align: start; }\n.gal-seasonal:is(.gal-vampire, .gal-devil) .gal-name {\n  left: 12px;\n  top: -17px;\n  width: max-content;\n  min-width: min(104px, calc(100% - 24px));\n  max-width: calc(100% - 24px);\n  box-sizing: border-box;\n  padding: 0 3px;\n  border: solid transparent;\n  border-width: 7px 15px 6px;\n  border-image-source: var(--name-art);\n  border-image-slice: 75 110 70 fill;\n  border-image-width: 7px 15px 6px;\n  border-image-repeat: stretch;\n  background: none;\n  font-size: 13px;\n  line-height: 1.3;\n  white-space: normal;\n  overflow-wrap: anywhere;\n}\n.gal-seasonal.gal-devil .gal-name {\n  border-image-slice: 95 120 55 120 fill;\n}\n/* Seasonal rails repeat at their source proportions. The floral corners stay\n   inside the fixed-width slices as the dialogue grows. */\n.gal-four-seasons .gal-asset-surface::after {\n  border-image-repeat: repeat;\n}\n.gal-four-seasons .gal-box {\n  padding-inline: 18px;\n}\n.gal-four-seasons .gal-name {\n  top: -15px;\n  width: max-content;\n  min-width: min(92px, calc(100% - 24px));\n  max-width: calc(100% - 24px);\n  padding: 1px 3px;\n  border: solid transparent;\n  border-width: 5px 12px;\n  border-image-source: var(--name-art);\n  border-image-slice: 40 100 fill;\n  border-image-width: 5px 12px;\n  border-image-repeat: stretch;\n  background: none;\n  font-size: 13px;\n  line-height: 1.3;\n  white-space: normal;\n  overflow-wrap: anywhere;\n}\n.gal-seasonal.gal-vampire .gal-asset-surface::before {\n  background: linear-gradient(#8a384214, #8a384214), #eee1d1 var(--paper-art) repeat;\n  background-size: auto, 179px 179px;\n}\n/* The text starts near the paper's left margin on the washi theme. */\n.gal-stationery.gal-warmwano .gal-box { padding: 26px 22px 22px; }\n/* Keep the terminal fill inside the painted upper rail. */\n.gal-scalable.gal-blackTerminal .gal-asset-surface::before {\n  inset: 30px 9px 11px 8px;\n}\n.gal-scalable.gal-blackTerminal .gal-box { padding-top: 43px; }\n@media (max-width: 600px) {\n  .gal-four-seasons .gal-box { padding-inline: 14px; }\n  .gal-four-seasons.gal-seasonal .gal-name {\n    top: -13px;\n    min-width: min(80px, calc(100% - 20px));\n    border-width: 4px 10px;\n    border-image-width: 4px 10px;\n    font-size: 12px;\n  }\n  .gal-seasonal .gal-box {\n    --center-width: var(--center-width-small);\n    --center-top-height: var(--center-top-small);\n    --center-bottom-height: var(--center-bottom-small);\n    padding: calc(var(--center-top-height) + 4px) 11px calc(var(--center-bottom-height) + 4px) 10px;\n  }\n  .gal-seasonal .gal-name { top: -14px; min-width: 86px; padding: 3px 12px; }\n  .gal-fixed-gothic .gal-box {\n    --corner-left: var(--corner-left-small);\n    --corner-right: var(--corner-right-small);\n  }\n  .gal-ribbon-frame .gal-box { padding-inline: 20px; }\n  .gal-seasonal:is(.gal-vampire, .gal-devil) .gal-name {\n    top: -15px;\n    min-width: min(88px, calc(100% - 20px));\n    max-width: calc(100% - 20px);\n    padding: 0 2px;\n    border-width: 6px 12px 5px;\n    border-image-width: 6px 12px 5px;\n    font-size: 12px;\n  }\n  .gal-stationery.gal-warmwano .gal-box { padding: 23px 16px 18px; }\n  .gal-scalable.gal-blackTerminal .gal-asset-surface::before { inset: 22px 6px 8px 6px; }\n  .gal-scalable.gal-blackTerminal .gal-box { padding-top: 33px; }\n}\n\n\n/* SMS metadata and interactive cards use the frame's ink and paper. */\n.gal-sms .gal-text { white-space: normal; min-width: 0; overflow-wrap: anywhere; }\n.gal-sms .gal-text time {\n  display: block;\n  float: none;\n  text-align: right;\n  font: 0.74em/1.3 system-ui, sans-serif;\n  color: inherit;\n  opacity: .75;\n  margin: .3em 0 0;\n  white-space: pre;\n}\n.gal-sms .gal-text :is(.voice, .voice button, .trans, .card-detail, .card-icon, a, button, small) {\n  color: inherit;\n}\n.gal-sms .gal-text :is(.voice, .card-icon, button) {\n  background: transparent;\n  box-shadow: none;\n  border: 0;\n}\n.gal-sms .gal-text .voice { display: flex; gap: 6px; width: 100%; min-width: 0; }\n.gal-sms .gal-text .wave { min-width: 0; overflow: hidden; }\n.gal-sms .gal-text .wave span { background: currentColor; min-width: 1px; }\n.gal-sms .gal-text .voice button { font-size: 1em; padding: 3px; }\n.gal-sms .gal-text .card-detail { white-space: normal; }\n.gal-sms .gal-text .card-detail b { font-size: 1.08em; }\n.gal-sms .gal-text .card-icon { height: 1.7em; width: 1.7em; margin-inline-end: .35em; }\n.gal-sms .gal-text blockquote { margin: 0 0 .4em; padding-inline-start: .6em; border-inline-start: 2px solid currentColor; }\n.gal-sms.gal-without-avatar .gal-portrait-frame { display: none; }\n.gal-sms.gal-without-avatar .gal-box { max-width: 100%; }\n\n/* Measure dialogue padding from the painted rails, not the transparent\n   canvas. Keep nameplates above the frame and clear of the right flowers. */\n.gal-four-seasons .gal-box {\n  --rail-top: var(--season-rail-top-desktop);\n  --rail-bottom: var(--season-rail-bottom-desktop);\n  --flower-clear: var(--season-flower-clear-desktop);\n  --text-top: calc(var(--center-top-height) + 5px);\n  padding-block: var(--text-top) calc(var(--text-top) - var(--rail-top) + var(--rail-bottom));\n}\n.gal-four-seasons.gal-seasonal .gal-name {\n  top: calc(var(--rail-top) - 6px);\n  left: 12px;\n  right: auto;\n  transform: translateY(-100%);\n  min-width: min(70px, calc(100% - var(--flower-clear) - 24px));\n  max-width: calc(100% - var(--flower-clear) - 24px);\n  padding: 0 2px;\n  border-width: 4px 9px;\n  border-image-width: 4px 9px;\n  font-size: 12px;\n  line-height: 1.25;\n}\n.gal-dialogue.gal-four-seasons.gal-reverse .gal-box .gal-name {\n  left: auto;\n  right: calc(var(--flower-clear) + 8px);\n}\n/* The painted bands supply the shaped corners. The black fill starts\n   between them so it cannot show beyond the dragon frame. */\n.gal-scalable.gal-yakuza .gal-asset-surface::before {\n  inset: 3px 4px 5px;\n  clip-path: polygon(38px 0, calc(100% - 38px) 0, calc(100% - 21px) 5px,\n    calc(100% - 12px) 13px, calc(100% - 3px) 30px, 100% 40px,\n    100% calc(100% - 38px), calc(100% - 4px) calc(100% - 25px),\n    calc(100% - 15px) calc(100% - 12px), calc(100% - 28px) 100%,\n    28px 100%, 15px calc(100% - 12px), 4px calc(100% - 25px), 0 calc(100% - 38px),\n    0 40px, 3px 30px, 12px 13px, 21px 5px);\n}\n/* Sky wings: equal text clearance from the inner painted rails. */\n.gal-scalable.gal-skyWings .gal-box {\n  padding-block: calc(var(--art-top) + 4px) 18px;\n}\n@media (max-width: 600px) {\n  .gal-four-seasons .gal-box {\n    --rail-top: var(--season-rail-top-small);\n    --rail-bottom: var(--season-rail-bottom-small);\n    --flower-clear: var(--season-flower-clear-small);\n    --text-top: calc(var(--center-top-height) + 4px);\n  }\n  .gal-scalable.gal-yakuza .gal-asset-surface::before { inset: 2px 3px 4px; }\n  .gal-scalable.gal-skyWings .gal-box { padding-block: calc(var(--art-top) + 3px) 14px; }\n}\n.chat.spoken-bubble { background: transparent; padding: 0 7px; overflow: visible; }\n.chat.spoken-bubble .line { align-items: flex-end; }\n.chat.spoken-bubble .avatar { display: flex; overflow: hidden; }\n.chat.spoken-bubble .avatar img { object-fit: contain; }\n.chat.spoken-bubble .msg { white-space: pre-wrap; }\n.chat.spoken-bubble .name { overflow-wrap: anywhere; }\narticle.frame-notice { background: transparent; padding: 4px 0; }\n\n.gal-sms .gal-text .card-detail { display: inline-flex; flex-direction: column; vertical-align: middle; max-width: calc(100% - 2.4em); }\n.gal-sms .gal-text .voice .wave { flex: 1 1 auto; }\n.gal-sms .gal-text .voice .wave span { flex: 1 1 0; }\n.gal-sms .gal-text .trans[hidden] { display: none; }\n\n/* Match the portrait aperture in the dialogue and the crop editor. */\n.portrait-style-luna.gal-gilded-portrait:not(.gal-no-frame) > .pose-viewport,\n.luna-crop .pose-crop-frame {\n  inset: 0;\n  border-radius: 0;\n  clip-path: polygon(22% 12%, 78% 12%, 84% 19%, 84% 81%, 78% 88%, 22% 88%, 16% 81%, 16% 19%);\n}\n.portrait-style-luna.gal-gilded-portrait:not(.gal-no-frame) > .pose-raised,\n.luna-crop .pose-crop-frame.pose-raised {\n  clip-path: polygon(22% -25%, 78% -25%, 78% 12%, 84% 19%, 84% 81%, 78% 88%, 22% 88%, 16% 81%, 16% 19%, 22% 12%);\n}\n.portrait-style-luna.gal-headroom:not(.gal-no-frame)::after {\n  z-index: 3;\n  clip-path: polygon(0 0, 22% 0, 22% 12%, 78% 12%, 78% 0, 100% 0, 100% 100%, 0 100%);\n}\n.daylight-portrait.gal-gilded-portrait:not(.gal-no-frame) .pose-viewport > img.gal-portrait:not(.portrait-transparent),\n.daylight-crop .pose-crop-frame > img:not(.portrait-transparent) {\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  object-position: center top;\n}\n.daylight-portrait.gal-headroom:not(.gal-no-frame)::after {\n  z-index: 3;\n  clip-path: polygon(0 0, 15% 0, 15% 15%, 90% 8%, 90% 0, 100% 0, 100% 100%, 0 100%);\n}\n\n/* Match the upper and lower writing margins for these frames. */\n.gal-stationery:is(.gal-pinkcat, .gal-bluedog) .gal-box { padding-block: 24px; }\n.gal-ink-frame .gal-box { padding-block: 22px; }\n.gal-scalable.gal-jadeNoir .gal-box { padding: 58px 24px 27px 18px; }\n.gal-scalable.gal-inkPuppy .gal-box { padding: 51px 18px 27px; }\n\n/* Keep the speaker label clear of the right-hand artwork in both directions. */\n.gal-dialogue:is(.gal-pinkcat, .gal-bluedog, .gal-jadeNoir, .gal-blackTerminal, .gal-detective, .gal-inkPuppy, .gal-fantasyVellum) .gal-box .gal-name {\n  left: 12px;\n  right: auto;\n  top: -2px;\n  transform: translateY(-100%);\n  max-width: calc(100% - 24px);\n  white-space: normal;\n  overflow-wrap: anywhere;\n}\n.gal-dialogue:is(.gal-jadeNoir, .gal-detective) .gal-box .gal-name { top: 30px; }\n.gal-dialogue:is(.gal-blackTerminal, .gal-inkPuppy) .gal-box .gal-name { top: 20px; }\n.gal-dialogue.gal-fantasyVellum .gal-box .gal-name { top: 3px; }\n.gal-stationery:is(.gal-pinkcat, .gal-bluedog) .gal-name {\n  padding: 1px 2px;\n  border: solid transparent;\n  border-width: 4px 35px 4px 10px;\n  border-image-source: var(--name-art);\n  border-image-slice: 25 120 25 35 fill;\n  border-image-width: 4px 35px 4px 10px;\n  background: none;\n  min-width: 90px;\n}\n.gal-stationery:is(.gal-pinkcat, .gal-bluedog) .gal-box {\n  --stationery-art-width: 320px;\n}\n.gal-stationery:is(.gal-pinkcat, .gal-bluedog) .stationery-corner {\n  width: min(23%, 70px);\n  height: 27px;\n}\n.gal-stationery:is(.gal-pinkcat, .gal-bluedog) :is(.corner-bl, .corner-br) { height: 20px; }\n.gal-stationery:is(.gal-pinkcat, .gal-bluedog) .stationery-corner {\n  --fade-x: linear-gradient(to right, #000 78%, transparent);\n  --fade-y: linear-gradient(to bottom, #000 80%, transparent);\n  mask-image: var(--fade-x), var(--fade-y);\n  mask-composite: intersect;\n}\n.gal-stationery:is(.gal-pinkcat, .gal-bluedog) :is(.corner-tr, .corner-br) {\n  --fade-x: linear-gradient(to left, #000 78%, transparent);\n}\n.gal-stationery:is(.gal-pinkcat, .gal-bluedog) :is(.corner-bl, .corner-br) {\n  --fade-y: linear-gradient(to top, #000 80%, transparent);\n}\n.gal-stationery.gal-bluedog .gal-asset-surface::before {\n  background:\n    repeating-conic-gradient(#9ac9e3 0 25%, #e1f0f7 0 50%) left bottom / 16px 10px repeat-x,\n    #f7e9dc var(--paper-art) repeat;\n  background-size: 16px 10px, 128px 128px;\n  background-position: left bottom, left top;\n}\n\n/* Restore the illustrated Western frame, including its fixed-size corners. */\n.gal-dialogue.gal-fantasyVellum .gal-box { padding: 44px 22px 40px 24px; }\n.gal-dialogue.gal-fantasyVellum .gal-asset-surface::after {\n  border-image-slice: 125 130 85 205;\n  border-image-width: 44px 46px 30px 72px;\n}\n.gal-dialogue.gal-fantasyVellum .gal-asset-surface::before { inset: 6px; }\n\n/* Dark glass with a restrained row of city lights above the writing area. */\n.gal-metropolitanNight .gal-box {\n  flex: 1;\n  padding: 20px 18px;\n  color: #e5edf1;\n  border: 1px solid #66808c;\n  border-radius: 5px;\n  background: linear-gradient(135deg, #253944, #16242e 55%, #21323b);\n  box-shadow: inset 0 0 0 2px #90a9b225, 0 3px 8px #12202a35;\n}\n.gal-metropolitanNight .gal-box::after {\n  content: '';\n  position: absolute;\n  right: 10px;\n  top: 4px;\n  width: 64px;\n  height: 5px;\n  background: repeating-linear-gradient(90deg, #aecbd2 0 3px, transparent 3px 8px, #c3a373 8px 10px, transparent 10px 15px);\n  opacity: .65;\n  pointer-events: none;\n}\n.gal-metropolitanNight .gal-name {\n  top: -15px;\n  left: 12px;\n  right: auto;\n  padding: 4px 12px;\n  color: #e9f2f4;\n  background: #304653;\n  border: 1px solid #78939f;\n  border-radius: 3px;\n}\n.portrait-style-metropolitanNight:not(.gal-no-frame) {\n  border: 2px solid #78939f;\n  border-radius: 8px;\n  background: #253944;\n}\n\n/* Light daytime frame. */\n.gal-frostedGlass .gal-box {\n  flex: 1;\n  padding: 16px 18px;\n  color: #27343a;\n  background: rgba(241, 246, 247, .82);\n  border: 1px solid rgba(151, 168, 174, .8);\n  border-radius: 9px;\n  box-shadow: 0 2px 8px #22313a1c, inset 0 1px 0 #ffffff80;\n  -webkit-backdrop-filter: blur(12px);\n  backdrop-filter: blur(12px);\n}\n.gal-frostedGlass .gal-name {\n  top: -13px;\n  left: 12px;\n  right: auto;\n  padding: 3px 10px;\n  color: #35454c;\n  background: #e4eaed;\n  border: 1px solid #b6c3c9;\n  border-radius: 6px;\n  font-size: 13px;\n  font-weight: 600;\n}\n.portrait-style-frostedGlass:not(.gal-no-frame) {\n  background: #e4eaed;\n  border: 2px solid #b6c3c9;\n}\n\n/* Translucent glass samples the content behind the frame. */\n.gal-glassVeil .gal-box {\n  flex: 1;\n  padding: 16px 18px;\n  color: inherit;\n  background: transparent;\n  border: 0;\n  box-shadow: none;\n  isolation: isolate;\n}\n.gal-glassVeil .gal-box::before {\n  content: '';\n  position: absolute;\n  inset: 0;\n  z-index: 0;\n  pointer-events: none;\n  background: rgba(224, 235, 242, .06);\n  border: 1px solid rgba(170, 192, 203, .38);\n  border-radius: 9px;\n  box-shadow: 0 2px 6px #172a3814, inset 0 1px 0 #ffffff30;\n  -webkit-backdrop-filter: blur(4px);\n  backdrop-filter: blur(4px);\n}\n.gal-glassVeil .gal-text { position: relative; z-index: 1; color: inherit; }\n.gal-dialogue .gal-box > .gal-name { z-index: 10; }\n.gal-glassVeil .gal-name {\n  top: -13px;\n  left: 12px;\n  right: auto;\n  padding: 3px 10px;\n  color: inherit;\n  background: rgba(224, 235, 242, .12);\n  border: 1px solid rgba(170, 192, 203, .45);\n  border-radius: 6px;\n  font-size: 13px;\n  font-weight: 600;\n}\n.portrait-style-glassVeil:not(.gal-no-frame) {\n  background: rgba(224, 235, 242, .06);\n  border: 2px solid rgba(170, 192, 203, .38);\n}\n\n/* Raised portraits may cross the top rim. The other three rims stay in front. */\n.portrait-style-metropolitanNight { --css-portrait-rim: #78939f; --css-portrait-radius: 8px; }\n.portrait-style-frostedGlass { --css-portrait-rim: #b6c3c9; --css-portrait-radius: 6px; }\n.portrait-style-glassVeil { --css-portrait-rim: rgba(170, 192, 203, .38); --css-portrait-radius: 6px; }\n.gal-portrait-frame:is(.portrait-style-metropolitanNight, .portrait-style-frostedGlass, .portrait-style-glassVeil):not(.gal-no-frame) > .pose-viewport,\n.pose-crop-frame.css-portrait-crop {\n  border-radius: var(--css-portrait-radius);\n}\n.pose-crop-frame.css-portrait-crop {\n  border: 2px solid var(--css-portrait-rim);\n  background: transparent;\n}\n.gal-portrait-frame.gal-headroom:is(.portrait-style-metropolitanNight, .portrait-style-frostedGlass, .portrait-style-glassVeil):not(.gal-no-frame) > .pose-raised,\n.pose-crop-frame.css-portrait-crop.pose-raised {\n  border-radius: 0;\n  clip-path: inset(-25% 0 0 round 0 0 var(--css-portrait-radius) var(--css-portrait-radius));\n}\n.gal-portrait-frame.gal-headroom:is(.portrait-style-metropolitanNight, .portrait-style-frostedGlass, .portrait-style-glassVeil):not(.gal-no-frame)::after,\n.pose-crop-frame.css-portrait-crop.pose-raised::after {\n  content: '';\n  position: absolute;\n  inset: -2px;\n  border: 2px solid var(--css-portrait-rim);\n  border-radius: var(--css-portrait-radius);\n  clip-path: inset(20% 0 0);\n  z-index: 3;\n  pointer-events: none;\n}\n\n/* The shared artwork overlay protects side and bottom ornaments during overflow. */\n:where(.gal-headroom.gal-gilded-portrait):not(.gal-no-frame)::before,\n:where(.crop-art-holder:has(.pose-raised))::before {\n  content: '';\n  position: absolute;\n  inset: 0;\n  background: var(--portrait-art) center / contain no-repeat;\n  z-index: 1;\n  pointer-events: none;\n}\n:where(.gal-headroom.gal-gilded-portrait):not(.gal-no-frame)::after,\n:where(.crop-art-holder:has(.pose-raised)) .crop-decoration {\n  z-index: 3;\n  clip-path: polygon(0 0, 20% 0, 20% 15%, 80% 15%, 80% 0, 100% 0, 100% 100%, 0 100%);\n}\n\n/* Original SMS fantasy theme: reuse the parchment tile without CSS flowers. */\n.chat.fantasy:not(.custom) .msg {\n  background: linear-gradient(#f5dfb536, #f5dfb536),\n    #f3e1be url('https://raw.githubusercontent.com/konggirljin/sillytavern-ws-textbeautifier/main/assets/dialogue-v1/fantasy-paper.png') repeat;\n  background-size: auto, 128px 128px;\n  border: 1px solid #a67d46;\n  outline: none;\n  border-radius: 6px;\n  box-shadow: inset 0 0 9px #93602c26, 0 2px 4px #4d2f1620;\n  color: #492907;\n}\n.chat.fantasy:not(.custom) .right .msg {\n  background-color: #ecd5ad;\n}\n.chat.fantasy:not(.custom) .msg::before,\n.chat.fantasy:not(.custom) .msg::after { content: none; }\n\n@media (max-width: 600px) {\n  .gal-stationery:is(.gal-pinkcat, .gal-bluedog) .gal-box { padding-block: 18px; }\n  .gal-ink-frame .gal-box { padding-block: 18px; }\n  .gal-scalable.gal-jadeNoir .gal-box { padding: 42px 16px 20px 12px; }\n  .gal-scalable.gal-inkPuppy .gal-box { padding: 37px 12px 20px; }\n  .gal-dialogue.gal-fantasyVellum .gal-box { padding: 34px 16px 32px 18px; }\n  .gal-dialogue.gal-fantasyVellum .gal-asset-surface::after {\n    border-image-width: 34px 34px 23px 55px;\n  }\n  .gal-dialogue:is(.gal-jadeNoir, .gal-detective) .gal-box .gal-name { top: 22px; }\n  .gal-dialogue:is(.gal-blackTerminal, .gal-inkPuppy) .gal-box .gal-name { top: 14px; }\n}\n";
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
const seasonalAsset = (name) => 'https://raw.githubusercontent.com/konggirljin/sillytavern-ws-textbeautifier/main/assets/dialogue-v2/' + name + '.png';
function seasonal(name, settings) {
    const widths = { vampire: 260, devil: 220, spring: 80, summer: 85, autumn: 85, winter: 85 };
    return { ...settings, frame: seasonalAsset(name + '-frame'), name: seasonalAsset(name + '-name'),
        portrait: seasonalAsset(name + (name === 'vampire' ? '-portrait-v2' : '-portrait')), paper: '', centerTop: seasonalAsset(name + '-top'),
        centerBottom: seasonalAsset(name + '-bottom'), centerWidth: widths[name], fixedCorners: name === 'vampire' || name === 'devil' };
}
// Slices are source pixels, ordered top, right, bottom, left.
// Paper insets are measured at 35% artwork scale.
const scalableArt = {
    vampire: { ...seasonal('vampire', {
            fill: '#eee1d1', textInk: '#39232e', nameInk: '#f8e6eb',
            slice: [115, 150, 105, 150], paperInset: [11, 5, 13, 3],
            portraitInset: [18, 16, 15, 16], roundPortrait: true, scale: 0.28, smallScale: 0.22,
        }), paper: dialogueAssets.paper },
    devil: seasonal('devil', {
        fill: '#510d18', textInk: '#f8e6d6', nameInk: '#ffe9c9',
        slice: [150, 125, 135, 125], paperInset: [19, 11, 12, 11],
        portraitInset: [24, 23, 23, 23], roundPortrait: true, scale: 0.27, smallScale: 0.21,
    }),
    spring: seasonal('spring', {
        fill: '#f7e8e2', textInk: '#493a36', nameInk: '#65423d',
        slice: [205, 300, 110, 150], paperInset: [18, 5, 7, 4],
        portraitInset: [7, 6, 10, 9], scale: 0.23, smallScale: 0.18,
    }),
    summer: seasonal('summer', {
        fill: '#e4f1e8', textInk: '#304941', nameInk: '#36584d',
        slice: [170, 225, 85, 125], paperInset: [10, 5, 7, 5],
        portraitInset: [12, 12, 12, 12], roundPortrait: true, scale: 0.25, smallScale: 0.19,
    }),
    autumn: seasonal('autumn', {
        fill: '#f5e5c8', textInk: '#51392b', nameInk: '#65432a',
        slice: [125, 215, 105, 120], paperInset: [11, 6, 8, 5],
        portraitInset: [10, 10, 10, 10], roundPortrait: true, scale: 0.27, smallScale: 0.21,
    }),
    winter: seasonal('winter', {
        fill: '#e8eff5', textInk: '#34475b', nameInk: '#344c68',
        slice: [200, 350, 115, 140], paperInset: [11, 5, 8, 5],
        portraitInset: [8, 7, 11, 7], scale: 0.23, smallScale: 0.18,
    }),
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
        portrait: image('0KSPeERrariGHNMm'), paper: '', fill: '#e1e5e3', textInk: '#26342b',
        slice: [95, 215, 35, 30], paperInset: [30, 9, 11, 8],
        portraitInset: [6, 6, 6, 6], nameInk: '#b9f38a',
    },
};
function getScalableArt(key) {
    return Object.hasOwn(scalableArt, key) ? scalableArt[key] : undefined;
}
function applyScalableArt(box, art) {
    const css = box.style;
    // Inner edges of the painted horizontal rails, measured in source pixels.
    const seasons = {
        spring: [80, 28], summer: [57, 49], autumn: [46, 33], winter: [48, 18],
    };
    const season = Object.keys(seasons).find(key => scalableArt[key] === art);
    if (season) {
        for (const [label, factor] of [['desktop', art.scale ?? 0.35], ['small', art.smallScale ?? 0.25]]) {
            css.setProperty('--season-rail-top-' + label, Math.round(seasons[season][0] * factor) + 'px');
            css.setProperty('--season-rail-bottom-' + label, Math.round(seasons[season][1] * factor) + 'px');
            css.setProperty('--season-flower-clear-' + label, Math.round(art.slice[1] * factor) + 'px');
        }
    }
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
    if (art.centerTop && art.centerBottom && art.centerWidth) {
        css.setProperty('--center-top-art', 'url("' + art.centerTop + '")');
        css.setProperty('--center-bottom-art', 'url("' + art.centerBottom + '")');
        for (const [label, factor] of [['desktop', scale], ['small', smallScale]]) {
            css.setProperty('--center-width-' + label, Math.round(art.centerWidth * factor) + 'px');
            css.setProperty('--center-top-' + label, Math.round(art.slice[0] * factor) + 'px');
            css.setProperty('--center-bottom-' + label, Math.round(art.slice[2] * factor) + 'px');
        }
    }
    if (art.fixedCorners) {
        const name = art === scalableArt.vampire ? 'vampire' : 'devil';
        for (const corner of ['tl', 'tr', 'bl', 'br']) {
            css.setProperty('--corner-' + corner, 'url("' + seasonalAsset(name + '-' + corner) + '")');
        }
        for (const [label, factor] of [['desktop', scale], ['small', smallScale]]) {
            css.setProperty('--corner-left-' + label, Math.round(art.slice[3] * factor) + 'px');
            css.setProperty('--corner-right-' + label, Math.round(art.slice[1] * factor) + 'px');
        }
        if (art === scalableArt.devil) {
            for (const part of ['top-left', 'top-right', 'bottom-left', 'bottom-right'])
                css.setProperty('--ribbon-' + part, 'url("' + seasonalAsset('devil-' + part) + '")');
        }
    }
}
function portraitInset(art) {
    return art.portraitInset.map(n => n + '%').join(' ');
}
/** Browser-local image storage. Existing inline images stay intact until a write succeeds. */
const bubbleImagePrefix = 'bubble-image:';
const bubbleImageDbName = 'wen-zhong-bubbles-images';
const bubbleImageStore = 'images';
function openBubbleImageDb(factory = indexedDB) {
    return new Promise((resolve, reject) => {
        const request = factory.open(bubbleImageDbName, 1);
        request.onupgradeneeded = () => {
            if (!request.result.objectStoreNames.contains(bubbleImageStore))
                request.result.createObjectStore(bubbleImageStore);
        };
        request.onerror = () => reject(request.error || new Error('圖片資料庫無法開啟'));
        request.onblocked = () => reject(new Error('圖片資料庫被其他分頁阻擋'));
        request.onsuccess = () => resolve(request.result);
    });
}
async function putBubbleImage(db, blob) {
    const bytes = new Uint8Array(16);
    globalThis.crypto.getRandomValues(bytes);
    const id = Array.from(bytes, x => x.toString(16).padStart(2, '0')).join('');
    await new Promise((resolve, reject) => {
        const tx = db.transaction(bubbleImageStore, 'readwrite');
        tx.objectStore(bubbleImageStore).add(blob, id);
        tx.oncomplete = () => resolve();
        tx.onabort = tx.onerror = () => reject(tx.error || new Error('圖片儲存失敗'));
    });
    return bubbleImagePrefix + id;
}
async function getBubbleImage(db, reference) {
    if (!reference.startsWith(bubbleImagePrefix))
        throw new Error('無效的圖片參照');
    return new Promise((resolve, reject) => {
        const tx = db.transaction(bubbleImageStore, 'readonly');
        const request = tx.objectStore(bubbleImageStore).get(reference.slice(bubbleImagePrefix.length));
        request.onsuccess = () => request.result && typeof request.result.arrayBuffer === 'function' ? resolve(request.result) : reject(new Error('找不到圖片'));
        request.onerror = () => reject(request.error || new Error('圖片讀取失敗'));
        tx.onabort = () => reject(tx.error || new Error('圖片讀取失敗'));
    });
}
async function bubbleDataUrlToBlob(data) {
    if (!/^data:image\/(png|jpeg|webp|gif);base64,/i.test(data))
        throw new Error('不支援的圖片格式');
    const response = await fetch(data);
    if (!response.ok)
        throw new Error('圖片讀取失敗');
    return response.blob();
}
function bubbleImageFields(contacts) {
    return contacts.flatMap(contact => [
        { get: () => contact.pic, set: (value) => { contact.pic = value; } },
        ...(contact.portraits || []).map(portrait => ({ get: () => portrait.src, set: (value) => { portrait.src = value; } })),
    ]);
}
function bubbleBlobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => typeof reader.result === 'string' ? resolve(reader.result) : reject(new Error('圖片讀取失敗'));
        reader.onerror = () => reject(reader.error || new Error('圖片讀取失敗'));
        reader.readAsDataURL(blob);
    });
}
/** Work on a clone, so an interrupted write cannot remove the old image. */
async function compactBubbleContacts(db, contacts, cache) {
    const copy = JSON.parse(JSON.stringify(contacts));
    for (const field of bubbleImageFields(copy)) {
        const value = field.get();
        if (!/^data:image\//i.test(value))
            continue;
        let reference = cache.get(value);
        if (!reference) {
            reference = await putBubbleImage(db, await bubbleDataUrlToBlob(value));
            cache.set(value, reference);
        }
        field.set(reference);
    }
    return copy;
}
/** Return portable contacts, and retain the original reference when reading fails. */
async function expandBubbleContacts(db, contacts, cache) {
    const copy = JSON.parse(JSON.stringify(contacts));
    const resolved = new Map();
    for (const field of bubbleImageFields(copy)) {
        const reference = field.get();
        if (!reference.startsWith(bubbleImagePrefix))
            continue;
        let value = resolved.get(reference);
        if (!value) {
            value = await bubbleBlobToDataUrl(await getBubbleImage(db, reference));
            resolved.set(reference, value);
            cache.set(value, reference);
        }
        field.set(value);
    }
    return copy;
}
const VERSION = '0.34.61';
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
    gap: 8,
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
    sans: '跟隨正文',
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
    fantasy: '<path d="M4 34 L15 23 L21 28 L31 17 L45 34 M2 37 H46 M10 32 L15 27 L19 31 M25 26 L31 21 L36 27" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M17 23 V13 L21 9 L25 13 V23 M15 14 L21 6 L27 14 M20 22 V17 H23 V22" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M33 3 L34 7 L38 8 L34 9 L33 13 L32 9 L28 8 L32 7Z"/>',
    gufeng: '<path d="M5 39 Q16 23 32 3 M12 38 Q25 28 41 18 M16 25 L12 15 M23 17 L31 17 M20 32 L26 32" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M15 19 Q5 16 4 7 Q14 10 15 19Z M23 15 Q24 5 34 2 Q32 12 23 15Z M27 13 Q36 8 44 11 Q37 17 27 13Z M17 24 Q9 24 3 19 Q12 18 17 24Z M27 27 Q31 19 39 18 Q35 26 27 27Z M30 27 Q40 26 45 31 Q36 32 30 27Z"/>',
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
    smsFrame: '',
    customCSS: '',
    autoUpdate: true,
    promptInjectionEnabled: true,
    smsEnabled: true,
    individualFrames: false,
    exportAll: false,
    dialogueStyle: 'daylightPaper',
    dialogueBase: 'daylightPaper',
    dialogueEnabled: false,
    dialogueCustom: false,
    dialogueSize: 16,
    dialogueGap: 14,
    dialogueCurve: 8,
    dialogueFont: 'sans',
    dialogueFontOverride: false,
    smsFontChoice: 'sans',
    smsFontFamily: '',
    smsFontChosen: false,
    dialogueFontChoice: 'sans',
    dialogueFontFamily: '',
    dialogueFontChosen: false,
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
    dialoguePortraitStyle: 'auto',
    textLanguage: 'zh-Hans',
    textLanguageCustom: '',
    avatarShape: 'circle',
    customBase: 5,
    customThemes: [],
    activeTheme: -1,
    activePlan: '',
    plans: [],
    gap: 8,
    gapDefaultRevision: 1,
    lang: 'zh-Hans',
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
const themes = ['WhatsApp', 'iMessage', 'WeChat', 'Instagram', 'Novel', 'Custom', '羊皮紙氣泡', '古風'];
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
    line = line.replace(/^(\s*\[\[)(wx|wechat|ig|ig|instagram|insta)(?=\|)/i, (_, prefix, code) => prefix + (/^i/i.test(code) ? 'ins' : 'wc'));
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
function expressionsFor(contact) {
    return contact?.usePortraits === true;
}
function dialogueEntries(settings, contacts) {
    return contacts.filter(c => dialogueFor(settings, c) && c.name.trim()).map(c => {
        const codes = expressionsFor(c) ? (c.portraits || []).map(p => p.code).filter(Boolean) : [];
        return c.name.trim() + (codes.length ? ': ' + codes.join(', ') : '');
    });
}
function dialoguePortrait(enabled, contact, code) {
    if (!enabled || !contact || !code)
        return undefined;
    return contact.portraits?.find(portrait => norm(portrait.code) === norm(code));
}
const dialogueOptions = [
    ['daylightPaper', '日光箋', '#f1dfce', '#554338'],
    ['crimson', '黑紅鎏金', '#242024', '#a72038'],
    ['sapphire', '白藍金', '#f3eae1', '#2454b1'],
    ['music', '音樂黑膠', '#f4e6d9', '#722638'],
    ['yakuza', '赤龍紋', '#19171a', '#a72038'],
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
    ['vampire', 'Only Fang', '#f0e3e8', '#792a42'],
    ['devil', '你所熟知的魔鬼', '#510d18', '#ae6532'],
    ['spring', '春櫻初綻', '#f7e8e2', '#d795a1'],
    ['summer', '夏荷浮香', '#e4f1e8', '#80ad99'],
    ['autumn', '秋楓聽風', '#f5e5c8', '#a75c32'],
    ['winter', '冬雪藏月', '#e8eff5', '#8199b3'],
    ['fantasyVellum', '西幻鎏金', '#fff1cd', '#95642f'],
    ['metropolitanNight', '通用（黑夜）', '#182631', '#7696a6'],
    ['frostedGlass', '通用（白天）', '#edf1f2', '#b7c3c7'],
    ['glassVeil', '霧玻璃', '#dce8ee', '#a5b8c1'],
    ['gufengInk', '古風水墨', '#f5eddd', '#34342f'],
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
        dialogueBase: currentFrame(theme.base),
        dialogueAvatarShape: theme.avatarShape ?? 'circle',
        dialoguePortraitSize: theme.portrait?.size ?? 76,
        dialoguePortraitFrame: theme.portrait?.frame === 'none' ? 'none' : 'auto',
        dialoguePortraitStyle: validPortraitStyle(theme.portrait?.style),
        dialogueBubbleColor: theme.data.incoming,
        dialogueTextColor: theme.data.leftInk,
        dialogueBorderColor: theme.data.edge,
        dialogueBorderWidth: theme.data.stroke,
        dialogueCurve: theme.data.curve,
        dialogueSize: theme.data.size,
        dialogueGap: theme.data.gap,
        dialogueFont: theme.data.font,
        dialogueFontOverride: theme.data.font !== 'sans' && theme.data.font !== 'serif',
    };
}
// Keep the existing numeric SMS ids and dialogue ids in saved configurations.
const FRAME_THEME = themes.length;
const platformClasses = ['wa', 'im', 'wc', 'ig', 'novel', 'custom', 'fantasy', 'gufeng'];
const bubbleOptions = themes.flatMap((name, i) => {
    const colors = palettes[i];
    return colors ? [['sms:' + i, name, ...colors]] : [];
});
const sharedOptions = [...bubbleOptions, ...dialogueOptions];
const themeGroups = [
    { name: '日常', ids: ['sms:0', 'sms:1', 'sms:2', 'sms:3', 'sms:4', 'daylightPaper', 'metropolitanNight', 'frostedGlass', 'glassVeil', 'music', 'pinkcat', 'bluedog', 'school', 'inkPuppy', 'blackTerminal', 'oceanFish', 'skyWings'] },
    { name: '歐美', ids: ['sms:6', 'crimson', 'sapphire', 'chariot', 'luna', 'detective', 'fantasyVellum', 'vampire', 'devil'] },
    { name: '古風', ids: ['sms:7', 'yakuza', 'warmwano', 'jadeNoir', 'swordsman', 'pearLetter', 'gufengInk', 'spring', 'summer', 'autumn', 'winter'] },
].map(({ name, ids }) => ({ name, items: sharedOptions.filter(([id]) => ids.includes(id)) }));
function frameSettings(settings, choice) {
    if (choice.startsWith('saved:')) {
        const theme = settings.dialogueThemes.find(item => norm(item.name) === choice.slice(6));
        if (theme)
            return { ...settings, ...dialogueSettings(theme) };
        return settings;
    }
    const style = currentFrame(choice);
    if (!dialogueOptions.some(([id]) => id === style))
        return settings;
    return { ...settings, dialogueStyle: style, dialogueBase: style, dialogueCustom: false, dialogueCSS: '',
        dialogueFontOverride: false, dialoguePortraitSize: defaults.dialoguePortraitSize,
        dialoguePortraitFrame: defaults.dialoguePortraitFrame, dialoguePortraitStyle: defaults.dialoguePortraitStyle };
}
function currentFrame(choice) {
    return !choice || ['galgame', 'modern', 'comic'].includes(choice) ? 'daylightPaper' : choice;
}
function validPortraitStyle(value) {
    return value === 'none' || dialogueOptions.some(([id]) => id === value) ? value : 'auto';
}
function isBubble(choice) {
    return choice.startsWith('sms:') || choice.startsWith('bubble:');
}
function smsSettings(settings, choice) {
    const item = settings.customThemes.find(t => 'bubble:' + norm(t.name) === choice);
    if (item)
        return { ...settings, ...item.data, theme: 5, customBase: item.base ?? 5,
            customCSS: item.css, avatarShape: item.avatarShape ?? 'circle' };
    const index = bubbleOptions.find(([id]) => id === choice);
    return { ...settings, theme: index ? Number(index[0].slice(4)) : 0, customCSS: '' };
}
function forSpeaker(settings, owner) {
    const choice = owner?.frameChoice;
    if (!settings.individualFrames || !choice)
        return settings;
    if (isBubble(choice))
        return { ...settings, dialogueStyle: choice };
    return frameSettings(settings, choice);
}
$(async () => {
    const doc = window.parent.document, api = window.parent.quickReplyApi;
    const vars = { type: 'script', script_id: getScriptId() };
    const storedRaw = getVariables(vars).bubbles;
    const imageCache = new Map();
    let imageDb;
    let stored = storedRaw;
    try {
        imageDb = await openBubbleImageDb();
        if (storedRaw?.contacts) {
            stored = { ...storedRaw, contacts: await expandBubbleContacts(imageDb, storedRaw.contacts, imageCache) };
            if (!storedRaw.exportAll) {
                try {
                    const contacts = await compactBubbleContacts(imageDb, stored.contacts, imageCache);
                    const current = getVariables(vars);
                    if (JSON.stringify(current.bubbles) === JSON.stringify(storedRaw))
                        replaceVariables({ ...current, bubbles: { ...storedRaw, contacts } }, vars);
                }
                catch (error) {
                    console.warn('文中氣泡：圖片搬遷失敗，保留原資料', error);
                    toastr.warning('圖片搬遷未完成，原有圖片已保留。');
                }
            }
        }
    }
    catch (error) {
        if (storedRaw?.contacts?.some(c => c.pic?.startsWith(bubbleImagePrefix) || c.portraits?.some(p => p.src.startsWith(bubbleImagePrefix)))) {
            toastr.error('無法讀取本機圖片，請確認瀏覽器儲存空間可用後重新載入。原設定未被修改。');
            console.error('文中氣泡：圖片讀取失敗', error);
            return;
        }
        console.warn('文中氣泡：圖片資料庫不可用，保留原有儲存方式', error);
        imageDb = undefined;
    }
    const { dialogueExpressions: legacyExpressions, ...storedSettings } = stored || {};
    let s = {
        ...defaults,
        ...storedSettings,
        gap: storedRaw?.gapDefaultRevision === undefined && storedRaw?.gap === 6 ? 8 : storedRaw?.gap ?? defaults.gap,
        gapDefaultRevision: 1,
        dialogueStyle: stored?.dialogueStyle === 'fantasy' ? 'fantasyVellum' : stored?.dialogueStyle === 'gufeng' ? 'gufengInk' : currentFrame(stored?.dialogueStyle),
        dialogueBase: currentFrame(stored?.dialogueBase),
        dialogueThemes: (stored?.dialogueThemes ?? []).map(theme => ({ ...theme, base: currentFrame(theme.base) })),
        dialogueEnabled: stored?.dialogueEnabled ?? !!stored?.contacts?.some(c => c.usePortraits),
        contacts: (stored?.contacts ?? []).map(c => ({
            ...c,
            ...(legacyExpressions && c.usePortraits === undefined ? { usePortraits: true } : {}),
            ...(c.frameChoice && !isBubble(c.frameChoice) ? { frameChoice: currentFrame(c.frameChoice) } : {}),
        })),
        promptInjectionEnabled: stored?.promptInjectionEnabled ?? true,
        smsEnabled: stored?.smsEnabled ?? true,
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
    const stPortrait = (name, isUser = false) => {
        try {
            return (isUser || norm(name) === norm(SillyTavern.name1 || 'User')
                ? getPersonaAvatarPath('current')
                : getCharAvatarPath(norm(name) === norm(SillyTavern.name2 || 'Char') ? 'current' : name)) || '';
        }
        catch {
            return '';
        }
    };
    const contactPortrait = (c) => c.pic || stPortrait(c.name, c.user);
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
        const user = SillyTavern.name1 || 'User', char = SillyTavern.name2 || 'Char';
        const key = norm(raw.replace(/^\{\{\s*(user|char)\s*\}\}$/i, (_, role) => role.toLowerCase() === 'user' ? user : char));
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
        const pic = c?.pic || stPortrait(name, me);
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
        if (settings.dialogueEnabled) {
            const seen = new Set();
            for (const raw of [SillyTavern.name2, SillyTavern.name1]) {
                const name = raw?.trim();
                if (!name || seen.has(norm(name)))
                    continue;
                seen.add(norm(name));
                // An existing contact controls its own dialogue setting, including "off".
                if (person(name).contact)
                    continue;
                entries.push(name);
            }
        }
        const language = settings.textLanguageCustom.trim().slice(0, 40);
        const textLanguageRules = {
            story: '所有{{text}}信息跟随正文语言发送，不受双语对白影响。（除非是双语对白那个选项！）',
            zh: '所有{{text}}信息以中文发送，不受双语对白影响。（除非是双语对白那个选项！）',
            'zh-Hans': '所有{{text}}信息以简体中文发送，不受双语对白影响。',
            yue: '所有{{text}}信息以粤语发送，不受双语对白影响。（除非是双语对白那个选项！）',
            en: '所有{{text}}信息以英文发送，不受双语对白影响。（除非是双语对白那个选项！）',
            ja: '所有{{text}}信息以日文发送，不受双语对白影响。（除非是双语对白那个选项！）',
            ko: '所有{{text}}信息以韩文发送，不受双语对白影响。（除非是双语对白那个选项！）',
            bilingual: '所有{{text}}信息使用双语发送。',
            custom: language ? '所有{{text}}信息以' + language + '发送，不受双语对白影响。（除非是双语对白那个选项！）' : '',
        };
        const prompts = settings.smsEnabled ? [
            { id: promptIds[0], position: 'in_chat', depth: 4, role: 'system', content: standardTextPrompt },
        ] : [];
        const textRule = textLanguageRules[settings.textLanguage] || '';
        if (settings.smsEnabled && textRule)
            prompts.push({ id: promptIds[1], position: 'in_chat', depth: 4, role: 'system', content: textRule });
        if (entries.length) {
            prompts.push({
                id: promptIds[2],
                position: 'in_chat',
                depth: 4,
                role: 'system',
                content: '<specialdialogueformatting>\n以下特殊角色的對白須使用特殊格式，每句台詞獨立一行。\n基本格式：\n[[角色名字]]: 台詞\n若角色有提供表情代碼，可在需要切換表情時使用：\n[[角色名字|表情代碼]]: 台詞\n下列特殊角色都須使用特殊格式。沒有表情代碼的角色只寫名字。旁白及其他角色的對白照常書寫。' +
                    (settings.smsEnabled ? '網絡訊息繼續使用 [[text|發言者名字]]: 訊息。' : '網絡訊息照常書寫。') + '\n\n特殊角色&可用表情代碼（如有）：\n' +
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
    function bindMedia(art) {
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
    function isDialogueRow(row) {
        const speaker = person(row.who);
        return !!row.dialogue || !!row.pose || !!(row.bare && (speaker.contact ||
            (s.dialogueEnabled && [SillyTavern.name1, SillyTavern.name2].some(n => n && norm(n) === norm(speaker.name)))));
    }
    function render(root, rows) {
        const shared = s;
        const host = root.host;
        if (!host.style.getPropertyValue('--story-font')) {
            const story = doc.querySelector('#chat .mes_text');
            const family = story && doc.defaultView?.getComputedStyle(story).fontFamily;
            if (family)
                host.style.setProperty('--story-font', family);
        }
        const styles = new Map();
        const smsArt = shared.theme === FRAME_THEME ? frameSettings(shared, shared.smsFrame) : shared;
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
        loadFont(s.smsFontChoice);
        loadFont(s.dialogueFontChoice);
        loadFont(s.font);
        if (s.dialogueFontOverride)
            loadFont(s.dialogueFont);
        root.querySelector('style[data-extra]')?.remove();
        function chosenFont(dialogue, settings) {
            const choice = dialogue ? settings.dialogueFontChoice : settings.smsFontChoice;
            const family = dialogue ? settings.dialogueFontFamily : settings.smsFontFamily;
            if (choice === 'custom') {
                const value = String(family || '').trim();
                if (value && value.length <= 200 && !/[;{}<>]|(?:url|var)\s*\(/i.test(value) &&
                    (!doc.defaultView?.CSS?.supports || doc.defaultView.CSS.supports('font-family', value)))
                    return value;
                return 'var(--story-font, inherit)';
            }
            if (choice !== 'sans' && choice in fonts)
                return fonts[choice];
            if (dialogue ? settings.dialogueFontChosen : settings.smsFontChosen)
                return 'var(--story-font, inherit)';
            if (dialogue && settings.dialogueFontOverride && settings.dialogueFont in fonts && settings.dialogueFont !== 'sans')
                return fonts[settings.dialogueFont];
            if (!dialogue && settings.font !== 'sans' && settings.font in fonts)
                return fonts[settings.font];
            return 'var(--story-font, inherit)';
        }
        function styleBubble(art, rules) {
            if (!rules)
                return;
            const key = 'sms:' + rules;
            let token = styles.get(key);
            if (!token) {
                token = 'bubble-' + styles.size;
                styles.set(key, token);
                const extra = doc.createElement('style');
                extra.dataset.galExtra = '';
                extra.textContent = customRules(rules).replaceAll('article.custom ', 'article.custom.' + token + ' ');
                root.append(extra);
            }
            art.classList.add(token);
        }
        root.querySelectorAll('style[data-gal-extra]').forEach(node => node.remove());
        function styleDialogue(art, settings) {
            if (settings.dialogueFontOverride)
                loadFont(settings.dialogueFont);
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
        root.querySelectorAll('article,.gal-plain').forEach(x => x.remove());
        let last = '', theme = s.theme, time = '';
        let pos = 0;
        for (const row of rows) {
            const { theme: t, who, body } = row;
            const speaker = person(who);
            const formatted = isDialogueRow(row);
            const key = norm(who);
            if (formatted) {
                theme = shared.theme;
                time = '';
                last = '';
            }
            else {
                if (t >= 0 && theme !== t) {
                    theme = t;
                    time = '';
                    last = '';
                }
                if (['time', 'system', 'group'].includes(key)) {
                    time = key === 'time' ? body : '';
                    const noticeRow = doc.createElement('article');
                    noticeRow.className = 'chat notice-row ' + (platformClasses[theme] || 'frame-notice');
                    noticeRow.innerHTML = '<div class="day">' + esc(key === 'system' ? notice(body) : body) + '</div>';
                    root.append(noticeRow);
                    last = '';
                    continue;
                }
            }
            if (formatted && !dialogueFor(shared, speaker.contact)) {
                const plain = doc.createElement('p');
                plain.className = 'gal-plain';
                plain.textContent = speaker.label + ': ' + body;
                root.append(plain);
                last = '';
                continue;
            }
            const settings = formatted ? forSpeaker(shared, speaker.contact) : shared;
            const choice = settings.dialogueStyle;
            const useBubble = isBubble(choice);
            const portrait = formatted ? dialoguePortrait(expressionsFor(speaker.contact), speaker.contact, row.pose) : undefined;
            const stamp = formatted ? null : body.match(/^\[((?:[01]\d|2[0-3]):[0-5]\d)\]\s*(.+)$/);
            const clock = stamp?.[1] || time;
            const content = stamp?.[2] || body;
            if (formatted ? !useBubble : theme === FRAME_THEME) {
                const character = speaker;
                const s = formatted ? settings : smsArt;
                const art = doc.createElement('article');
                const dialogueStyles = dialogueOptions.map(([id]) => id).concat('custom');
                const dialogueBase = s.dialogueStyle === 'custom' ? s.dialogueBase : s.dialogueStyle;
                const scalable = getScalableArt(dialogueBase);
                const jewel = dialogueBase === 'crimson' ? jewelArt.crimson : dialogueBase === 'sapphire' ? jewelArt.sapphire : null;
                art.className =
                    'gal-dialogue gal-' +
                        (dialogueStyles.includes(dialogueBase) ? dialogueBase : 'daylightPaper') +
                        (s.dialogueStyle === 'custom' ? ' gal-custom' : '');
                if (character.me === s.right)
                    art.classList.add('gal-reverse');
                styleDialogue(art, s);
                const frame = doc.createElement('div');
                frame.className = 'gal-portrait-frame';
                const portraitStyle = validPortraitStyle(s.dialoguePortraitStyle);
                const frameBase = portraitStyle === 'auto' || portraitStyle === 'none' ? dialogueBase : portraitStyle;
                const showFrameArt = !s.dialogueCSS || (portraitStyle !== 'auto' && portraitStyle !== 'none');
                const frameScalable = getScalableArt(frameBase);
                frame.classList.add('portrait-style-' + frameBase);
                if (['pinkcat', 'bluedog', 'school', 'warmwano'].includes(frameBase) && showFrameArt)
                    frame.classList.add('stationery-portrait');
                if (frameBase === 'gufengInk' && showFrameArt) {
                    frame.classList.add('gal-gilded-portrait');
                    frame.style.setProperty('--portrait-art', 'url("' + gufengArt.portrait + '")');
                }
                if (frameBase === 'fantasyVellum' && showFrameArt) {
                    frame.classList.add('gal-gilded-portrait');
                    frame.style.setProperty('--portrait-art', 'url("' + dialogueAssets.portrait + '")');
                }
                if (frameBase === 'daylightPaper' && showFrameArt) {
                    frame.classList.add('gal-gilded-portrait', 'daylight-portrait');
                    frame.style.setProperty('--portrait-art', 'url("' + daylightArt.portrait + '")');
                }
                const frameJewel = frameBase === 'crimson' ? jewelArt.crimson : frameBase === 'sapphire' ? jewelArt.sapphire : null;
                if (frameJewel && showFrameArt) {
                    frame.classList.add('gal-gilded-portrait', 'jewel-portrait');
                    frame.style.setProperty('--portrait-art', 'url("' + frameJewel.portrait + '")');
                }
                const tarot = dialogueBase === 'chariot' ? tarotArt.chariot : dialogueBase === 'luna' ? tarotArt.luna : stationeryArt[dialogueBase] ?? null;
                const frameTarot = frameBase === 'chariot' ? tarotArt.chariot : frameBase === 'luna' ? tarotArt.luna : stationeryArt[frameBase] ?? null;
                if (frameTarot && showFrameArt) {
                    frame.classList.add('gal-gilded-portrait', 'tarot-portrait');
                    frame.style.setProperty('--portrait-art', 'url("' + frameTarot.portrait + '")');
                }
                if (frameScalable && showFrameArt) {
                    frame.classList.add('gal-gilded-portrait', 'scalable-portrait');
                    if (frameScalable.roundPortrait)
                        frame.classList.add('round-portrait');
                    frame.style.setProperty('--portrait-art', 'url("' + frameScalable.portrait + '")');
                    frame.style.setProperty('--portrait-inset', portraitInset(frameScalable));
                }
                const portraitSize = Math.max(48, Math.min(160, Number(s.dialoguePortraitSize) || 76));
                art.style.setProperty('--portrait-size', portraitSize + 'px');
                const viewport = doc.createElement('div');
                viewport.className = 'pose-viewport';
                frame.append(viewport);
                if (s.dialoguePortraitFrame === 'none' || portraitStyle === 'none')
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
                    if (scalable.centerTop) {
                        art.classList.add('gal-seasonal');
                        if (['spring', 'summer', 'autumn', 'winter'].includes(dialogueBase))
                            art.classList.add('gal-four-seasons');
                        if (scalable.fixedCorners) {
                            art.classList.add('gal-fixed-gothic');
                            for (const corner of ['tl', 'tr', 'bl', 'br']) {
                                const piece = doc.createElement('span');
                                piece.className = 'gal-season-corner gal-season-' + corner;
                                surface.append(piece);
                            }
                            if (dialogueBase === 'devil') {
                                art.classList.add('gal-ribbon-frame');
                                for (const part of ['top-left', 'top-right', 'bottom-left', 'bottom-right']) {
                                    const ribbon = doc.createElement('span');
                                    ribbon.className = 'gal-ribbon gal-ribbon-' + part;
                                    surface.append(ribbon);
                                }
                            }
                        }
                        for (const edge of ['top', 'bottom']) {
                            const ornament = doc.createElement('span');
                            ornament.className = 'gal-season-center gal-season-center-' + edge;
                            surface.append(ornament);
                        }
                    }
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
                    if (dialogueBase === 'pinkcat' || dialogueBase === 'bluedog') {
                        for (const corner of ['tl', 'tr', 'bl', 'br']) {
                            const piece = doc.createElement('span');
                            piece.className = 'stationery-corner corner-' + corner;
                            surface.append(piece);
                        }
                    }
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
                art.style.marginBlock = (formatted ? s.dialogueGap ?? 14 : s.gap) + 'px';
                if (dialogueBase === 'music' || dialogueBase === 'yakuza') {
                    art.style.marginTop = ((formatted ? s.dialogueGap ?? 14 : s.gap) + (dialogueBase === 'yakuza' ? 42 : 22)) + 'px';
                }
                if (dialogueBase === 'oceanFish' || dialogueBase === 'skyWings') {
                    art.style.marginTop = ((formatted ? s.dialogueGap ?? 14 : s.gap) + 26) + 'px';
                }
                if (art.classList.contains('gal-four-seasons')) {
                    art.style.marginTop = ((formatted ? s.dialogueGap ?? 14 : s.gap) + 25) + 'px';
                }
                if (['pinkcat', 'bluedog', 'inkPuppy', 'jadeNoir', 'blackTerminal', 'detective', 'fantasyVellum'].includes(dialogueBase)) {
                    art.style.marginTop = ((formatted ? s.dialogueGap ?? 14 : s.gap) + 25) + 'px';
                }
                if (dialogueBase === 'swordsman' || dialogueBase === 'pearLetter') {
                    art.style.marginTop = ((formatted ? s.dialogueGap ?? 14 : s.gap) + 18) + 'px';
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
                if (formatted)
                    dialogue.textContent = body;
                else {
                    art.classList.add('gal-sms');
                    if (!s.names)
                        name.style.display = 'none';
                    if (!s.avatar)
                        art.classList.add('gal-without-avatar');
                    dialogue.innerHTML = special(content);
                    if ((s.clock && clock) || (character.me && s.read)) {
                        const meta = doc.createElement('time');
                        meta.textContent = [s.clock && clock, character.me && s.read && tr('已讀', '已读', 'Read')].filter(Boolean).join('  ');
                        dialogue.append(meta);
                    }
                }
                dialogue.style.fontSize = (formatted ? s.dialogueSize : s.size) + 'px';
                const family = chosenFont(formatted, s);
                dialogue.style.fontFamily = family;
                name.style.fontFamily = family;
                box.append(name, dialogue);
                if (portrait || character.pic) {
                    viewport.append(image);
                    positionPortrait(image, portrait || {});
                    if (portrait && portrait.popout === true)
                        frame.classList.add('gal-headroom');
                }
                art.append(frame, box);
                if (!formatted)
                    bindMedia(art);
                root.append(art);
                last = '';
                continue;
            }
            const s = formatted ? smsSettings(shared, choice) : shared;
            const bubbleTheme = formatted ? s.theme : theme;
            const art = doc.createElement('article');
            const base = bubbleTheme === 5 && [0, 1, 2, 3, 4, 6, 7].includes(s.customBase) ? s.customBase : bubbleTheme;
            art.className =
                'chat ' +
                    platformClasses[base] +
                    (bubbleTheme === 5 && base !== 5 ? ' custom' : '');
            const progress = pos++ / Math.max(1, rows.length - 1);
            root.append(art);
            const p = speaker;
            if (formatted)
                art.classList.add('spoken-bubble');
            if (bubbleTheme === 5)
                styleBubble(art, s.customCSS);
            const same = !formatted && last === p.name, right = p.me === s.right;
            last = formatted ? '' : p.name;
            const [a, b] = palettes[bubbleTheme] || [s.incoming, s.out];
            const dark = bubbleTheme === 1 || bubbleTheme === 3;
            art.style.cssText =
                '--gap:' +
                    (formatted ? shared.dialogueGap : s.gap) +
                    'px;--in:' +
                    a +
                    ';--out:' +
                    b +
                    ';--ink:' +
                    (dark ? 'white' : 'inherit') +
                    ';--curve:' +
                    (dark ? 19 : bubbleTheme === 2 ? 4 : s.curve) +
                    'px;--size:' +
                    (formatted ? shared.dialogueSize : s.size) +
                    'px';
            if (bubbleTheme === 3) {
                art.style.setProperty('--out', 'linear-gradient(165deg,hsl(' +
                    (292 - 62 * progress) +
                    ' 70% 46%),hsl(' +
                    (280 - 56 * progress) +
                    ' 70% 51%))');
            }
            const message = formatted ? esc(body) : special(content);
            art.innerHTML =
                '<div class="line ' +
                    (same ? 'same ' : '') +
                    (right ? 'right' : '') +
                    '">' +
                    ((formatted || s.avatar) ? '<span class="avatar">' + esc(Array.from(p.label)[0] || '?') + '</span>' : '') +
                    '<div class="msg">' +
                    (formatted || (!same && s.names && !p.me)
                        ? '<div class="name" style="color:' +
                            (right && dark ? 'white' : ['#08765e', '#994563', '#66519c', '#985228'][p.name.charCodeAt(0) % 4]) +
                            '">' +
                            esc(p.label) +
                            '</div>'
                        : '') +
                    message +
                    (!formatted && ((s.clock && clock) || (p.me && s.read))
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
            const kind = formatted ? undefined : content.match(/^\[([a-z_]+)(?:\||\])/i)?.[1].toLowerCase();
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
            if (bubbleTheme === 5 && !s.customCSS) {
                msg.style.color = right ? s.rightInk : s.leftInk;
                if (base === 5 || s.stroke > 0)
                    msg.style.border = s.stroke + 'px solid ' + s.edge;
                if (base !== 5) {
                    msg.style.backgroundColor = right ? s.out : s.incoming;
                    msg.style.backgroundBlendMode = 'multiply';
                    msg.style.borderRadius = s.curve + 'px';
                }
            }
            msg.style.fontFamily = chosenFont(false, shared);
            if ([2, 6, 7].includes(base)) {
                const col = doc.createElement('div');
                col.className = 'column';
                msg.replaceWith(col);
                msg.querySelector('.name')?.remove();
                if (formatted || (s.names && !same)) {
                    const n = doc.createElement('div');
                    n.className = 'caption';
                    n.textContent = p.label;
                    col.append(n);
                }
                col.append(msg);
            }
            if (bubbleTheme === 5) {
                const avatar = art.querySelector('.avatar');
                if (avatar)
                    avatar.style.borderRadius =
                        { circle: '50%', rounded: '20%', square: '3%' }[s.avatarShape] || '50%';
            }
            if (!formatted && bubbleTheme === 3 && p.me)
                art.querySelector('.avatar')?.remove();
            const av = art.querySelector('.avatar');
            if (av && (portrait || p.pic) && !same) {
                const img = doc.createElement('img');
                img.referrerPolicy = 'no-referrer';
                img.onload = () => {
                    av.replaceChildren(img);
                    if (portrait && img.getAttribute('src') === portrait.src)
                        positionPortrait(img, portrait);
                };
                img.onerror = () => {
                    img.onerror = null;
                    if (p.pic)
                        img.src = p.pic;
                };
                img.src = portrait?.src || p.pic;
            }
            bindMedia(art);
        }
    }
    const active = new Map();
    function process(box) {
        if (!box.textContent?.includes('[[') || box.closest('pre,code,textarea,[contenteditable=true]'))
            return;
        // Split at visual lines without rewriting neighbouring prose or markdown.
        const parseForDisplay = (line) => {
            const row = parse(line);
            // Preserve the original ST text when SMS bubbles are off; dialogue remains independent.
            return row && (s.smsEnabled || isDialogueRow(row)) ? row : undefined;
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
            const storyFont = doc.defaultView?.getComputedStyle(box).fontFamily;
            if (storyFont)
                el.style.setProperty('--story-font', storyFont);
            render(shadow(el), rows);
            const original = range.extractContents();
            range.insertNode(el);
            active.set(el, { rows, original });
        }
    }
    let timer = 0, disposed = false, generating = typeof duringGenerating === 'function' && duringGenerating();
    const obs = new MutationObserver(schedule);
    function scan() {
        // ST replaces the message DOM while streaming. Leave it untouched until generation ends.
        if (disposed || generating)
            return;
        obs.disconnect();
        for (const el of active.keys())
            if (!el.isConnected)
                active.delete(el);
        doc.querySelectorAll('#chat .mes_text').forEach(process);
        obs.observe(doc.querySelector('#chat') || doc.body, { childList: true, subtree: true, characterData: true });
    }
    function schedule() {
        clearTimeout(timer);
        if (disposed || generating)
            return;
        timer = window.setTimeout(scan, 180);
    }
    const finishGeneration = () => {
        generating = false;
        schedule(); // Let ST commit the final message DOM before mounting bubbles.
    };
    eventOn(tavern_events.GENERATION_STARTED, (_type, _options, dryRun) => {
        if (dryRun)
            return;
        generating = true;
        clearTimeout(timer);
    });
    eventOn(tavern_events.GENERATION_ENDED, finishGeneration);
    eventOn(tavern_events.GENERATION_STOPPED, finishGeneration);
    eventOn(tavern_events.CHARACTER_MESSAGE_RENDERED, schedule);
    eventOn(tavern_events.USER_MESSAGE_RENDERED, schedule);
    eventOn(tavern_events.MESSAGE_UPDATED, schedule);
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
        style: validPortraitStyle(v.dialoguePortraitStyle),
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
        const v = (tab === 2 ? { ...contact, usePortraits: expressionsFor(contact), hasFrame: !!contact.frameChoice && draft.individualFrames } : draft);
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
                    { theme: -1, who: SillyTavern.name2 || 'Char', body: '[10:20] 你好！ Hello ✨' },
                    { theme: -1, who: 'user', body: '[10:21] 收到！' },
                ]);
            if (dialogueHost) {
                const selectedOwner = section.querySelector('[data-frame-choices] select[aria-label="角色"]');
                const people = selectedOwner ? [availableContacts()[Number(selectedOwner.value)]].filter(Boolean) : availableContacts()
                    .filter(c => dialogueFor(draft, c) && person(c.name).contact === c);
                const choices = people
                    .flatMap(c => (expressionsFor(c) && c.portraits?.length ? c.portraits.map(p => p.code) : [''])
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
        const transferIcon = (button, importing) => {
            const arrow = importing ? 'M22 14H12m4-4-4 4 4 4' : 'M13 14h9m-4-4 4 4-4 4';
            button.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4 2h9l5 5v3h-5V3H5v18h11v-3h2v5H3V2z"/><path d="' + arrow + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
        };
        const upload = action('匯入主題', '', 'data-import-theme');
        transferIcon(upload, true);
        upload.onclick = () => file.click();
        const download = action('匯出主題', '', dialogue ? 'data-dialogue-export' : 'data-download');
        transferIcon(download, false);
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
            const ref = (dialogue ? 'saved:' : 'bubble:') + norm(current.name);
            if (draft.smsFrame === ref) {
                draft.smsFrame = '';
                if (draft.theme === FRAME_THEME)
                    draft.theme = 0;
            }
            if (draft.dialogueStyle === ref)
                resetTheme(true);
            for (const owner of draft.contacts)
                if (owner.frameChoice === ref)
                    delete owner.frameChoice;
            themes.splice(selectedTheme, 1);
            resetTheme(dialogue);
            draw();
        };
        if (tab === 3) {
            const guideButton = action('下載製作指南', 'M3 7h7l2 3h9v10H3zM12 3v6m-3-3 3-3 3 3', dialogue ? 'data-dialogue-guide' : 'data-guide');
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
        const saved = [
            ...draft.customThemes.map(t => ['bubble:' + norm(t.name), '自訂短信 · ' + t.name]),
            ...draft.dialogueThemes.map(t => ['saved:' + norm(t.name), '自訂對白 · ' + t.name]),
        ];
        const options = (items) => items.map(([id, name]) => '<option value="' + esc(id) + '"' +
            (owner.frameChoice === id ? ' selected' : '') + '>' + esc(name) + '</option>').join('');
        return '<label class="row">對白框<select data-frame-choice>' + options([['', '跟隨共用主題']]) +
            themeGroups.map(g => '<optgroup label="' + g.name + '">' + options(g.items) + '</optgroup>').join('') +
            (saved.length ? '<optgroup label="自訂">' + options(saved) + '</optgroup>' : '') + '</select></label>';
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
    function appearanceFontControls(dialogue) {
        const key = dialogue ? 'dialogueFontChoice' : 'smsFontChoice';
        const familyKey = dialogue ? 'dialogueFontFamily' : 'smsFontFamily';
        const selected = draft[key];
        return '<label class="row">字體<select data-key="' + key + '">' +
            [...Object.entries(fontNames), ['custom', '自訂字體']].map(([value, label]) => '<option value="' + value + '"' + (selected === value ? ' selected' : '') + '>' + esc(label) + '</option>').join('') + '</select></label>' +
            (selected === 'custom' ? '<label class="row">字體名稱<input type="text" maxlength="200" data-key="' + familyKey +
                '" placeholder="例如 Noto Serif TC, serif" value="' + esc(draft[familyKey]) + '"></label>' : '');
    }
    function portraitOptions() {
        const current = draft.dialoguePortraitFrame === 'none' ? 'none' : validPortraitStyle(draft.dialoguePortraitStyle);
        return [['基本', [['auto', '跟隨對話框'], ['none', '無框']]], ...themeGroups.map(g => [g.name, g.items.filter(([id]) => !id.startsWith('sms:'))])
        ].map(([group, items]) => '<optgroup label="' + esc(group) + '">' +
            items.map(([id, label]) => '<option value="' + esc(id) + '"' +
                (id === current ? ' selected' : '') + '>' + esc(label) + '</option>').join('') + '</optgroup>').join('');
    }
    function baseOptions(dialogue) {
        const selected = dialogue
            ? draft.dialogueStyle === 'custom' ? draft.dialogueBase : draft.dialogueStyle
            : 'sms:' + draft.customBase;
        const options = themeGroups.map(({ name, items }) => {
            const choices = items.filter(([id]) => dialogue !== id.startsWith('sms:'));
            return '<optgroup label="' + name + '">' + choices.map(([id, label]) => {
                const value = dialogue ? id : id.slice(4);
                return '<option value="' + value + '"' + (id === selected ? ' selected' : '') + '>' + esc(label) + '</option>';
            }).join('') + '</optgroup>';
        }).join('');
        return dialogue ? options : options + '<option value="5"' + (draft.customBase === 5 ? ' selected' : '') + '>' + esc(themes[5]) + '</option>';
    }
    function themePicker(dialogue) {
        let selected = dialogue ? draft.dialogueStyle : 'sms:' + draft.theme;
        if (dialogue && draft.activeDialogueTheme >= 0)
            selected = 'saved:' + norm(draft.dialogueThemes[draft.activeDialogueTheme]?.name ?? '');
        if (!dialogue && draft.theme === FRAME_THEME)
            selected = draft.smsFrame;
        if (!dialogue && draft.theme === 5)
            selected = 'bubble:' + norm(draft.customThemes[draft.activeTheme]?.name ?? '');
        const saved = [
            ...draft.customThemes.map(t => ['bubble:' + norm(t.name), t.name, t.data.incoming, t.data.out]),
            ...draft.dialogueThemes.map(t => ['saved:' + norm(t.name), t.name, t.data.incoming, t.data.leftInk]),
        ];
        const groups = [...themeGroups];
        if (saved.length)
            groups.push({ name: '自訂', items: saved });
        return groups.map(({ name, items }) => {
            const active = items.some(([key]) => key === selected);
            return '<details class="theme-category"' + (active ? ' open' : '') + '><summary>' + name + '</summary><div class="grid">' +
                items.map(([key, title, a, b]) => {
                    const suffix = name === '自訂' && saved.some(([id, n]) => id !== key && norm(n) === norm(title))
                        ? (key.startsWith('saved:') ? ' · 對白' : ' · 短信') : '';
                    return '<button type="button" data-shared-theme="' + esc(key) + '" class="' + (key === selected ? 'on' : '') +
                        '"><i style="--a:' + (a === '#ffffff' ? '#e1e5e4' : a) + ';--b:' + b + '"></i>' + esc(title + suffix) + '</button>';
                }).join('') + '</div></details>';
        }).join('');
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
                    ? '<div class="row"><span>短信氣泡</span><input type="checkbox" aria-label="短信氣泡" data-key="smsEnabled" ' +
                        (draft.smsEnabled ? 'checked' : '') + '></div>' +
                        '<div class="preview-container"><div data-preview></div></div>' +
                        '<h4>氣泡主題</h4>' + themePicker(false) +
                        row('size', '文字大小', 'range') +
                        row('gap', '氣泡間距', 'range') + appearanceFontControls(false) +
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
                        '<div class="dialogue-hint">开启后，指定角色的对白独立成句并以美化对白框显示。可于「自订头像」指定角色头像</div>' +
                        (draft.dialogueEnabled || availableContacts(draft).some(c => dialogueFor(draft, c))
                            ? '<div class="preview-container"><div data-dialogue-preview></div></div>' +
                                row('individualFrames', '每個角色使用獨立對白框', 'checkbox', '可為目前方案中的角色指定對白框。立繪開關可獨立調整，其餘角色跟隨共用主題。') +
                                '<div data-frame-choices></div><h4>共用對白框主題</h4>' + themePicker(true) +
                                row('dialogueSize', '文字大小', 'range') +
                                row('dialogueGap', '對白間距', 'range') + appearanceFontControls(true)
                            : '') +
                        '</section>'),
            '<div class="row"><span>手機訊息語言 <button class="help" type="button" aria-expanded="false" aria-label="說明">?</button></span><select data-key="textLanguage">' +
                [
                    ['story', '跟隨正文'],
                    ['zh', '中文'],
                    ['zh-Hans', '简体中文'],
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
                row('exportAll', '匯出腳本時包含所有內容', 'checkbox', '勾選時會把此腳本的氣泡主題、角色對白、聯絡人方案、頭像與立繪資料隨角色卡匯出。取消後，上傳圖片保存在此瀏覽器，可匯出通訊錄方案備份圖片。清除瀏覽器資料前請先備份。') +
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
                                (contactPortrait(c)
                                    ? '<img src="' + esc(contactPortrait(c)) + '">'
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
                        (contactPortrait(contact) ? '<img src="' + esc(contactPortrait(contact)) + '" referrerpolicy="no-referrer">' : '<span>＋</span>') +
                        '</button><small>' + (!contact.pic && contactPortrait(contact) ? '使用酒館頭像 · 點擊自訂' : '點擊設定頭像') + '</small><div class="avatar-options" hidden><label class="import-button">上傳本地頭像<input hidden type="file" accept="image/*"></label><input type="text" data-key="pic" placeholder="貼上頭像網址" value="' +
                        esc(contact.pic.startsWith('data:') ? '' : contact.pic) +
                        '"><button data-clear>清除頭像</button></div></div>' +
                        row('name', '角色名稱', 'text') +
                        row('aliases', '別名', 'text', '用逗號分隔多個名稱，例如 Mat, Matt。') +
                        row('display', '顯示名稱', 'text') +
                        row('user', '這是我') +
                        '<label class="row">角色對白美化<input type="checkbox" data-key="dialogueMode" ' +
                        (dialogueFor(draft, contact) ? 'checked' : '') + '></label>' +
                        (dialogueFor(draft, contact) ? '<div class="dialogue-suboption">' +
                            row('usePortraits', '使用差分表情立繪', 'checkbox', '開啟後可使用此角色已上傳的表情。關閉或沒有對應表情時使用短信頭像。') +
                            (expressionsFor(contact) ? portraitEditor() : '') + '</div>' : '') +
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
                        baseOptions(false) +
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
                        '<label class="row">對話框樣式<select data-key="dialogueBase">' +
                        baseOptions(true) +
                        '</select></label>' +
                        row('dialogueSize', '文字大小', 'range') +
                        row('dialogueGap', '對白間距', 'range') +
                        '<label class="row">頭像框樣式<select data-key="dialoguePortraitStyle">' +
                        portraitOptions() +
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
                customBase: '主題與樣式', dialogueBase: '主題與樣式', dialoguePortraitStyle: '主題與樣式',
                incoming: '色彩', out: '色彩', leftInk: '色彩', rightInk: '色彩',
                dialogueBubbleColor: '色彩', dialogueTextColor: '色彩',
                edge: '邊框與形狀', stroke: '邊框與形狀', curve: '邊框與形狀',
                dialogueBorderColor: '邊框與形狀', dialogueBorderWidth: '邊框與形狀',
                dialogueCurve: '邊框與形狀', avatarShape: '邊框與形狀', dialogueAvatarShape: '邊框與形狀',
                size: '文字與間距', gap: '文字與間距', font: '文字與間距',
                dialogueSize: '文字與間距', dialogueGap: '文字與間距', dialogueFont: '文字與間距',
                dialoguePortraitFrame: '邊框與形狀', dialoguePortraitSize: '邊框與形狀',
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
        function selectDialogueTheme(theme) {
            Object.assign(draft, dialogueSettings(theme));
        }
        section.querySelectorAll('[data-shared-theme]').forEach(button => {
            button.onclick = () => {
                const choice = button.dataset.sharedTheme;
                const bubble = isBubble(choice);
                if (appearanceTarget === 'dialogue') {
                    draft.activeDialogueTheme = draft.dialogueThemes.findIndex(t => 'saved:' + norm(t.name) === choice);
                    if (bubble)
                        Object.assign(draft, { dialogueStyle: choice, dialogueCustom: false, dialogueCSS: '', dialogueBase: defaults.dialogueBase });
                    else
                        Object.assign(draft, frameSettings(draft, choice));
                }
                else {
                    draft.activeTheme = draft.customThemes.findIndex(t => 'bubble:' + norm(t.name) === choice);
                    if (bubble)
                        Object.assign(draft, smsSettings(draft, choice));
                    else
                        Object.assign(draft, { theme: FRAME_THEME, smsFrame: choice, customCSS: '' });
                }
                queueSettingsSave();
                draw();
            };
        });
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
                    const base = dialogueOptions.some(([id]) => id === raw.dialogueBase)
                        ? raw.dialogueBase
                        : 'daylightPaper';
                    const avatarShape = ['circle', 'rounded', 'square'].includes(raw.avatarShape) ? raw.avatarShape : 'circle';
                    const portrait = {
                        size: [48, 60, 76, 96, 120, 160].includes(raw.portrait?.size) ? raw.portrait.size : 76,
                        frame: raw.portrait?.frame === 'none' ? 'none' : 'auto',
                        style: validPortraitStyle(raw.portrait?.style),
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
            file.download = '文中氣泡-製作指南.txt';
            file.href = URL.createObjectURL(new Blob([guide], { type: 'text/plain;charset=utf-8' }));
            file.click();
            setTimeout(() => URL.revokeObjectURL(file.href), 1000);
        });
        section.querySelectorAll('.help').forEach(b => (b.onclick = () => {
            const tip = b.closest('.row')?.nextElementSibling;
            if (!tip)
                return;
            tip.hidden = !tip.hidden;
            b.setAttribute('aria-expanded', String(!tip.hidden));
        }));
        section.querySelector('[data-guide]')?.addEventListener('click', () => {
            const a = doc.createElement('a');
            a.download = '文中氣泡-製作指南.txt';
            a.href = URL.createObjectURL(new Blob([guide], { type: 'text/plain;charset=utf-8' }));
            a.click();
            setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        });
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
                base: draft.theme === 5 || draft.theme === FRAME_THEME ? draft.customBase : draft.theme,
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
        if (tab === 2 && editing && dialogueFor(draft, contact) && expressionsFor(contact))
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
        const dialogueBase = current.dialogueStyle === 'custom' ? current.dialogueBase : current.dialogueStyle;
        const portraitStyle = validPortraitStyle(current.dialoguePortraitStyle);
        const base = portraitStyle === 'auto' || portraitStyle === 'none' ? dialogueBase : portraitStyle;
        const scalable = getScalableArt(base);
        const decorated = (['fantasyVellum', 'gufengInk', 'daylightPaper', 'crimson', 'sapphire', 'chariot', 'luna', 'pinkcat', 'bluedog', 'school', 'warmwano'].includes(base) || !!scalable) && current.dialoguePortraitFrame !== 'none' && portraitStyle !== 'none';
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
            holder.style.setProperty('--portrait-art', overlay.style.backgroundImage);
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
            if (base === 'luna')
                holder.classList.add('luna-crop');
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
        if (!decorated && current.dialoguePortraitFrame !== 'none' && portraitStyle !== 'none') {
            if (['metropolitanNight', 'frostedGlass', 'glassVeil'].includes(base)) {
                frame.classList.add('portrait-style-' + base, 'css-portrait-crop');
            }
            else {
                const shape = current.dialogueCustom ? current.dialogueAvatarShape : 'circle';
                frame.style.borderRadius = shape === 'circle' ? '50%' : shape === 'rounded' ? '20%' : '3%';
            }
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
        if (k === 'smsFontChoice')
            draft.smsFontChosen = true;
        if (k === 'dialogueFontChoice')
            draft.dialogueFontChosen = true;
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
            contact.dialogueMode = el.checked ? 'on' : 'off';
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
            if (isBubble(draft.dialogueStyle)) {
                draft.dialogueStyle = defaults.dialogueStyle;
                draft.dialogueBase = defaults.dialogueBase;
            }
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
            draft.dialogueFontOverride = el.value !== 'sans';
        }
        if (k === 'dialoguePortraitStyle')
            draft.dialoguePortraitFrame = el.value === 'none' ? 'none' : 'auto';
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
            queueSettingsSave();
            draw();
            section.querySelector('[data-dialogue-theme-name]').value = pendingName;
            return;
        }
        (tab === 2 ? contact : draft)[k] =
            el.type === 'checkbox' ? el.checked : el.type === 'range' || k === 'dialoguePortraitSize' ? Number(el.value) : el.value;
        if (k === 'individualFrames' || k === 'dialogueEnabled' || k === 'dialogueCustom' || k === 'smsEnabled') {
            queueSettingsSave();
            draw();
            return;
        }
        if (k === 'promptInjectionEnabled' || k === 'textLanguage' || k === 'smsFontChoice' || k === 'dialogueFontChoice') {
            queueSettingsSave();
            draw();
            return;
        }
        if (tab === 0 || tab === 1)
            queueSettingsSave();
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
    dlg.querySelector('[data-close]').addEventListener('click', () => {
        if (autoSaveTimer) {
            clearTimeout(autoSaveTimer);
            persistSettings(false);
            autoSaveTimer = undefined;
        }
        dlg.close();
    });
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
    let saveRevision = 0;
    async function persistSettings(closeAfterSave) {
        if (closeAfterSave && tab === 3 && !(poseOnlyChange && customTarget === 'dialogue' && !section.querySelector('[data-dialogue-theme-name]')?.value.trim())) {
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
        if (closeAfterSave)
            savePendingCustomThemes();
        const saved = JSON.parse(JSON.stringify(draft));
        const revision = ++saveRevision;
        s = saved;
        let contacts = saved.contacts;
        if (imageDb && !saved.exportAll) {
            try {
                contacts = await compactBubbleContacts(imageDb, saved.contacts, imageCache);
            }
            catch (error) {
                console.error('文中氣泡：圖片儲存失敗', error);
                toastr.warning('圖片資料庫儲存失敗，將保留原本圖片資料。');
            }
        }
        if (revision !== saveRevision)
            return;
        saved.promptInjectionEnabled = s.promptInjectionEnabled;
        try {
            if (!saved.exportAll)
                syncExportFlag(false);
            replaceVariables({ ...getVariables(vars), bubbles: { ...saved, contacts, activePlan: legacyPlan } }, vars);
            if (saved.exportAll)
                syncExportFlag(true);
        }
        catch (error) {
            console.error('文中氣泡：設定儲存失敗', error);
            toastr.error('設定未能完整儲存，請檢查酒館助手後重試。');
            return;
        }
        if (SillyTavern.getCurrentChatId?.()) {
            SillyTavern.chatMetadata.bubble_active_plan = draft.activePlan;
            void SillyTavern.saveMetadata().catch(error => console.warn('文中氣泡：儲存方案失敗', error));
        }
        syncPortraitPrompt();
        active.forEach(({ original }, el) => el.replaceWith(original));
        active.clear();
        schedule();
        if (closeAfterSave)
            dlg.close();
    }
    let autoSaveTimer;
    function queueSettingsSave() {
        clearTimeout(autoSaveTimer);
        autoSaveTimer = setTimeout(() => {
            autoSaveTimer = undefined;
            if (dlg.open)
                persistSettings(false);
        }, 250);
    }
    saveButton.addEventListener('click', () => {
        clearTimeout(autoSaveTimer);
        persistSettings(true);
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
    const portraitIdentity = () => JSON.stringify([SillyTavern.name1, SillyTavern.name2, scope(),
        stPortrait(SillyTavern.name1 || 'User', true), stPortrait(SillyTavern.name2 || 'Char')]);
    let identity = portraitIdentity();
    if (tavern_events.SETTINGS_UPDATED)
        eventOn(tavern_events.SETTINGS_UPDATED, () => {
            const next = portraitIdentity();
            if (identity !== next) {
                identity = next;
                syncPortraitPrompt();
                active.forEach(({ rows }, el) => render(el.shadowRoot, rows));
            }
        });
    eventOn(QR_EVENT, open);
    eventOn(getButtonEvent('文中氣泡'), open);
    eventOn(getButtonEvent('文中气泡'), open);
    // Older versions created a global QR entry alongside the script button.
    // Remove only the entry whose command matches our own managed QR.
    try {
        disableQuickReply(api);
    }
    catch (e) {
        console.warn('文中氣泡：舊快速回覆入口清理失敗', e);
    }
    if (typeof uninjectPrompts === 'function')
        uninjectPrompts(promptIds);
    syncPortraitPrompt();
    eventOn(tavern_events.CHAT_CHANGED, () => {
        generating = typeof duringGenerating === 'function' && duringGenerating();
        s.activePlan = savedChatPlan();
        syncPortraitPrompt();
        dlg.close();
        schedule();
    });
    $(window).on('pagehide', () => {
        disposed = true;
        if (typeof uninjectPrompts === 'function')
            uninjectPrompts(promptIds);
        clearLegacyPromptVariables();
        clearTimeout(timer);
        obs.disconnect();
        host.remove();
        active.forEach(({ original }, el) => el.replaceWith(original));
    });
    scan();
});
})();