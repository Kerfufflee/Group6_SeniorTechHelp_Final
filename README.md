# Simple Finance Tracker

A very basic three-page class project made with HTML, JavaScript, and a small shared CSS file. No packages, account, internet connection, database, or server is needed to run this version.

## Run it locally

1. Download Finance_Tracker_Basic.zip.
2. On Windows, right-click the ZIP and choose **Extract All**, then **Extract**. On macOS, double-click the ZIP to extract it.
3. Open the extracted Finance_Tracker_Basic folder.
4. Double-click **index.html**. If it opens in a text editor, right-click it and choose **Open with**, then your web browser.
5. Use the Home, Finance Tracker, and Budget links at the top of the page.

Open the extracted files, not files still inside the ZIP. Keep all project files together so the links, styles, and scripts work. There is no command to run and nothing to install. The browser's address will start with file:// when opening the HTML directly.

## Pages

| Page | What it does |
| --- | --- |
| index.html | Home page with an explanation and example to try |
| tracker.html | Add income and expenses, calculate totals and balance, and remove transactions |
| budget.html | Enter income and spending plans; calculate expenses and remaining budget |

Use fictional information for the classroom demo. Entries reset when you reload, leave, or return to a page. The tracker and budget are separate exercises and do not share information. All amounts are in US dollars. A tracker transaction must be greater than zero; budget fields can be zero. Individual amounts have a maximum of $1,000,000 and allow two decimal places.

## Try the tracker

1. Open Finance Tracker.
2. Enter Part-time job, choose Income, enter 500, and click Add transaction.
3. Enter Groceries, choose Expense, enter 40, and click Add transaction.
4. The totals should be income $500.00, expenses $40.00, and balance $460.00.
5. Click Remove next to Groceries. The balance should return to $500.00.
6. Try submitting an empty field or a negative amount to demonstrate input validation.

## Try the budget

1. Open Budget.
2. Enter monthly income 1500, housing 700, food 200, transportation 100, and other 50.
3. Click Calculate budget.
4. Planned expenses should be $1,050.00 (displayed as $1050.00), with $450.00 remaining.
5. Change housing to 1200 and calculate again. The page should report that the plan is over budget by $50.00.

## Editing the project

Open the extracted folder in your code editor. Save an edited file, then refresh the browser to see the change. HTML controls content, CSS controls appearance, and JavaScript responds to the forms. The code includes short comments. Money is stored as whole cents during calculations to avoid decimal addition errors.

## Suggested three-person work split

| Member | Own these files | Supporting work |
| --- | --- | --- |
| Member 1 — add name | index.html and styles.css | README, shared navigation, introduction |
| Member 2 — add name | tracker.html and tracker.js | Tracker testing, final summary, tracker demonstration |
| Member 3 — add name | budget.html and budget.js | Budget testing, contributions/credits, ZIP coordination |

Everyone should review the code, test another person's page, take screenshots, and explain their own work. These are suggested responsibilities, not a claim that the members wrote this generated starter.

To begin with GitHub, add the contents of this folder to your shared repository and have each member clone it. Use separate task branches, review each other's changes, and keep one person coordinating styles.css. This download has not been uploaded to a GitHub repository.

## Project status and credits

This is a starter version with working browser interactions. It has no login, saved records, shared accounts, bank connection, or real payment features. The money calculations are demonstrations, not a financial service.

AI assistance: This starter's HTML, CSS, JavaScript, and documentation were generated with ChatGPT/Codex. Review, understand, and adapt the code, and disclose assistance according to your course policy. No external templates, images, fonts, or JavaScript libraries are used by the website.

Before your final class submission, add the project title/group number/member names, original proposal and design materials, final summary, actual member contributions, screenshots, and completed test results. Include presentation materials if used. This starter alone is not the complete assignment submission.

Rename the final project folder using the assignment's GroupNumber_ProjectName_Final format, ZIP it, and test the newly extracted ZIP before submitting it.
