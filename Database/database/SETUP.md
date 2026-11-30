# Optional SQLite database package

`schema-and-sample-data.sql` is a schema and sample-data export for a possible future version of Senior Tech Help. It uses SQLite because it is small and easy to run locally.

The current website is a front-end classroom demo. It does not use this database, does not send appointment requests, and does not save form entries. You do not need SQLite to open `index.html` or demonstrate the website.

## Optional setup

1. Install SQLite if it is not already installed.
2. Open a terminal in the project folder.
3. Run `sqlite3 senior_tech_help.db < database/schema-and-sample-data.sql`.
4. To view the sample appointment data, run `sqlite3 senior_tech_help.db` and then enter:

   ```sql
   SELECT appointment_id, customer_name, meeting_type, preferred_date, preferred_time
   FROM appointments;
   ```

This creates a local file named `senior_tech_help.db`. Do not submit a database containing real names, phone numbers, email addresses, passwords, payment details, or other personal information.

## Future integration

A server-side application would read the configuration values in `.env.example`, connect to the database, validate the appointment form, and insert records into the `appointments` table. That server-side application is outside this starter project's approved front-end scope.
