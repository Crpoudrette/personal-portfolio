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