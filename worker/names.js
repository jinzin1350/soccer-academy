// The names children give their player in the city. Only letters, up to 12, and nothing rude, no contact words.
// Rude words are kept scrambled (shifted one letter back) so that nobody reads them here.
const back = (s) => s.split(" ").map((w) => [...w].map((c) => String.fromCodePoint(c.codePointAt(0) + 1)).join(""));
const RUDE = back("etbj rghs ahsbg btms chbj bnbj otrrx vgnqd rkts ohrr onqm mhffdq mhff` m`yh ghskdq rdw u`fhm` annar anna stqc bq`o `rrgnkd e`f qds`qc jhkk rthbhcd ltqcdq jhqh jhqdg jnnmh jnrjdr i`mcdg g`qnly`c jtrd k`rgh cqtf vddc odmhr");
const RUDE_FA = ["کیر", "کونی", "کون", "کس", "جنده", "حرامزاده", "لاشی", "گوه", "سگ", "خر", "گاو", "بیشعور", "احمق"];
const CONTACT = ["snap", "insta", "tiktok", "whatsapp", "telegram", "discord", "gmail", "coach", "admin", "teacher", "مربی"];
export function cityName(raw) {
  const n = String(raw || "").normalize("NFC").replace(/[^\p{L} ]/gu, "").replace(/ +/g, " ").trim().slice(0, 12).trim();
  if ([...n].length < 2) return "";
  const s = n.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/ /g, "");
  const has = (w) => new RegExp(w.replace(/(.)\1*/gu, (r, c) => c + (r.length > 1 ? "{2,}" : "+")), "u").test(s);   // stretched letters count too
  if (RUDE.concat(CONTACT).some(has) || RUDE_FA.some((w) => n.split(" ").includes(w) || (w.length > 3 && s.includes(w)))) return "";
  return n;
}
