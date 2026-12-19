/* ==========================================================================
   INTERNAL LINK VALIDATION

   PURPOSE:
   Recursively checks HTML files throughout the portfolio for
   internal links pointing to missing local files.

   HTML validation checks document structure but does not
   guarantee that referenced files exist.

   HOW TO RUN:
   npm run check:links

   INPUT:
   HTML files located in the repository and its subdirectories.

   OUTPUT:
   - Reports broken internal links.
   - Returns exit code 0 when all checked links are valid.
   - Returns exit code 1 when broken links are detected.

   LIMITATIONS:
   - Does not check external website availability.
   - Does not validate fragment identifiers.
   - Does not inspect JavaScript-generated links.
   - Uses a regular expression rather than a full HTML parser.
   ========================================================================== */


/* ==========================================================================
   1. MODULE IMPORTS
   ========================================================================== */

// Node.js built-in modules for reading files and resolving paths.
import fs from "node:fs";
import path from "node:path";


/* ==========================================================================
   2. CONFIGURATION
   ========================================================================== */

// Start searching from the directory where the npm command runs.
// For this project, that should be the repository root.
const root = process.cwd();

// Directories containing generated files or Git metadata should
// not be included in website validation.
const excludedDirectories = new Set([
    "node_modules",
    ".git"
]);

// Store the HTML files discovered during directory traversal.
const pages = [];

// Count broken links so the script can report all errors
// instead of stopping after the first failure.
let errors = 0;


/* ==========================================================================
   3. RECURSIVE HTML FILE DISCOVERY
   ========================================================================== */

/**
 * PURPOSE:
 * Searches a directory and its subdirectories for HTML files.
 *
 * INPUT:
 * directory - Absolute path to the directory being searched.
 *
 * OUTPUT:
 * Adds discovered HTML file paths to the pages array.
 */
function findHtmlFiles(directory) {

    // Read directory entries and identify whether each entry
    // is a file or another directory.
    const entries = fs.readdirSync(directory, {
        withFileTypes: true
    });

    for (const entry of entries) {

        // Build the full path to the current directory entry.
        const fullPath = path.join(directory, entry.name);

        if (entry.isDirectory()) {

            // Skip dependency folders and Git's internal database.
            if (excludedDirectories.has(entry.name)) {
                continue;
            }

            // Search the subdirectory using the same function.
            // This is recursion: a function calling itself.
            findHtmlFiles(fullPath);

        } else if (
            entry.isFile() &&
            entry.name.endsWith(".html")
        ) {

            // Record the HTML file for later validation.
            pages.push(fullPath);
        }
    }
}


/* ==========================================================================
   4. DISCOVER HTML FILES
   ========================================================================== */

// Begin the recursive search from the repository root.
findHtmlFiles(root);

// Sort files so results appear in a consistent order.
pages.sort();

console.log(`Found ${pages.length} HTML file(s) to check.`);


/* ==========================================================================
   5. VALIDATE INTERNAL LINKS
   ========================================================================== */

// Process every HTML file discovered in the repository.
for (const filePath of pages) {

    // Read the current HTML file as text.
    const html = fs.readFileSync(filePath, "utf8");

    // Display the file path relative to the repository root.
    // This makes error messages easier to read.
    const relativeFile = path.relative(root, filePath);

    // Find quoted href attributes in the HTML source.
    //
    // This is a regular expression, which searches text
    // for patterns rather than exact strings.
    const linkPattern = /\bhref\s*=\s*(["'])(.*?)\1/gi;

    for (const match of html.matchAll(linkPattern)) {

        // The second captured group contains the href value.
        const href = match[2];

        // Ignore empty links and links pointing to an anchor
        // within the current page.
        if (!href || href.startsWith("#")) {
            continue;
        }

        // External links and special protocols are outside
        // the scope of this local-file validation script.
        if (/^(https?:|mailto:|tel:|\/\/)/i.test(href)) {
            continue;
        }

        // Remove query parameters and fragment identifiers.
        //
        // Example:
        // projects.html#overview becomes projects.html
        const cleanHref = href.split(/[?#]/)[0];

        // Resolve the destination relative to the HTML file
        // containing the link.
        //
        // This is important for nested pages using ../
        // to reference files in parent directories.
        const destination = path.resolve(
            path.dirname(filePath),
            cleanHref
        );

        // Report links whose destination does not exist.
        if (!fs.existsSync(destination)) {

            console.error(
                `BROKEN LINK: ${relativeFile} -> ${href}`
            );

            errors++;
        }
    }
}


/* ==========================================================================
   6. VALIDATION RESULTS
   ========================================================================== */

// A nonzero exit code tells npm and GitHub Actions that
// validation failed.
//
// We report all broken links before returning the failure.
if (errors > 0) {

    console.error(`${errors} broken link(s) found.`);

    process.exitCode = 1;

} else {

    console.log("All internal links are valid.");
}