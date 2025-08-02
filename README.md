## Build Instructions

#### Set up the backend URL

- Edit the `environment.ts` file to point to the backend API URL (such as `http://localhost:8080/api/v1`).

#### Run and build the app

- Install the angular client with `npm install -g @angular/cli`
- Use `npm i` to install all dependencies.
- Use `ng serve` to run the app for development.
- The port can be updated by updating the `angular.json` file with:

```
"serve": {
  ...
  "options": {
    "port": [port]
  }
}
```

#### Overview

- Main page with two tabs; one for students and one for courses.
- The table is a shared component that takes column definitions and data to populate itself.
- The table supports server side pagination and sorting.
- Each table also has a search field for one of the fields.
- The table includes three actions:
  - View details to see additional fields and the associated courses/students on demand.
  - Edit to go to the edit page.
  - Delete to remove the record with a modal confirmation.
- The add button and edit buttons go to a separate form page to create/edit items.
- The form prevents saving until the form is valid.

#### Additional Comments

Some areas that could be revisited with more time:

- Autocomplete + search on the coures field in the student form to avoid loading all the courses upfront.
- More detailed error messages for expected errors. They are simplified currently to avoid showing server errors not meant for the user.
- Cursor-based pagination if performance was a concern.
- More explicit validation messages vs. just blocking the submit button.
- More customized styling.
