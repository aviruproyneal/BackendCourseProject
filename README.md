# Fitness Log

We’re building Fitness Log to keep workouts, sleep, meals and health notes in one place. For Assignment 2, we moved our server to Express and added a contact form. The search and item routes show how the server reads values from a URL.

## Run locally

Install Node.js 18 or later and run these commands from the project folder.

```sh
npm install
npm start
```

Open [Fitness Log](http://localhost:3000) in a browser. Press Ctrl+C to stop the server.

## Routes

| Method | Path | What it does |
| --- | --- | --- |
| GET | `/` | Introduces Fitness Log and our planned features |
| GET | `/about` | Describes the project and who built it |
| GET | `/contact` | Shows our contact details and message form |
| POST | `/contact` | Saves the name, email and message to `data/messages.json` |
| GET | `/search?q=bench` | Displays the search term from `q` |
| GET | `/item/:id` | Displays the item ID, for example `42` at `/item/42` |
| GET | `/style.css` | Serves our shared stylesheet |

Missing or blank form fields and search terms return `400`. Unknown routes return our `404` page.

## Project structure

- `app.js` sets up Express and starts the server on port 3000.
- `routes/index.js` connects each route to its controller.
- `controllers/pages.js` serves pages and handles search and item requests.
- `controllers/messages.js` validates submissions and saves messages.
- `middleware/logger.js` logs the HTTP method and URL of every request.
- `views/` contains the home, about, contact and 404 pages.
- `public/style.css` styles all four pages.
- `data/messages.json` stores submissions in a JSON array.

## Contributions

Avirup Roy (IT-2513) is the sole team member responsible for the Express migration, routing, middleware, contact form, message storage and documentation.

## Use of AI tools

We used OpenAI Codex to adapt the project, write the Express server and form, draft this README and test the routes and message storage.
