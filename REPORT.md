# Nagarik Sewa: E-Governance Portal Demonstration

> **Report note:** This project is an independent e-governance showcase. It is not an official Government of Nepal website, is not affiliated with a government agency, and does not provide official service instructions.

## 1. Executive summary

Nagarik Sewa is a responsive, bilingual website concept that demonstrates how citizens might find public-service information in one place. It provides a home page, searchable service directory, individual service guides, a sample application tracker, and a notice board. The interface supports English and Nepali and is designed to work on desktop and mobile screens.

The project is a front-end demonstration. It uses fictional service guidance, notices, and application statuses. There is no backend, government-system integration, real application submission, or collection of personal information.

## 2. Introduction

Citizens may need to consult several offices or sources to understand a public service, prepare documents, or find out what to do next. A digital portal can make those journeys easier to understand by organizing information consistently and providing clear navigation.

This project demonstrates that idea through a small citizen-facing portal. Its layout uses familiar public-service design conventions—prominent service links, short guidance, notices, and status lookup—while presenting itself clearly as a demonstration rather than an official government service.

## 3. Project objectives

- Provide a clear starting point for finding example public services.
- Organize sample services into searchable categories.
- Show the kind of preparation guidance a service page could provide.
- Demonstrate a simple application-reference lookup interaction.
- Offer an English/Nepali language toggle.
- Make the main navigation and actions usable across multiple pages.
- Adapt the layout for both desktop and mobile screens.
- Clearly label fictional information and avoid asking for personal data.

## 4. Intended audience

The site is intended for a classroom presentation, project demonstration, or report about e-governance interface concepts. It can help explain how service discovery, application-status information, notices, and bilingual support might fit together in a citizen portal.

It is **not** intended for citizens to use for real government services.

## 5. Pages and navigation

The shared navigation links to the service directory, notices, and application tracker. The site logo returns to the home page. Service cards open their own guide page, and the guide links onward to application tracking.

| Page | File | Purpose |
|---|---|---|
| Home | `index.html` | Introduces the concept and highlights services, tracking, and notices. |
| Services | `services.html` | Shows the service directory with search and category filters. |
| Service guide | `service.html?id=...` | Shows sample preparation guidance for the selected service. |
| Application tracking | `track.html` | Displays a clearly labeled mock status for a typed reference number. |
| Notices | `notices.html` | Presents fictional notices with links to related portal pages. |

Available service IDs are `national-id`, `passport`, `birth`, `business`, `allowance`, and `land`.

## 6. Main features

### 6.1 Service directory

The directory contains six sample services covering identity, business, and community topics. Visitors can search by service name or related keywords, or filter by category. Selecting **View service** opens the corresponding guide page.

### 6.2 Individual service guides

Each guide has a short description and a three-step preparation checklist. The guidance is illustrative only; it directs visitors to confirm current requirements with the relevant office. An additional link leads to the sample application tracker.

### 6.3 Application tracker

Visitors can enter a reference string and submit the form to display a sample status. The result is generated in the browser and is not checked against any real application system. The page warns visitors not to enter real personal information.

### 6.4 Notices

The notice board contains sample service updates, a citizen guide, and a preparation tip. Each notice links to a related page in the demonstration. The notice content is fictional and is not an announcement from a government office.

### 6.5 English and Nepali

The language button switches the interface between English and Nepali. The selection is stored in the browser so that it remains selected while navigating between the pages on the same site.

### 6.6 Responsive layout and interaction

The layout adjusts for narrower screens, including a mobile navigation layout and a two-column service-card layout. Links and buttons use standard browser controls, visible keyboard focus styling is provided, and the service search can be focused with the `/` key when the user is not already typing in a text field.

## 7. Typical user journey

1. Open the home page and select **Explore services** or **Services**.
2. Search or filter the directory to find a sample service.
3. Select **View service** to read its guide and checklist.
4. Follow the guide’s link to the tracking page.
5. Enter a demonstration reference such as `NS-DEMO-1048` to display a mock status.
6. Use **Notices** to browse the sample notice board, or switch the interface language at any point.

## 8. Implementation overview

The project is a static front-end site made with HTML, CSS, and browser JavaScript. It has no package installation, build step, backend, or external service dependency.

| File | Responsibility |
|---|---|
| `index.html` | Home page markup and featured portal content. |
| `services.html` | Searchable and filterable service directory. |
| `service.html` | Shared template for individual service-guide pages. |
| `track.html` | Application tracking form and sample result area. |
| `notices.html` | Notice board and related navigation links. |
| `logo.svg` | Shared custom mountain-and-sun portal icon. |
| `styles.css` | Shared visual design, responsive layout, and interaction states. |
| `app.js` | Service content, language toggle, search/filter behavior, guide rendering, and mock tracker behavior. |

Service information is defined in `app.js` and rendered into the directory and guide template. The tracker status is assembled in the browser; it is not retrieved from a server.

## 9. Privacy and accuracy considerations

- The portal is prominently labeled as a demonstration and not an official government website.
- Service guides and notices are sample content and may not reflect current procedures.
- The tracker is simulated and does not query government records.
- The project has no account, database, submission endpoint, or application API.
- Visitors should not enter real personal or application details into the demo.

Before adapting this concept for real public use, the responsible agency would need to verify all service instructions, provide accessible and secure data handling, and connect only to approved government systems.

## 10. Running the project

From the project directory, start Python's built-in local web server:

```bash
python3 -m http.server 8000
```

Open **http://localhost:8000** in a browser. Stop the server by pressing `Ctrl+C` in the terminal.

The pages can also be opened directly as files, but using the local server is recommended for consistent navigation and browser behavior.

## 11. Validation performed

The project was checked for JavaScript syntax, unique page element IDs, local page links and assets, and balanced CSS blocks. The five HTML pages were also requested from the local web server and returned successfully.

These checks confirm the static pages and their links load; they do not replace formal accessibility testing, usability testing with citizens, or testing against a production government service.

## 12. Screenshot checklist

**Replace each placeholder below with a screenshot from the running site.** Keep the caption, use a readable browser zoom, and avoid capturing personal information. For example, replace a placeholder with `![Home page screenshot](screenshots/home.png)` after saving the image at that path.

### Screenshot 1 — Home page

> **[INSERT SCREENSHOT 1 HERE: Home page at desktop size]**  
> Capture the top of `http://localhost:8000`, including the demo disclaimer, header navigation, hero, and service highlights. Suggested viewport: 1440 × 900.

### Screenshot 2 — Service directory

> **[INSERT SCREENSHOT 2 HERE: Service directory with search and filters]**  
> Open `services.html`. Show the search field, category filters, and service cards.

### Screenshot 3 — Individual service guide

> **[INSERT SCREENSHOT 3 HERE: A service guide page]**  
> Select a service card, for example **National ID card**. Capture the guide title, preparation checklist, disclaimer, and tracking link.

### Screenshot 4 — Application tracking result

> **[INSERT SCREENSHOT 4 HERE: Mock application status]**  
> Open `track.html`, enter `NS-DEMO-1048`, submit the form, and capture the result with its demo label visible.

### Screenshot 5 — Notices

> **[INSERT SCREENSHOT 5 HERE: Notice board]**  
> Open `notices.html` and capture the three sample notices and their navigation links.

### Screenshot 6 — Nepali interface

> **[INSERT SCREENSHOT 6 HERE: A page displayed in Nepali]**  
> Use the language toggle and capture a page with the Nepali navigation and content visible.

### Screenshot 7 — Mobile layout

> **[INSERT SCREENSHOT 7 HERE: Mobile service directory]**  
> Use a narrow viewport, such as 390 × 844, and capture the responsive header, service filters, and cards.

## 13. Limitations and future improvements

The current version is a static concept, not a production e-governance service. Potential next steps for a more complete prototype include:

- Add reviewed, authoritative service information and clear ownership for updates.
- Expand the Nepali translation review and test usability with native speakers.
- Add accessibility testing with keyboard-only navigation and assistive technologies.
- Connect to a secure backend only if an authorized agency and approved API are available.
- Add real authentication, privacy notices, consent, audit logging, and secure handling before any personal data is processed.
- Add a content-management workflow for verified notices and service changes.
- Conduct usability testing with citizens, including people using mobile devices or assistive technology.

## 14. Conclusion

Nagarik Sewa demonstrates how a citizen-oriented portal can bring service discovery, step-by-step guidance, notices, and application-status information into a small, navigable experience. Its separate pages, bilingual toggle, responsive layout, and clickable service flows make the concept easy to demonstrate and document. All operational content and status results remain fictional, so the project should be presented as a prototype rather than an official service.
