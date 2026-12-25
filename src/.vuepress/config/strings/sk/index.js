const footer = require('./footer')
const students = require('./students')
const discounts = require('./discounts')
const download = require('./download')
const usp = require('./usp')
const quick_menu = require('./quick_menu')
const paste_stack = require('./paste_stack')
const main_window = require('./main_window')
const usecases = require('./usecases')
const sidebar = require('./sidebar')
const nav = require('./nav')
const faqs = require('./faqs')

module.exports = {
  name: "CleanClip",
  lang: 'sk',
  title: 'CleanClip - Najčistejší správca schránok na Macu. Jednoduchý a silný!',
  description: 'Pravdepodobne najčistejší nástroj na správu schránok na macOS! Automaticky ukladá skopírovaný obsah, ľahko spravuje, rýchlo vyhľadáva. Jednoduchý a silný. CleanClip nielenže chráni vaše cenné údaje pred strátou, ale poskytuje aj silné filtračné, záložkovacie a organizačné schopnosti. Prepracuje každý kút vášho každodenného používania Macu.',
  selectText: 'Vyberte jazyk',
  label: 'Zjednodušená čínština',
  lastUpdated: 'Naposledy aktualizované',
  ...footer,
  students: students,
  discounts: discounts,
  ...download,
  ...faqs,
  usp: usp,
  quick_menu: quick_menu,
  quick_menu_subtitle: "Skrz klávesnicu vyhľadávať záznamy bez toho, aby ste museli zdvihnúť ruky, okamžitý prístupový rámec",
  quick_menu_title: "Rýchly menu - Nájdite záznam za sekundu",
  paste_stack: paste_stack,
  paste_stack_subtitle: "Zásobník vloženia poskytuje spôsob rýchleho postupného vkladania obsahu",
  paste_stack_title: "Zásobník vloženia - Postupné vkladanie",
  main_window: main_window,
  main_window_title: "Hlavné okno - Jednoduchá správa",
  main_window_subtitle: "Ľahko prezerajte záznamy z aktuálneho aplikácie. Podpora neobmedzeného zoznamu obľúbených položiek, inteligentných filtrov. Pomocou filtrov sa ľahko zorientujete vo vašom obsahu",
  usecases: usecases,
  promotion: "Ponuka rovnakú zľavu ako pre vašich priateľov z <b>{0}</b> - <b>{1}% zľava</b>",
  v3_entry_title: "CleanClip 3.0 už čoskoro. Kúpte teraz, prechod je zadarmo",
  v3_entry_action: "Pozrieť nový web",
  promotion_code: "Kód zľavy: <b>{0}</b>",
  promotion_action: "Získať profesionálnu verziu",
  promotion_alternative_to_vote: 'iOS verzia je teraz dostupná · <em><b>Exkluzívna 30% zľava pre prvých záujemcov</b><span class="underline underline-5px background-image-tint-red"></span></em> · Jedna licencia pre Mac/iPhone/iPad (Obmedzený počet)',
  promotion_alternative_to_vote_url: 'https://ios.cleanclip.cc',
  promotion_alternative_to_vote_action: 'Získajte zľavu teraz',
  sidebar: sidebar,
  nav: nav,
}