# Task Manager

A simple full-stack Task Manager: a Django REST API backend and a React frontend.

- **Backend:** Django + Django REST Framework + SQLite
- **Frontend:** React (Create React App), plain `fetch` calls — no extra HTTP libraries

```
task-manager/
├── backend/        # Django project
└── frontend/       # React app
```

## 1. Backend Setup (Django)

### Requirements
- Python 3.9+

### Steps

```bash
cd backend

# Create and activate a virtual environment (recommended)
python -m venv venv
source venv/bin/activate        # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Apply database migrations (creates db.sqlite3)
python manage.py migrate

# Seed the database with sample tasks (pending / in_progress / done)
python manage.py seed_tasks
```

> Alternative to the seed command — you can instead load the included fixture:
> `python manage.py loaddata sample_tasks`
> (Don't run both; either one is enough to populate sample data.)

```bash
# Run the development server
python manage.py runserver
```

The API is now available at **http://localhost:8000**.

### API Endpoints

| Method | Endpoint                          | Description                                  |
|--------|------------------------------------|-----------------------------------------------|
| GET    | `/api/tasks/`                      | List all tasks                                |
| GET    | `/api/tasks/?status=pending`       | List tasks filtered by status                 |
| POST   | `/api/tasks/`                      | Create a new task                             |
| GET    | `/api/tasks/<id>/`                 | Retrieve a single task                        |
| PATCH  | `/api/tasks/<id>/`                 | Partially update a task (e.g. its status)     |

Valid `status` values: `pending`, `in_progress`, `done`. An invalid value in the
`?status=` query parameter returns a `400 Bad Request` with a JSON error message.

You can also browse the API interactively via DRF's browsable API at
`http://localhost:8000/api/tasks/`, or manage tasks via Django admin at
`http://localhost:8000/admin/` (create a superuser first with
`python manage.py createsuperuser` if you want admin access).

## 2. Frontend Setup (React)

### Requirements
- Node.js 16+ and npm

### Steps

```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm start
```

The app runs at **http://localhost:3000** and talks to the Django API at
`http://localhost:8000` (hardcoded in `src/api.js`).

> Make sure the Django backend (step 1) is already running on port 8000 before
> using the React app, otherwise requests will fail.

## Assumptions & Decisions

- **CORS:** `django-cors-headers` is configured to allow requests only from
  `http://localhost:3000` (and `127.0.0.1:3000`), matching the default CRA dev
  server origin.
- **No authentication:** Per the spec, there's no login/auth — all endpoints
  are open.
- **Validation:**
  - `title` is required and cannot be empty/whitespace-only (enforced both in
    the API serializer and in the React form before submission).
  - `description` is optional and defaults to an empty string.
  - `status` must be one of `pending`, `in_progress`, `done`. Invalid values
    in the create/update payload or in the `?status=` filter return a `400`
    with a descriptive error message.
- **Status updates:** Changing the dropdown in the task list immediately
  fires a `PATCH` request and updates the UI from the server's response
  (rather than optimistically assuming success), so the UI always reflects
  what's actually stored in the database.
- **Filtering UX:** If you change a task's status while a filter (e.g.
  "Pending") is active and the task no longer matches that filter, it's
  removed from the visible list immediately, since it no longer belongs to
  the filtered set.
- **Styling:** Intentionally minimal/unstyled inline styles, per the "clean
  and functional" requirement — no CSS framework is used.
- **Database:** SQLite only, as required. `db.sqlite3` is git-ignored since
  it's generated locally by `migrate`/`seed_tasks`.
- **Sample data:** Both a management command (`seed_tasks`) and a Django
  fixture (`sample_tasks.json`) are provided as two equivalent ways to
  populate sample tasks — use whichever you prefer.
