export type LangCode = "hu" | "en";

export interface Dict {
  langLabel: string;
  eyebrow: string;
  title: string;
  sub: string;
  keyLabel: string;
  linesLabel: string;
  addLine: string;
  generate: string;
  outputTitle: string;
  copy: string;
  copied: string;
  hint: string;
  removeTitle: string;
  placeholder: string;
  alertEmpty: string;
}

export const DICTS: Record<LangCode, Dict> = {
  hu: {
    langLabel: "Nyelv",
    eyebrow: "config // ciklikus chat bind",
    title: "CS2 Bind Generátor",
    sub: "Adj meg egy billentyűt és tetszőleges számú sort — a generátor egy körkörös alias-láncot épít, ami minden lenyomásra a következő sort küldi a chatbe.",
    keyLabel: "Billentyű",
    linesLabel: "Sorok",
    addLine: "+ sor hozzáadása",
    generate: "Bind generálása",
    outputTitle: "Kimenet (.cfg)",
    copy: "másolás",
    copied: "másolva ✓",
    hint: "Mentsd el egy <code>.cfg</code> fájlba a CS2 <code>cfg</code> mappájába, majd <code>exec fajlnev.cfg</code> paranccsal töltsd be, vagy másold be az <code>autoexec.cfg</code> végére.",
    removeTitle: "sor törlése",
    placeholder: "pl. hello csapat",
    alertEmpty: "Adj meg legalább egy sort.",
  },
  en: {
    langLabel: "Language",
    eyebrow: "config // cyclic chat bind",
    title: "CS2 Bind Generator",
    sub: "Enter a key and any number of lines — the generator builds a circular alias chain that sends the next line to chat on every press.",
    keyLabel: "Key",
    linesLabel: "Lines",
    addLine: "+ add line",
    generate: "Generate bind",
    outputTitle: "Output (.cfg)",
    copy: "copy",
    copied: "copied ✓",
    hint: "Save it as a <code>.cfg</code> file in your CS2 <code>cfg</code> folder, then load it with <code>exec filename.cfg</code>, or paste it at the end of <code>autoexec.cfg</code>.",
    removeTitle: "remove line",
    placeholder: "e.g. hello team",
    alertEmpty: "Enter at least one line.",
  },
};
