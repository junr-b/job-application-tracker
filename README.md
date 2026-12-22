# Job Application Tracker
A web app for keeping every job application in one place: the company, role, status and follow-up date, so nothing gets lost across spreadsheets, emails and job boards. Built as a personal tool for a graduate job search in software and data/AI roles.

**Status:** work in progress. I'm building it step by step, and the sections below describe the planned scope. Adding an application now works but nothing is saved yet (refreshing the page clears the list), since the web app still doesn't have a backend.

## Features (MVP)
- Add an application, including saving a role before applying
- View the list, with each application's status shown
- Edit an application, including its status
- Delete an application

## Later
- Filter by status
- A stats view page (applications per status)
- A highlight for applications that need a follow-up
- More detail per application (logos, company website or portal)
- Level of role (graduate programme, internship, full-time)

## Not doing (for now)
- User accounts (only user is me)
- A mobile app
- Automatic status updates and email integration

## Data model
- id: assigned by the database
- Required: companyName, track, role, status
- Optional: link, dateApplied, followUpDate, notes
- track: Software, Data/AI, Consulting or Other
- status: Saved, Applied, Interview, Offer, Rejected, No Reply or Withdrawn
- Dates are stored as YYYY-MM-DD, for example 2026-12-16

## Planned tech stack
- React with Vite, Node and Express, PostgreSQL
- Later: testing and deployment