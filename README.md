# 🔐 Login Authentication Web App
## Oasis Infobyte Web Development Internship — Task 4

---

## 🎯 Objective
To build a web-based login authentication system using HTML, CSS,
and JavaScript that allows users to register, login, and access
a secured home page.

---

## 📁 Files in This Project

| File           | Purpose                                        |
|----------------|------------------------------------------------|
| index.html     | Login page with form and validation            |
| register.html  | Registration page with all input fields        |
| dashboard.html | Secured home page — only after successful login|
| style.css      | Styles for all 3 pages                         |
| auth.js        | All authentication logic                       |
| README.md      | Basic Documentation about the task 4           |

---

## 🛠️ Tools Used
- HTML5, CSS3, JavaScript (Vanilla)
- Web Crypto API (SHA-256 password hashing)
- localStorage and sessionStorage (user database)
- Google Fonts (Poppins)
- VS Code + Live Server
- GitHub + GitHub Pages

---

## 📋 Steps Performed
1. Created 5 separate files with clear responsibilities
2. Built Login page with username, password, remember me
3. Built Register page with full name, username, email, password
4. Built Secured Home Page accessible only after login
5. Wrote auth.js with all logic:
   - hashPassword() — SHA-256 via Web Crypto API
   - handleRegister() — validation + save to localStorage
   - handleLogin() — verify hashed password + create session
   - handleLogout() — clear session + redirect
   - protectPage() — redirect if not logged in
6. Added password strength bar on register page
7. Added show/hide password toggle on all password fields
8. Added redirect to home if already logged in

---

## ✨ Features
- User Registration with full input validation
- Duplicate username and email detection
- SHA-256 password hashing — never stored as plain text
- Login with hashed password verification
- Remember Me option (localStorage vs sessionStorage)
- Secured Home Page — protected with session guard
- Redirect to login if not authenticated
- Redirect to home if already logged in
- Password strength bar (Weak / Fair / Good / Strong)
- Show/hide password toggle buttons
- Date and time stamp on login
- Logout with confirmation dialog
- Fully responsive on mobile

---

## ✅ Outcome
A fully working 3-page web authentication system built using only
HTML, CSS, and JavaScript — no backend or frameworks needed.

---

## 👤 Author
**Vasu Burman**
Oasis Infobyte — Web Development Internship