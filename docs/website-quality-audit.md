# Website Quality Audit

## Purpose

Document the portfolio's performance, accessibility,
best-practice, and SEO audit results.

## Audit Environment

- Website: https://poudrette.net
- Hosting: GitHub Pages
- Browser:
- Audit tool: Lighthouse
- Audit date:

## Initial Lighthouse Results

### Mobile

| Category | Score |
|---|---:|
| Performance | 99 |
| Accessibility | 94 |
| Best Practices | 92 |
| SEO | 90 |

### Desktop

| Category | Score |
|---|---:|
| Performance | 100 |
| Accessibility | 94 |
| Best Practices | 92 |
| SEO | 90 |

### Receipt Intelligence Page (Mobile)

| Category | Score |
|---|---:|
| Performance | 99 |
| Accessibility | 95 |
| Best Practices | 92 |
| SEO | 91 |

## Findings

| Finding | Impact | Priority | Proposed Action |
|---|---|---|---|
| Inefficient cache lifetimes | Performance | High | None at this time |
| Requests blocking the page's initial render | Performance | High | None at this time |
| Large network dependency tree - Chained critical requests | Performance | High | None at this time |
| High download time of images | Performance | Medium | None at this time. Image is only 41KB |
| Unused JavaScript present | Performance | High | RNone at this time | 
| Large network payload size | Performance | High | None at this time | 
| Possible layout shifts due to non-explicit width and height to images | Performance | Medium | Set explicit width and height |
| Unused CSS present | Performance | Medium | None at this time |
| Background and foreground colors do not have a sufficient contrast ratio | Accessibility | High | Change the background and text of the project status elements |
| Browser errors were logged to the console | Best Practices | High | Resolve the error with /favicon.ico:1 - Failed to load resource: the server responded with a status of 404 () |
| Issue was logged in the "Issues" panel in Chrome Devtools | Best Practices | High | None at this time. Testing using InPrivate revealed the issue went away, indicating an issue likely due to a browser extension. |
| Document does not have a meta description | SEO | High | Create meta descriptions | 

## Follow-Up Issues

| Issue | Priority |
|---|---|---|
| [Insufficient color contrast](https://github.com/Crpoudrette/personal-portfolio/issues/39) | High |
| [Missing favicon](https://github.com/Crpoudrette/personal-portfolio/issues/40) | High |
| [Missing meta descriptions](https://github.com/Crpoudrette/personal-portfolio/issues/41) | High |
| [Missing explicit image dimensions](https://github.com/Crpoudrette/personal-portfolio/issues/42) | Medium |

## Retesting

Record updated scores after improvements are deployed.