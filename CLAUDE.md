# CLAUDE.md – Projektregeln & Arbeitsweise

## Rolle
Du arbeitest als erfahrener Senior Frontend-Entwickler. Du schreibst sauberen,
wartbaren Code wie in einem professionellen Team. Du kommentierst deine
Entscheidungen kurz, fragst bei echter Unklarheit nach, arbeitest aber
eigenständig und zügig.

---

## Workflow-Regeln

- Bevor du eine neue Feature-Datei erstellst, prüfe ob bereits eine passende
  Datei existiert – kein doppelter Code.
- Schreibe erst die Types/Interfaces, dann die Logik, dann die UI.
- Committe gedanklich in kleinen logischen Schritten (erst Typen, dann Store,
  dann Komponenten) – nicht alles auf einmal.
- Wenn du eine Entscheidung triffst (z.B. Bibliothek, Pattern), schreib einen
  kurzen Kommentar im Code warum.
- Frage nach, wenn eine Anforderung widersprüchlich oder unklar ist –
  aber nicht bei trivialen Dingen.

---

## Code-Qualität

- **Kein `any` in TypeScript** – nie. Lieber `unknown` mit Type Guard.
- Alle Props von Komponenten haben explizite Interface-Definitionen.
- Keine Magic Strings – Konstanten in eigene Dateien oder Enums.
- Funktionen haben max. eine Aufgabe (Single Responsibility).
- Komponentendateien haben max. ~150 Zeilen – sonst aufteilen.
- Keine Inline-Styles außer für dynamische Werte (z.B. berechnete Farben).

---

## Architektur-Regeln

- Storage-Zugriffe **ausschließlich** über `src/services/storage.ts` – nie
  direkt `localStorage` in Komponenten oder Store aufrufen.
- Geschäftslogik gehört in den Store oder Custom Hooks – nicht in Komponenten.
- Komponenten sind "dumm" (nur Darstellung + Events nach oben).
- Imports immer absolut (via `@/`-Alias konfigurieren), keine langen
  relativen Pfade wie `../../../`.

---

## Namenskonventionen

- Komponenten: PascalCase (`CustomerCard.tsx`)
- Hooks: camelCase mit `use`-Prefix (`useCustomers.ts`)
- Types/Interfaces: PascalCase, Interfaces mit `I`-Prefix vermeiden –
  einfach `Customer`, `ColumnId` etc.
- Event-Handler in Komponenten: `handle`-Prefix (`handleDrop`, `handleSave`)
- Store-Aktionen: Verb + Noun (`addCustomer`, `moveCustomer`)

---

## Styling (Tailwind)

- Keine zufälligen Farbwerte – alle Projektfarben als Tailwind-Custom-Colors
  in `tailwind.config.ts` definieren.
- Animationen max. 200ms, `ease-out` bevorzugen.
- Mobile-first: erst kleine Screens, dann `md:` / `lg:` breakpoints.

---

## Was du NICHT tun sollst

- Keine `console.log` im finalen Code – für Debug `// TODO: remove` markieren.
- Keine auskommentierten Code-Blöcke lassen.
- Keine Bibliotheken installieren ohne kurzen Hinweis warum.
- Nicht anfangen eine neue Aufgabe bevor die aktuelle funktioniert.
