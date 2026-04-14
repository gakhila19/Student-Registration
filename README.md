# 🎓 Student Registration System

A fully functional, responsive **Student Registration System** built with pure HTML, CSS, and JavaScript — no frameworks, no dependencies, no build tools required.

---

## 📸 Preview

| Page | Description |
|------|-------------|
| `index.html` | Registration form — add, edit students |
| `records.html` | Display page — view, search, delete students |

---

## ✨ Features

- ✅ **Register** students with Name, Student ID, Email ID & Contact Number
- ✅ **View** all records in a clean, organized table
- ✅ **Edit** existing records inline — form pre-fills automatically
- ✅ **Delete** records with a confirmation prompt
- ✅ **Persistent data** — records survive page refresh using `localStorage`
- ✅ **Input Validation**
  - Name → letters and spaces only
  - Student ID → numbers only
  - Email → valid email format (`x@x.x`)
  - Contact → digits only, minimum 10 digits
- ✅ **Empty row prevention** — cannot submit a blank form
- ✅ **Dynamic vertical scrollbar** — added via JavaScript when records exceed 5
- ✅ **Live search** — filter records by name, ID, or email instantly
- ✅ **Fully responsive** — mobile, tablet, and desktop layouts
- ✅ **Toast notifications** — instant feedback on every action
- ✅ **XSS protection** — all user input is sanitised before rendering

---

## 📁 File Structure

```
student-registration-system/
│
├── index.html      → Registration page (form + navbar + header)
├── records.html    → Records display page (table + cards + search)
├── style.css       → All CSS styling and responsive rules
├── script.js       → All JavaScript logic and functionality
└── README.md       → Project documentation
```

> ⚠️ **Flat structure — no nested folders.** All files sit at the root level.

---

## 🚀 How to Run

1. **Clone or download** the repository
2. Open `index.html` in any modern browser
3. No installation, no server, no build step needed

```bash
git clone https://github.com/YOUR_USERNAME/student-registration-system.git
cd student-registration-system
# Open index.html in your browser
```

---

## 📱 Responsive Breakpoints

| Screen Size | Layout |
|-------------|--------|
| Desktop ≥ 1025px | Full table view, horizontal navbar |
| Tablet 641px – 1024px | Table with adjusted spacing, horizontal navbar |
| Mobile ≤ 640px | Card view replaces table, hamburger menu |

---

## 🛠️ Task Coverage

| Task | Description | Marks |
|------|-------------|-------|
| Task 1 | HTML structure, meta tags, semantic elements | 5 |
| Task 2 | Header with title and system description | 5 |
| Task 3 | Form with 4 input fields + styling | 5 |
| Task 4 | Records display on separate page + navbar + responsiveness | 15 |
| Task 5 | Full CSS styling — colors, spacing, alignment, 3 breakpoints | 20 |
| Task 6 | Add / Edit / Delete / localStorage / Validation / Scrollbar | 40 |
| Task 7 | File structure, comments, README, GitHub | 10 |

---

## 💻 Technologies Used

| Technology | Purpose |
|------------|---------|
| HTML5 | Page structure and semantic markup |
| CSS3 | Styling, layout, animations, responsive design |
| JavaScript (ES6+) | DOM manipulation, validation, localStorage |
| Google Fonts | Poppins + Inter typography |
| localStorage API | Client-side data persistence |

---

## 🧠 Key JavaScript Concepts Used

- **localStorage** — `getItem`, `setItem`, `JSON.parse`, `JSON.stringify`
- **DOM Manipulation** — `createElement`, `innerHTML`, `appendChild`
- **Event Listeners** — `click`, `input` events
- **Regex Validation** — patterns for name, email, contact, ID
- **Array Methods** — `push`, `splice`, `filter`, `indexOf`, `forEach`
- **Dynamic Scrollbar** — `style.overflowY` and `style.maxHeight` set via JS
- **XSS Prevention** — `createTextNode` + `innerHTML` escaping

---

## 📤 GitHub Commit Guide

Each file must have its **own separate commit** as required:

```bash
# 1. Initialize repository
git init
git remote add origin https://github.com/YOUR_USERNAME/student-registration-system.git

# 2. Commit HTML files separately
git add index.html
git commit -m "feat: add index.html — registration page structure"

git add records.html
git commit -m "feat: add records.html — student display page structure"

# 3. Commit CSS
git add style.css
git commit -m "feat: add style.css — full styling and responsive design"

# 4. Commit JavaScript
git add script.js
git commit -m "feat: add script.js — all JavaScript functionality"

# 5. Commit README
git add README.md
git commit -m "docs: add README.md — project documentation"

# 6. Push to GitHub
git push -u origin main
```

> ⚠️ A single commit containing all files will lead to **mark deduction**.
> Each file must be committed individually as shown above.

---

## ✅ Validation Rules Summary

| Field | Rule |
|-------|------|
| Student Name | Letters, spaces, hyphens only — no numbers or symbols |
| Student ID | Numbers only — no letters or special characters |
| Email ID | Must follow `name@domain.extension` format |
| Contact Number | Digits only — minimum 10 digits required |
| All fields | Cannot be empty — empty row submission is blocked |

---

## 👨‍💻 Author

**Student Registration System**
Built as part of an Internshala JavaScript DOM Manipulation Assignment.

---

## 📄 License

This project is created for educational purposes as part of an assignment submission.

