<p align="right">
  <img align="left" src="assets/profile/monogram.svg" width="46" alt="">
  <a href="https://www.linkedin.com/in/liliiarisina/">LinkedIn</a> &nbsp; &nbsp;
  <a href="mailto:liliia.risina@gmail.com">E-Mail</a>
</p>

# <img src="assets/profile/liliia-risina.svg" width="420" alt="Liliia Risina – Full-Stack-Entwicklerin">

Ich arbeite mit **TypeScript** an Frontend und Backend. Für meinen Marktplatz [De’ciZhen](https://frontend-de-ci-zhen.vercel.app/) gestalte ich die Oberfläche, entwickle die API und teste die Abläufe im Browser.

## Tech Stack

<picture>
  <source media="(max-width: 760px)" srcset="assets/profile/stack-mobile.svg" width="440">
  <img src="assets/profile/stack.svg" alt="Frontend mit JavaScript, TypeScript, React, Next.js, Angular, HTML, SCSS und Tailwind CSS. Backend mit Node.js, NestJS, Express, REST API und Socket.IO. Datenbanken MongoDB und Redis. Testing mit Vitest, Testing Library, Playwright und ESLint. Tools und Deployment mit Git, GitHub, Postman, Swagger, Figma, Vercel und Render.">
</picture>

## Ausgewählte Projekte

<picture>
  <source media="(max-width: 760px)" srcset="assets/profile/decizhen-preview.jpg" width="100%">
  <img align="right" width="49%" vspace="10" src="assets/profile/decizhen-preview.jpg" alt="De’ciZhen – Neue Startseite mit Dienstleistungssuche und Workspace-Vorschau">
</picture>

### De’ciZhen

Wer eine Dienstleistung vor Ort sucht, stellt eine Anfrage, vergleicht Angebote und klärt Fragen im Chat. Den Vertrag schließen beide Seiten direkt auf der Plattform ab.

**[Live-Demo ↗](https://frontend-de-ci-zhen.vercel.app/)** &nbsp; · &nbsp; [Frontend](https://github.com/RisinaLiliia/frontend-De-ciZhen) &nbsp; · &nbsp; [Backend](https://github.com/RisinaLiliia/Backend-De-ciZhen)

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

Im Frontend nutze ich TanStack Query und Zustand. Die Schnittstellen dokumentiere ich mit OpenAPI. Komponenten teste ich mit Vitest und Testing Library, komplette Abläufe im Browser mit Playwright.

</details>

### GitHub Stats API

Meine API erstellt aus öffentlichen GitHub-Daten SVGs und hält sie fünf Minuten im Cache. Sie prüft Benutzernamen, begrenzt parallele Anfragen und meldet, wenn das GitHub-Limit erreicht ist.

<p align="center">
  <picture>
    <source media="(max-width: 760px)" srcset="assets/profile/stats.svg" width="100%">
    <img src="assets/profile/stats.svg" width="49%" vspace="3" alt="GitHub-Statistiken von RisinaLiliia">
  </picture>
  <picture>
    <source media="(max-width: 760px)" srcset="assets/profile/top-langs.svg" width="100%">
    <img src="assets/profile/top-langs.svg" width="49%" vspace="3" alt="Sprachanteile nach Codeumfang in meinen öffentlichen Repositories">
  </picture>
</p>

<sub>Node.js · Express · Stand <!-- cards-date -->28.12.2026 · <a href="https://github.com/RisinaLiliia/RisinaLiliia/tree/main/src">Quellcode ↗</a></sub>

---

*Ich freue mich auf den Austausch über Webentwicklung.*

[E-Mail](mailto:liliia.risina@gmail.com) &nbsp; · &nbsp; [LinkedIn](https://www.linkedin.com/in/liliiarisina/)
