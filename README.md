# CSE343 – Lab 8: Mini-Twitter REST API (Node.js + Express)

**Student:** Mahmoud Mohamed Abdelsadek – 2400669

The REST API designed in Lab 7, implemented with Express. Data is stored in JavaScript arrays (in memory).

## Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/posts` | Read all posts (optional `?sortBy=date&order=desc`) |
| GET | `/posts/:id` | Read one post |
| POST | `/posts` | Upload a post – body `{ "name": "...", "content": "..." }` |
| PUT | `/posts/:id` | Edit a post |
| DELETE | `/posts/:id` | Delete a post and its comments |
| GET | `/posts/:id/comments` | Read the post's comments |
| POST | `/posts/:id/comments` | Add a comment – body `{ "comment": "..." }` |

Errors: `400` for missing fields, `404` for unknown posts or routes.

## Run
```bash
npm install
npm start
```
The server listens on `http://localhost:3000`.

`test-requests.sh` sends a sample request to every endpoint with curl.
