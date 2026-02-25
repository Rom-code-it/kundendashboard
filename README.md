# KundenDashboard

Sales-Pipeline als Kanban-Board – React 18, TypeScript, Vite, Zustand, dnd-kit, Tailwind CSS.

## Setup

```bash
npm install
npm run dev
```

App läuft dann auf `http://localhost:5173`.

## Projektstruktur

```
src/
├── types/         # Customer, ColumnId, Column – Foundation aller anderen Dateien
├── constants/     # COLUMNS-Array, Farbklassen, STORAGE_KEY
├── utils/         # Reine Hilfsfunktionen (generateId, formatDate, …)
├── services/      # storage.ts – einziger Punkt für localStorage
├── store/         # customerStore.ts – alle Business-Actions und UI-State (Zustand)
├── hooks/         # useCustomers.ts – Selector-Layer für Komponenten
└── components/
    ├── UI/        # Button
    ├── Card/      # CustomerCard, CustomerDetail, CardMenu
    ├── Board/     # Board (DnD-Orchestrierung), Column, SortableCard
    └── Modal/     # CreateCustomerModal, CustomerForm
```

## Features

- **4 Kanban-Spalten**: Potenziale → In Termin → Kunde → Abgestorben
- **Drag & Drop** zwischen und innerhalb von Spalten (Reihenfolge persistent)
- **In-Place Kartendetails** – Klick expandiert Karte ohne Modal
- **Termin-Indikator** – blauer Banner oben in der Detailansicht
- **Archivierung** – Karten werden ausgegraut, nicht gelöscht; wiederherstellbar
- **localStorage-Persistenz** hinter abstrahiertem Service-Layer

## Storage-Swap (Backend-Anbindung)

Ersetze `src/services/storage.ts` durch eine API-Implementierung, die dasselbe
`StorageService`-Interface exportiert:

```ts
export const StorageService = {
  loadCustomers(): Customer[]           { /* GET /api/customers */ },
  saveCustomers(customers: Customer[]): void { /* PUT /api/customers */ },
  clearAll(): void                      { /* DELETE /api/customers */ },
};
```

Alle anderen Dateien bleiben unverändert.
