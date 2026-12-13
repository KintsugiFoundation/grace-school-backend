# Grace School backend: change log
---

## Summary

| Area | What changed |
|---|---|
| Auth | JWT algorithm pinned to HS256; `req.user.email` added |
| News | Cover image, multi-photo gallery, stable slugs, multipart upload |
| Video | New video gallery API with a public route |
| Events | Location and description saved; public route; double-response bugs fixed |
| Staff | New staff API with photos; public "management team" route (no contact details) |
| School | New classes, subjects and students API; teachers limited to their own classes |
| Server | News, video and staff mounted under `/api/v1` as well as `/api` |

---

## Added 13/12/2026

### News (`feat(news)`)
- Cover image (`coverImage`, one file) and gallery (`gallery`, up to 20 files) on create and update.
- `keepGallery` (JSON list of existing photo URLs to keep) and `removeCoverImage=true` on update. Only URLs already on the article are accepted, and new uploads are appended.
- `slug` generated once and never changed afterwards. `ensureUniqueSlug` adds `-2`, `-3`... on collisions.
- `getNewsByIdService` in the model.
- New `middlewares/newsUpload.js`: 1 cover and up to 20 gallery photos, 30 MB per file. The existing single-file `upload` is untouched.
- JSON requests still work. Without files the controller just receives no uploads.

### Video (`feat(video)`)
- New schema `data/createVideoTable.js` (`title`, `url`, `description`, timestamps).
- `models/video.model.js`, `controllers/video.controller.js`, `routes/video.route.js`.
- Public `GET /video/public`. Dashboard routes need a login (`admin`/`editor`; delete is `admin` only).
- Only `title`, `url` and `description` are accepted. Links must start with `http://` or `https://`.

### Staff (`feat(staff)`)
- New schema `data/createStaffTable.js`: `name`, `position`, `email`, `phone`, `status` (`active` or `on-leave`), `photo`, `showOnWebsite`, `displayOrder`.
- New `middlewares/staffUpload.js` (one `photo` per request).
- Public `GET /staff/public` returns only staff with `showOnWebsite = true`, and only `name`, `position`, `photo` and `displayOrder`. **Email and phone are never exposed publicly.**
- Dashboard routes: `admin`/`editor` create and update, `admin` delete. `removePhoto=true` clears a photo.

### School: classes, subjects, students (`feat(school)`)
- New schemas in `data/createSchoolTables.js`: `SchoolClass`, `Subject`, `Student`.
- `models/school.model.js`, `controllers/school.controller.js`, `routes/school.route.js`.
- New `middlewares/schoolAccess.js`:
  - `admin` and `org_admin` see everything.
  - A teacher sees only classes where they are the class teacher, and only those classes' students.
  - A teacher who cannot be matched to a Staff record gets nothing.
  - Teachers are matched to Staff by **email** (case-insensitive).
- **No public routes.** Student data belongs to minors.
- Only `admin` and `org_admin` can write. Deleting a class that still has students returns 409.
- Ids are validated, so a bad id returns 404 rather than a server error.

---

## Changed

### Auth middleware (`chore(auth)`)
- `jwt.verify` now accepts only `HS256` tokens.
- `req.user` gains `email` (from the token's `email` claim).

### Events (`feat(events)`)
- New public `GET /event/public`: soonest first, only the fields the website needs. The route is declared **above** `/:id`, otherwise "public" is read as an id.
- `eventLocation` and `eventDescription` are now saved on create and update.

**Schema change required** (`data/createEventTable.js`):
```js
event_location:    { type: String, default: "", trim: true },
event_description: { type: String, default: "", trim: true },
```

### Server (`feat(server)`)
```js
app.use("/api/news", newsRoute);       // dashboard (existing)
app.use("/api/v1/news", newsRoute);    // public site base URL
app.use("/api/video", videoRoute);
app.use("/api/v1/video", videoRoute);
app.use("/api/staff", staffRoute);
app.use("/api/v1/staff", staffRoute);
app.use("/api/school", schoolRoute);   // private, dashboard only
```

---

## Fixed

- **Events:** the controller sent a second response after a 404 because `return` was missing. This caused "headers already sent" errors. All handlers now `return handleResponse(...)`.
- **Events:** delete now answers `200` instead of `201`.
- **Public site:** requests to `/public` URLs no longer ask for a login token (frontend `graceClient`). Documented here because it explains why public routes appeared to "not work".

