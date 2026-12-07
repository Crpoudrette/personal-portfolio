/**
 * INTERNAL LINK VALIDATION
 *
 * PURPOSE:
 * Checks the portfolio's HTML files for broken internal links.
 * HTML validation verifies document structure but does not
 * guarantee that referenced pages or files actually exist.
 * This script catches those missing destinations before
 * changes are merged into the main branch.
 *
 * HOW TO RUN:
 * npm run check:links
 *
 * INPUT:
 * HTML files located in the repository's root directory.
 *
 * OUTPUT:
 * - Reports broken internal links in the terminal.
 * - Returns exit code 0 when all checked links are valid.
 * - Returns exit code 1 when broken links are detected.
 *
 * USED BY:
 * GitHub Actions during pull request validation.
 *
 * LIMITATIONS:
 * - Does not check external website availability.
 * - Does not validate fragment identifiers (#section-name).
 * - Does not inspect dynamically generated JavaScript links.
 * - Uses a regular expression rather than a complete HTML parser.
 * - Designed for the portfolio's current static HTML structure.
 */

import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

const pages = fs.readdirSync(root)
    .filter(file => file.endsWith(".html"));

let errors = 0;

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

if (errors > 0) {
    console.error(`${errors} broken link(s) found.`);
    process.exitCode = 1;
} else {
    console.log("All internal links are valid.");
}