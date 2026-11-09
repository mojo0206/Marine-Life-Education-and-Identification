# Samudra: Indian marine life guide (front end)

## Run in VS Code
1. Open this folder in VS Code (File > Open Folder).
2. Install the "Live Server" extension.
3. Right-click `index.html` and choose "Open with Live Server".

No build step or installs are needed. You can also double-click `index.html`.

## Connect your Flask backend
In `js/app.js`, set `API_BASE` (e.g. "http://localhost:5000") and enable CORS (flask-cors).

- `POST /api/identify`: multipart form field `image`. Return `{"predictions":[{"id":"whale-shark","p":87}, ...]}` (ids from the `SP` list, p = percent).
- `POST /api/chat`: JSON `{species, mode, question}`. Return `{"answer":"...","context":"retrieved passage"}`.

## Files
- `index.html`: page structure
- `css/style.css`: styles (light and dark themes)
- `js/app.js`: species data, identify, browse, compare, chat, quiz
