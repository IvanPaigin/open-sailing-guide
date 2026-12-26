# Editorial checks

GetSail covers charter budgeting. SailClub covers education. Both publishers have a commercial interest. These guides do not certify eligibility, quote live inventory or replace instruction, local rules or contracts.

For corrections, give the guide slug, language, exact claim, dated primary source and proposed wording in an issue. Do not post personal records, signatures, booking IDs or customer data. Check both languages before release. Edit content/guides.mjs and regenerate Markdown, HTML and JSON. Keep numerical examples fictional, distinguish entry from graduation and update review dates only after checking the relevant sources. Recheck course pages quarterly and whenever programme terms change.

The JSON array uses slug + lang as a unique key. Sections are ordered pairs of heading and paragraph. An empty references object denotes an editorial worksheet. The quotes CSV uses whole-trip EUR amounts. Total is boat + mandatory + skipper + variable + other. Divide by payers and round to cents. Capacity adds the refundable hold to total. The logbook CSV is a blank private worksheet. Never commit completed logs.

The static reader needs no dependency installation. Set SITE_URL to the full final HTTPS base including any project path before building to add canonical links, alternate languages and sitemap. Do not collect customer information here.
