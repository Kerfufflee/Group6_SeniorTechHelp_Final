# Testing the appointment website

## Checks performed during creation

JavaScript syntax, local file links, label/control associations, and the form's JavaScript behavior were checked. Behavior checks use a small simulated document, not a web browser. They cover meeting-type fields, demo summaries, invalid entries, future-time checks, clearing, and page resets. The ZIP is extracted and checked before delivery.

Visual browser testing, native date/email validation, and keyboard/screen-reader testing still need to be performed on your own computer. The planned manual tests below are not recorded as passed.

## Manual checks for the group

Use made-up information such as Pat Example, +1 (202) 555-0147, and pat@example.com. Choose a future date.

| Task | Expected result | Actual result | Pass/fail |
| --- | --- | --- | --- |
| Extract the ZIP and double-click index.html | Home opens with styling and no installation | To record | Not run |
| Follow each navigation link on all three pages | Correct local page opens, active page is marked | To record | Not run |
| Create an in-person demo request | Summary shows the entered details and explains that a location would be arranged | To record | Not run |
| Create a phone demo request | Summary shows Phone call; no email is required | To record | Not run |
| Select online video meeting | Email field appears and is required | To record | Not run |
| Submit a video request with a valid example email | Summary includes the email; no email is actually sent | To record | Not run |
| Switch from video to phone | Email field hides and no longer blocks submission | To record | Not run |
| Submit an empty required field or invalid email | Form asks for a valid value and shows no new summary | To record | Not run |
| Enter only spaces for name or help description | Page displays a clear error | To record | Not run |
| Enter letters, too few digits, or only symbols as a phone number | Page asks for a valid phone number | To record | Not run |
| Choose a past date or an earlier time today | Request is rejected; a future date/time is requested | To record | Not run |
| Edit an input after creating a demo request | Old summary hides until a new request is created | To record | Not run |
| Click Clear form | Inputs and summary reset; focus returns to the name | To record | Not run |
| Reload or leave and return using Back | Temporary form and confirmation reset | To record | Not run |
| Open FAQs with keyboard and mouse | Answers expand and collapse | To record | Not run |
| Use Tab/Enter through navigation and form | Focus is visible and controls are usable | To record | Not run |
| Complete a request with a screen reader | Labels and status messages are understandable; focus moves to summary | To record | Not run |
| Resize to a narrow window and zoom to 200% | Text, navigation, and controls stay readable and usable | To record | Not run |
| Open the extracted site without internet access | Pages and demo form work with local files | To record | Not run |

Record your real results and capture screenshots of all three pages, a completed demo request, and a validation error for the assignment.
