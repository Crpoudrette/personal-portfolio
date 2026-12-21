# Personal Portfolio

A personal portfolio website documenting my journey learning
software development, automation, cloud technologies, and
artificial intelligence through projects that solve real-world
problems in my personal life.

## 1. Purpose

This portfolio serves two primary purposes:

1. Showcase personal technology projects and the skills developed
   while building them.
2. Provide a practical environment for learning software development,
   Git, GitHub, automated testing, and deployment.

Rather than recreating workplace scenarios, the projects focus on
personal productivity, hobbies, financial management, and homelab
automation.

## 2. Current Features

The website currently includes:

- Homepage introducing my technical interests
- About page
- Projects page
- Responsive project cards
- Shared CSS styling
- Navigation between pages
- Automated HTML validation
- Automated internal link checking
- GitHub Actions continuous integration
- GitHub Pages hosting
- Responsive layouts optimized for mobile, tablet, and desktop screens

## 3. Technologies

| Technology | Purpose |
|---|---|
| HTML | Website structure and content |
| CSS | Styling and responsive layout |
| JavaScript | Custom automated link validation |
| Node.js | JavaScript runtime for development tools |
| npm | Dependency management and development scripts |
| Git | Local version control |
| GitHub | Remote repository and development workflow |
| GitHub Actions | Automated validation |
| GitHub Pages | Static website hosting |

### Visual Design

The portfolio uses a lightweight CSS design system built
with custom properties.

The design system centralizes:

- Brand colors
- Background and text colors
- Spacing
- Border styling - Card appearance
- Interactive states

The site also includes responsive layouts and reduced-motion
support to improve usability across decices.

## 4. Repository Structure

```text
personal-portfolio/
|
|-- .github/
|   `-- workflows/
|       `-- validate.yml
|
|-- css/
|   `-- styles.css
|
|-- images/
|   `-- projects/
|       `-- receipt-architecture.png
|
|-- projects/
|   `-- receipt-intelligence.html
|
|-- tests/
|   `-- check-links.mjs
|
|-- index.html
|-- about.html
|-- projects.html
|
|-- package.json
|-- package-lock.json
|-- .gitignore
|-- .gitattributes
|-- README.md
```

### Important Files

**index.html**

The homepage and entry point for the website.

**about.html**

Contains additional information about my background and
technical interests.

**projects.html**

Displays the personal technology projects I'm building.

**css/styles.css**

Provides shared styling across the website.

**tests/check-links.mjs**

Checks internal HTML links for missing local files.

**package.json**

Defines npm scripts and development dependencies.

**package-lock.json**

Records the resolved dependency versions used for
reproducible installations.

**.github/workflows/validate.yml**

Defines the automated validation workflow executed
by GitHub Actions.

**projects/receipt-intelligence.html**

Documents the Receipt Intelligence personal finance project,
including its purpose, technologies, architecture, development
progress, challenges, and planned improvements.

## 5. Prerequisites

To work on this project locally, install:

- Git
- Node.js
- npm
- Visual Studio Code

GitHub Desktop is optional but recommended for beginners
who prefer a graphical interface for Git operations.

## 6. Getting Started

### Clone the Repository

Using GitHub Desktop:

1. Open GitHub Desktop.
2. Select File > Clone Repository.
3. Select personal-portfolio.
4. Choose a local directory.
5. Select Clone.

Alternatively, use Git:

```powershell
# Download the repository to your computer.
git clone https://github.com/Crpoudrette/personal-portfolio.git

# Move into the repository directory.
cd personal-portfolio
```

### Install Dependencies

Open the repository in Visual Studio Code.

Open a terminal and run:

```powershell
# Install the exact dependencies recorded in package-lock.json.
npm ci
```

This recreates the local node_modules directory.

The directory is excluded from Git through .gitignore because
the dependencies can be recreated when needed.

## 7. Running the Website Locally

The portfolio currently uses static HTML and CSS.

No application server is required for basic local viewing.

To view the website:

1. Open the repository in Windows File Explorer.
2. Open index.html in a web browser.

The homepage should display with the shared CSS styling.

Navigation links should allow movement between Home,
About, and Projects.

## 8. Automated Validation

The repository includes two npm validation commands.

### HTML Validation

Run:

```powershell
# Check HTML files for structural and syntax problems.
npm run validate
```

This uses html-validate to detect issues such as:

- Invalid HTML nesting
- Missing required elements
- Improperly encoded characters
- Other HTML structure problems

### Internal Link Validation

Run:

```powershell
# Check local HTML links for missing destination files.
npm run check:links
```

This executes the custom JavaScript link checker.

The checker:

1. Reads HTML files in the repository root.
2. Identifies href attributes.
3. Ignores external URLs and page-only anchors.
4. Resolves local file paths.
5. Reports missing destination files.
6. Returns a failure exit code when broken links exist.

### Current Limitations

The internal link checker does not currently:

- Verify external websites are reachable
- Validate fragment identifiers
- Inspect JavaScript-generated links
- Parse every possible HTML construct

These limitations are documented in the source file.

## 9. Development Workflow

Changes are developed using GitHub Issues, feature branches,
Pull Requests, and automated validation.

The standard workflow is:

1. Create a GitHub Issue describing the change.
2. Create a feature branch from main.
3. Make and test changes locally.
4. Commit meaningful changes.
5. Push the feature branch to GitHub.
6. Open a Pull Request targeting main.
7. Review the changes.
8. Wait for required validation checks.
9. Merge the Pull Request.
10. Verify the production website.
11. Pull the updated main branch locally.
12. Delete the completed local feature branch.

### Branch Naming

Examples:

```text
feature/project-details
fix/navigation-links
docs/update-readme
test/html-validation
```

### Commit Messages

Commit messages should describe the change being made.

Examples:

```text
Add project card structure
Style project cards
Fix broken navigation link
Document portfolio stylesheet
```

Avoid vague messages such as:

```text
Updated files
Changes
Fix stuff
```

## 10. Continuous Integration

GitHub Actions automatically validates Pull Requests
targeting main.

The workflow is defined in:

```text
.github/workflows/validate.yml
```

The workflow:

1. Checks out the repository.
2. Sets up Node.js.
3. Installs dependencies using npm ci.
4. Verifies required website files exist.
5. Runs HTML validation.
6. Runs internal link validation.
7. Reports success or failure.

The main branch is protected using a GitHub ruleset.

The ruleset requires Pull Requests and successful validation
before changes can be merged.

## 11. Deployment

The portfolio is hosted using GitHub Pages.

The website is deployed from the main branch.

When a Pull Request is merged into main:

1. GitHub Pages detects the updated source.
2. The website deployment begins.
3. GitHub publishes the updated static files.
4. The live website reflects the new version.

Changes made locally or pushed only to feature branches
do not automatically update the production website.

### Custom Domain and HTTPS

The portfolio is hosted through GitHub Pages and uses
[poudrette.net](https://poudrette.net) as its primary domain.

- **Domain registrar and DNS provider:** GoDaddy
- **Hosting:** GitHub Pages
- **DNS:** GitHub Pages A records and a www CNAME
- **HTTPS:** Enforced using a GitHub-managed TLS certificate
- **Deployment source:** The main branch

Changes merged into main trigger the GitHub Pages deployment process.

## 12. Planned Projects

### Receipt Intelligence

A personal finance system that uses AI-assisted receipt
processing to extract transaction and line-item information.

Planned capabilities include:

- Receipt image processing
- Structured data extraction
- Purchase categorization
- Duplicate detection
- Spending analysis
- Financial dashboards

### D&D Campaign Wiki

A wiki-style platform for managing a persistent Dungeons
& Dragons campaign world.

Planned capabilities include:

- Campaign lore
- Locations and characters
- Factions
- Historical timelines
- Session records
- Search
- AI-assisted knowledge retrieval

### Personal Assistant Agent

An agentic system for identifying useful information
from personal communications.

Planned capabilities include:

- Appointment detection
- Reservation detection
- Calendar recommendations
- Duplicate-event prevention
- Human approval workflows
- Automated scheduling for approved scenarios

### Homelab Automation

Tools and workflows for managing my personal homelab.

Potential capabilities include:

- System inventory
- Health monitoring
- Backup validation
- PowerShell automation
- Infrastructure documentation
- Monitoring dashboards

## 13. Future Improvements

Potential portfolio enhancements include:

- Dedicated project-detail pages
- Automated CSS validation
- Accessibility testing
- Additional JavaScript functionality
- Automated dependency updates
- Security scanning
- Custom domain
- Project screenshots and architecture diagrams

## 14. Learning Objectives

This project is intended to build practical experience with:

- Version control
- Software development workflows
- Web development
- Automated testing
- CI/CD
- Technical documentation
- Dependency management
- Deployment
- Debugging
- Software maintainability

As the portfolio evolves, it will document both completed
projects and the technical decisions made during development.