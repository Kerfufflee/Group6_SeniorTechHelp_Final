# Senior Tech Help

A basic three-page class project for senior citizens to request technical help in person, by phone, or through an online video meeting. It uses HTML, JavaScript, and one small shared CSS file. You can change the project name throughout the files.

This is a working browser demo, not a real booking service. Nothing is sent, saved, or booked. There is no account system, database, email service, or live appointment calendar.

## Run the website locally

1. Download **Senior_Tech_Help_Initial_Commit.zip**.
2. On Windows, right-click the ZIP and choose **Extract All**, then **Extract**.
3. Open the extracted folder containing the website files.
4. Double-click **index.html**. If it opens in a text editor, right-click it and choose **Open with**, then your web browser.
5. Use the navigation links to open the other pages.

Keep all files together and open the extracted files, not the files still inside the ZIP. No installation, server, terminal command, or internet connection is needed to use this demo. JavaScript must be enabled in your browser. A real online video meeting would require an internet connection, but this website does not start one.

## Pages and files

| File | Purpose |
| --- | --- |
| index.html | Home page introducing the service and appointment options |
| schedule.html | Appointment request form and example confirmation |
| schedule.js | Form validation, meeting-specific fields, and confirmation behavior |
| help.html | Appointment preparation and expandable common questions |
| styles.css | Shared appearance, readable text, and keyboard focus styles |

## What the appointment form does

- Accepts a name, phone number, meeting type, preferred date/time, and description of the issue.
- Offers **In person**, **Phone call**, and **Online video meeting**.
- Shows and requires an email address only for an online video meeting.
- Checks required fields, phone number format, email format when needed, and a future date/time.
- Shows an example request summary on the same page.
- Lets you clear the form or edit the details and create a new example summary.

The times are sample choices, not live availability. Dates and times use the device's local time. A time later today is allowed; a past date or time is not. No meeting location, call, email, or video link is arranged.

Entered information is temporary. Leaving, reloading, or returning to the page resets the form and summary. Use made-up details for the classroom demonstration; do not enter passwords or payment information.

## Try a fictional appointment

1. Open **Schedule an Appointment**.
2. Enter the name **Pat Example**.
3. Enter the phone number **+1 (202) 555-0147**.
4. Choose **Online video meeting**.
5. Enter **pat@example.com** in the email field that appears.
6. Choose tomorrow's date and **10:00 AM**.
7. Enter **I need help making video calls on my tablet.**
8. Select **Create demo request** and review the summary below the form.
9. Change the meeting type to **Phone call**. The email field should disappear; create the demo request again to update the summary.
10. Select **Clear form** to start over.

Also try a missing required field, a phone number containing letters, and a past date/time to demonstrate validation.

## Suggested three-person work split

| Member | Files to own | Supporting responsibilities |
| --- | --- | --- |
| Member 1 — add name | index.html and styles.css | README, shared navigation, home page presentation |
| Member 2 — add name | schedule.html and schedule.js | Form validation, appointment demonstration, explanation of the JavaScript |
| Member 3 — add name | help.html | Testing/credits coordination, preparation information, FAQ demonstration |

These are suggested responsibilities for further work, not claims that the members wrote this generated starter. Each person should review their code, test another member's page, document their actual contribution, and speak during the presentation. Have Member 1 coordinate shared CSS changes to reduce conflicts.

## Initial GitHub commit

Add the extracted source files to your group's repository so everyone can view and edit the code. Do not use the ZIP as a substitute for adding the individual source files. If you are replacing the old finance starter, remove its unused tracker and budget files from the repository.

Suggested commit message: **Add senior tech help appointment demo**

This ZIP does not create or update a GitHub repository for you. Once the files are committed, each member can work on a separate task branch and have a teammate review the changes before merging them.

To edit the website, open the project folder in your code editor, save your changes, and refresh the browser. No build step is required.

## Credits and class submission

AI assistance: This starter's HTML, CSS, JavaScript, and documentation were generated with ChatGPT/Codex. Review and understand the code, adapt it as needed, and disclose AI assistance according to your course policy. The website uses no external libraries, templates, images, fonts, or other downloaded assets.

This is an initial starter, not the complete final assignment submission. Before submitting for class, add:

- Actual group number, member names, and project title.
- The approved proposal and design materials, updated for the new topic if required.
- A final summary of completed features, changes, and limitations.
- Each member's actual contributions and credits.
- Completed test results and readable screenshots of the main pages and important features.
- Presentation materials, if used.

Code and event-handler checks do not replace testing in a real browser. Verify the extracted website on your own computer, including keyboard navigation, narrow windows, all three meeting types, and invalid input. Do not claim browser testing was completed unless your group has performed it.

For the final submission, use the assignment's **GroupNumber_ProjectName_Final** folder and ZIP naming format. Test a newly extracted copy of that final ZIP before submitting it.
