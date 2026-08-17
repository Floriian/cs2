import { DEFAULT_LINES } from "./bind-generator/constants";
import { DICTS, type LangCode } from "./bind-generator/dictionary";
import { escapeHtml, highlight } from "./utils";

export function generateBind(key: string, lines: string[]): string {
  const n = lines.length;
  let out = `bind "${key}" "chat_say_next"\n`;
  out += `alias "chat_say_next" "say_chat1"\n`;

  for (let i = 0; i < n; i++) {
    const current = i + 1;
    const next = ((i + 1) % n) + 1;
    const line = lines[i].replace(/"/g, "'");
    out += `alias "say_chat${current}" "say ${line}; alias chat_say_next say_chat${next}"\n`;
  }

  return out;
}

export function setupBindGenerator(root: HTMLElement): void {
  let lang: LangCode = "en";
  let key = "F9";
  let lines: string[] = [...DEFAULT_LINES];
  let lastOutput: string | null = null;

  function render(): void {
    const t = DICTS[lang];

    root.innerHTML = `
      <div class="wrap">
        <header>
          <div class="lang-switch">
            <label for="langInput">${t.langLabel}</label>
            <select id="langInput">
              <option value="hu" ${lang === "hu" ? "selected" : ""}>Magyar</option>
              <option value="en" ${lang === "en" ? "selected" : ""}>English</option>
            </select>
          </div>
          <p class="eyebrow">${t.eyebrow}</p>
          <h1>${t.title}</h1>
          <p class="sub">${t.sub}</p>
        </header>

        <div class="panel">
          <div class="row">
            <div class="keyfield">
              <label for="keyInput">${t.keyLabel}</label>
              <input type="text" id="keyInput" value="${escapeHtml(key)}" maxlength="12" />
            </div>
          </div>

          <label>${t.linesLabel}</label>
          <div id="lines"></div>

          <div class="actions">
            <button id="addLine" type="button">${t.addLine}</button>
            <button id="generate" class="primary" type="button">${t.generate}</button>
          </div>
        </div>

        <div class="panel" id="outputPanel" style="display:${lastOutput ? "block" : "none"};">
          <div class="out-head">
            <h2>${t.outputTitle}</h2>
            <button id="copyBtn" class="copy-btn" type="button">${t.copy}</button>
          </div>
          <pre id="output">${lastOutput ? highlight(lastOutput) : ""}</pre>
          <p class="hint">${t.hint}</p>
        </div>
      </div>
    `;

    const langInput = root.querySelector<HTMLSelectElement>("#langInput")!;
    const linesContainer = root.querySelector<HTMLDivElement>("#lines")!;
    const addLineBtn = root.querySelector<HTMLButtonElement>("#addLine")!;
    const generateBtn = root.querySelector<HTMLButtonElement>("#generate")!;
    const keyInput = root.querySelector<HTMLInputElement>("#keyInput")!;
    const outputPanel = root.querySelector<HTMLDivElement>("#outputPanel")!;
    const output = root.querySelector<HTMLPreElement>("#output")!;
    const copyBtn = root.querySelector<HTMLButtonElement>("#copyBtn")!;

    function renumber(): void {
      const items =
        linesContainer.querySelectorAll<HTMLDivElement>(".line-item");
      items.forEach((item, i) => {
        const num = item.querySelector<HTMLSpanElement>(".line-num")!;
        num.textContent = `${i + 1}.`;
      });
    }

    function addLineEl(value = ""): void {
      const item = document.createElement("div");
      item.className = "line-item";
      item.innerHTML = `
        <span class="line-num"></span>
        <input type="text" class="lineInput" placeholder="${escapeHtml(t.placeholder)}" value="${escapeHtml(value)}" />
        <button class="rm" type="button" title="${escapeHtml(t.removeTitle)}">&times;</button>
      `;
      item
        .querySelector<HTMLButtonElement>(".rm")!
        .addEventListener("click", () => {
          if (linesContainer.children.length > 1) {
            item.remove();
            renumber();
          }
        });
      linesContainer.appendChild(item);
      renumber();
    }

    langInput.addEventListener("change", () => {
      key = keyInput.value.trim() || key;
      lines = [
        ...linesContainer.querySelectorAll<HTMLInputElement>(".lineInput"),
      ].map((i) => i.value);
      lang = langInput.value as LangCode;
      render();
    });

    addLineBtn.addEventListener("click", () => addLineEl());

    generateBtn.addEventListener("click", () => {
      const currentKey = keyInput.value.trim() || "F9";
      const currentLines = [
        ...linesContainer.querySelectorAll<HTMLInputElement>(".lineInput"),
      ]
        .map((i) => i.value.trim())
        .filter((v) => v.length > 0);

      if (currentLines.length === 0) {
        alert(t.alertEmpty);
        return;
      }

      key = currentKey;
      lines = currentLines;
      lastOutput = generateBind(currentKey, currentLines);

      output.innerHTML = highlight(lastOutput);
      outputPanel.style.display = "block";
      copyBtn.textContent = t.copy;
      copyBtn.classList.remove("copied");
    });

    copyBtn.addEventListener("click", () => {
      navigator.clipboard.writeText(output.textContent ?? "").then(() => {
        copyBtn.textContent = t.copied;
        copyBtn.classList.add("copied");
        setTimeout(() => {
          copyBtn.textContent = t.copy;
          copyBtn.classList.remove("copied");
        }, 1500);
      });
    });

    lines.forEach((v) => addLineEl(v));
  }

  render();
}
