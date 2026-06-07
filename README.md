# Khalsa RSVP Helper

A simple, beginner-friendly frontend prototype for RSVPing to Khalsa School events.

## The User

This app is for **parents and guardians** of Khalsa School students. They need a quick way to say they are coming to a school event and how many guests they will bring.

## The Workflow

1. The parent opens the page and sees the event card for **Khalsa School Spring Showcase**.
2. They read the event details: **Saturday at 10 AM** in the **Main Hall**.
3. They enter their **parent name** and **number of guests**.
4. They click **RSVP**.
5. The app checks the inputs:
   - If the name is empty, it shows: *"Please enter your name."*
   - If the guest count is empty or less than 1, it shows: *"Please enter number of guests."*
   - If both are valid, it shows a thank-you message and changes the button to **RSVP Submitted**.
6. They can click **Reset** to clear the form and start over.

## HTML Role (`index.html`)

HTML builds the **structure** of the page:

- The page title and header
- The event card with name, date, and location
- Input fields for parent name and guest count
- RSVP and Reset buttons
- A spot for status messages
- The privacy note

Think of HTML as the skeleton of the app.

## CSS Role (`style.css`)

CSS controls the **look and layout**:

- Colors, fonts, and spacing
- The clean card design
- Button styles
- Error (red) and success (green) message colors
- A simple, professional layout that works on phones and desktops

Think of CSS as the paint and decoration.

## JavaScript Role (`script.js`)

JavaScript adds **behavior**:

- Listens for the RSVP button click
- Reads what the user typed
- Validates the inputs
- Shows the correct message
- Changes the RSVP button text after a successful submit
- Clears everything when Reset is clicked

Think of JavaScript as the brain that reacts to user actions.

## Future Backend / API / Database Idea

Right now this is frontend only. In a real version, you could add:

- A **backend server** (for example, Node.js or Python) to receive RSVP data
- An **API** endpoint like `POST /api/rsvps` that accepts name and guest count
- A **database** (for example, PostgreSQL or Firebase) to store RSVPs safely
- An **admin page** for school staff to see who is coming

The frontend would send the form data to the server instead of only showing a message on the page.

## Privacy Risk and How This Prototype Avoids It

**Privacy risk in a real app:** Names and guest counts are personal information. If stored incorrectly, they could be lost, leaked, or seen by people who should not have access.

**How this prototype avoids that:**

- No backend server is used
- No database is used
- No data is sent over the internet
- Everything happens in the browser and is cleared when the page is refreshed or Reset is clicked
- The page clearly says: *"Prototype only. No real data is saved."*

## How to Run

1. Download or clone this project.
2. Open `index.html` in any web browser.
3. No install step is needed.

## Files

| File         | Purpose                          |
|--------------|----------------------------------|
| `index.html` | Page structure                   |
| `style.css`  | Visual design                    |
| `script.js`  | Form validation and interactions |
| `README.md`  | Project documentation            |

## Repository

[https://github.com/sbindra-ai/khalsa-rsvp-helper](https://github.com/sbindra-ai/khalsa-rsvp-helper)
