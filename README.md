# ⚖️ Law Search Web App

A responsive and intelligent web application that allows users to search, explore, and analyze legal cases, judgments, and acts efficiently. Designed for lawyers, students, and researchers, this app provides a seamless interface for quick legal information retrieval.

---

## 🚀 Features

- **Advanced Legal Search** — Search across multiple databases using keywords, case numbers, or acts.  
- **Smart Filters** — Filter results by court, date, jurisdiction, or category.  
- **Case Summaries** — Get AI-generated concise summaries of lengthy judgments.  
- **Bookmark & History** — Save and revisit important cases.  
- **Responsive UI** — Works perfectly on desktop, tablet, and mobile.  
- **User Authentication** — Secure login with Google OAuth (if integrated).  

---
## link to app -: (https://sl1nk.com/bdfvz)

## 🧠 Tech Stack

**Frontend:**  
- HTML5, CSS3, JavaScript (ES6+)  
- Bootstrap / TailwindCSS for styling  
- Axios (for API requests)

**Backend:**  
- Flask (Python) / Node.js (Express)  
- RESTful APIs for handling search and data retrieval  
- SQLite / MongoDB (for storing user data, bookmarks, and logs)

**Optional Integrations:**  
- Google SSO for login  
- ElasticSearch / OpenAI API for semantic legal search  

---

## ⚙️ Installation & Setup

### Prerequisites
Ensure you have the following installed:
- [Python 3.10+](https://www.python.org/downloads/) or [Node.js 18+](https://nodejs.org/)
- [Git](https://git-scm.com/)
- Package manager: `pip` (Python) or `npm` (Node.js)

---

### Clone the Repository

```bash
git clone https://github.com/your-username/law-search-webapp.git
cd law-search-webapp

cd backend
pip install -r requirements.txt
python app.py

cd frontend
# If using plain HTML/CSS/JS, simply open index.html in browser
# If using Node.js (for Express/React setup)
npm install
npm start
