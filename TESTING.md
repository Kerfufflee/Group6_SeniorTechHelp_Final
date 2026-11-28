# Testing the starter

## Manual tests for your group

These are planned tests. Record the actual results after trying the extracted website in your own browser. Do not mark them passed without checking them.

| Task | Expected result | Actual result | Pass/fail |
| --- | --- | --- | --- |
| Extract ZIP and open index.html | Home page opens with styles | To record | Not run |
| Use all navigation links on all three pages | Correct page opens with no missing files | To record | Not run |
| Add income $500 and expense $40 | Income $500, expenses $40, balance $460 | To record | Not run |
| Remove the $40 expense | Expenses $0 and balance $500 | To record | Not run |
| Submit a missing description or amount | Browser or page asks for valid input; no new row | To record | Not run |
| Submit a description containing only spaces | Page asks for a description; no new row | To record | Not run |
| Enter a negative, zero, or three-decimal tracker amount | Invalid amount is rejected | To record | Not run |
| Add incomes $0.10 and $0.20 | Income total is exactly $0.30 | To record | Not run |
| Budget income $1500; costs $700/$200/$100/$50 | Expenses $1050, remaining $450 | To record | Not run |
| Change housing in the previous budget to $1200 | Expenses $1550, over budget by $50 | To record | Not run |
| Budget income $100; costs $100/$0/$0/$0 | Balanced budget, $0 remaining | To record | Not run |
| Budget all amounts $0 | Accepted, with $0 expenses and $0 remaining | To record | Not run |
| Enter a blank or negative budget amount | Invalid amount is rejected | To record | Not run |
| Reload, navigate away, and return using Back | Temporary inputs and results reset | To record | Not run |
| Navigate forms and buttons with Tab and Enter | Controls can be used without a mouse | To record | Not run |
| Resize to a narrow window | Text remains readable; transaction table can scroll if needed | To record | Not run |
| Open the website with internet disconnected | All pages still work using local files | To record | Not run |

Take readable screenshots of the home page, a populated tracker, a calculated budget, and an input error for your assignment evidence.

## Checks performed while creating the starter

JavaScript syntax, HTML file references, form-label associations, and calculation logic were checked. The logic checks use a small simulated document rather than a web browser. Interactive browser testing and visual inspection were not available in the build environment, so complete the manual checks above on your own computer.
