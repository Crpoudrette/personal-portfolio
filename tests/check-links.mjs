/* ==========================================================================
   INTERNAL LINK VALIDATION

   PURPOSE:
   Checks the portfolio's HTML files for links pointing to
   local files that do not exist.

   HTML validation verifies document structure but does not
   guarantee that referenced files exist.

   HOW TO RUN:
   npm run check:links

   INPUT:
   HTML files in the repository's root directory.

   OUTPUT:
   - Reports broken internal links in the terminal.
   - Exit code 0 indicates success.
   - Exit code 1 indicates broken links were detected.

   USED BY:
   GitHub Actions during pull request validation.

   LIMITATIONS:
   - Does not check external website availability.
   - Does not validate fragment identifiers.
   - Does not inspect dynamically generated links.
   - Uses a regular expression rather than a full HTML parser.
   ========================================================================== */
/* ==========================================================================
   1. MODULE IMPORTS

   Loads Node.js filesystem and path utilities.

   These built-in modules allow the script to read HTML
   files and resolve links to local file paths.
   ========================================================================== */

import fs from "node:fs";
import path from "node:path";

/* ==========================================================================
   2. INITIALIZATION

   Identifies the repository's working directory and
   collects HTML files from its root.

*  The error counter tracks how many broken links are found.
   ========================================================================== */
const root = process.cwd();

const pages = fs.readdirSync(root)
    .filter(file => file.endsWith(".html"));

let errors = 0;

/* ==========================================================================
   3. HTML LINK PROCESSING

   Reads each HTML file and searches for href attributes.

   Local links are resolved relative to their source file.
   External links and page-only anchors are excluded.

   Missing local destinations are recorded as errors.
   ========================================================================== */
for (const page of pages) {
    const filePath = path.join(root, page);
    const html = fs.readFileSync(filePath, "utf8");

    // Find href attributes in the HTML.
    const linkPattern = /\bhref\s*=\s*(["'])(.*?)\1/gi;

    for (const match of html.matchAll(linkPattern)) {
        const href = match[2];

        // Ignore empty links and page-only anchors.
        if (!href || href.startsWith("#")) {
            continue;
        }

        // Ignore external URLs and special protocols.
        if (
            /^(https?:|mailto:|tel:|\/\/)/i.test(href)
        ) {
            continue;
        }

        // Remove query strings and fragment identifiers.
        const cleanHref = href.split(/[?#]/)[0];

        // Resolve the destination relative to the HTML file.
        const destination = path.resolve(
            path.dirname(filePath),
            cleanHref
        );

        if (!fs.existsSync(destination)) {
            console.error(
                `BROKEN LINK: ${page} -> ${href}`
            );

            errors++;
        }
    }
}

/* ==========================================================================
   4. VALIDATION RESULTS

   Reports whether broken links were detected.

   A nonzero exit code causes GitHub Actions to mark
   the validation step as failed.

   This allows branch protection to prevent merging
   changes that introduce broken internal links.
   ========================================================================== */
if (errors > 0) {
    console.error(`${errors} broken link(s) found.`);
    process.exitCode = 1;
} else {
    console.log("All internal links are valid.");
}