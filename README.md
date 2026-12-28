# <picture><source media="(max-width: 500px)" srcset="assets/profile/liliia-risina-mobile.svg" width="346"><img src="assets/profile/liliia-risina.svg" width="446" alt="Liliia Risina · Junior Full-Stack-Entwicklerin"></picture>

Im Juli 2025 habe ich mein Full-Stack-Zertifikat erworben. Seitdem vertiefe ich meine Programmierkenntnisse mit Unterstützung eines erfahrenen Entwicklungsteams.

**Projektsteuerung** · Ich übersetze Anfragen in konkrete Anforderungen, plane die Umsetzung und koordiniere Tests, Deployment und Übergabe.

**Arbeit mit KI** · Einen großen Teil des Codes lasse ich von KI erstellen. Ich formuliere die Aufgaben, teste die Ergebnisse und lege fest, was korrigiert werden muss.

<p>
  <picture>
    <source media="(max-width: 760px)" srcset="assets/profile/stack-mobile.svg" width="460">
    <img src="assets/profile/stack.svg" width="100%" alt="Technologien aus meinen Projekten – TypeScript, React, Next.js, Angular, Node.js, NestJS, Python, FastAPI, PostgreSQL, MySQL, MongoDB, Redis, Linux, SSH, Nginx und Docker Compose.">
  </picture>
</p>

<picture>
  <source media="(max-width: 760px)" srcset="assets/profile/decizhen-preview.jpg" width="100%">
  <img align="right" width="51%" vspace="9" src="assets/profile/decizhen-preview.jpg" alt="De’ciZhen – Vorschau der neuen Startseite mit Dienstleistungssuche und Angebotsübersicht">
</picture>

### De’ciZhen

Ein Marktplatz für lokale Dienstleistungen. Ich plane und teste den Weg von der Anfrage über Angebotsvergleich und Chat bis zum Vertrag.

[Live-Demo ↗](https://frontend-de-ci-zhen.vercel.app/) &nbsp; · &nbsp; [Frontend](https://github.com/RisinaLiliia/frontend-De-ciZhen) &nbsp; · &nbsp; [Backend](https://github.com/RisinaLiliia/Backend-De-ciZhen)

<sub>Vorschau der neuen Startseite · In Entwicklung</sub>

<details>
<summary>Architektur und Tests</summary>

```mermaid
flowchart LR
  UI["Next.js · React"] <-->|REST · Anfragen und Angebote| API["NestJS"]
  UI <-->|Socket.IO · Chat| API
  API <-->|Aufträge und Verträge| DB[(MongoDB)]
  API <-->|Sitzungen und Cache| Cache[(Redis)]
```

TypeScript und OpenAPI für die Schnittstellen, Vitest und Testing Library für Komponenten, Playwright für Tests im Browser.

</details>

### GitHub Stats API

Die API erstellt diese Grafiken aus öffentlichen GitHub-Daten. Sie prüft Benutzernamen, begrenzt parallele Anfragen, meldet erreichte GitHub-Limits und speichert die Ergebnisse fünf Minuten im Cache.

<p align="center">
  <picture>
    <source media="(max-width: 760px)" srcset="assets/profile/stats.svg" width="100%">
    <img src="assets/profile/stats.svg" width="49%" alt="GitHub-Statistiken von RisinaLiliia">
  </picture>
  <picture>
    <source media="(max-width: 760px)" srcset="assets/profile/top-langs.svg" width="100%">
    <img src="assets/profile/top-langs.svg" width="49%" alt="Sprachanteile nach Codeumfang in meinen öffentlichen Repositories">
  </picture>
</p>

<sub>Stand <!-- cards-date -->28.12.2026 · Node.js und Express · <a href="https://github.com/RisinaLiliia/RisinaLiliia/tree/main/src">Quellcode&nbsp;↗</a></sub>

---

**Kontakt** &nbsp; · &nbsp; [LinkedIn ↗](https://www.linkedin.com/in/liliiarisina/) &nbsp; · &nbsp; [E-Mail ↗](mailto:liliia.risina@gmail.com)
