# Muhammad Hassan — Electrical Engineering & AI Portfolio

A fast, modular personal portfolio website built with vanilla **HTML5**, **CSS3**, and **JavaScript**, highlighting my academic background in Electrical Engineering at **UET Lahore**, live engineering web projects, elaborated technical and creative skills, and active learning roadmap.

---

## Live Links & Contact

- **Portfolio -**[Launch Live Web](https://mhk-hassan.github.io/Portfolio/)
- **Featured Project — Current DC Circuit Studio:** [Launch Live Web](https://mhk-hassan.github.io/EC-project-semester-1/)
- **LinkedIn:** [Muhammad Hassan](https://www.linkedin.com/in/muhammad-hassan-840763433)
- **Email:** [firewolf09317@gmail.com](mailto:firewolf09317@gmail.com)
- **WhatsApp:** [Message on WhatsApp](https://wa.me/923192224198)
- **Location:** Lahore, Pakistan

---

## Key Features

- **Modular Architecture:** Separated into clean HTML, CSS, data, and interaction layers for fast loading and effortless updates.
- **Interactive Skills Matrix:** Filterable cards across **Technical**, **Creative**, and **Personal** domains with practical application notes.
- **Project Breakdowns:** Expandable architecture and production workflows for **Current DC Circuit Studio** and **YouTube Shorts History Content**.
- **Active Learning Roadmap:** Dedicated section tracking progress in **Python Programming**, **AI Prompt Engineering**, and **App Development Using AI**.
- **One-Click Contact Actions:** Instant clipboard copy chips for phone and email alongside direct links to WhatsApp and LinkedIn.
- **Responsive Dark UI:** Mobile-friendly navigation drawer and adaptive grid layouts across desktop, tablet, and mobile screens.

---

## Project Structure

```text
├── index.html      # Semantic page structure & section layout
├── styles.css      # Responsive styling, glassmorphism cards & theme variables
├── data.js         # Structured arrays for skills & active learning roadmap
├── app.js          # DOM rendering, category filtering, toggles & copy actions
└── README.md       # Repository documentation
```

---

## How to Run Locally

1. Clone or download this repository:
   ```bash
   git clone https://github.com/codename-147/<your-repo-name>.git
   ```
2. Open the project folder and double-click `index.html` to view it in any modern web browser—no build tools or external dependencies required.

---

## Deploying to GitHub Pages

1. Push all files (`index.html`, `styles.css`, `data.js`, `app.js`, and `README.md`) to your GitHub repository.
2. Open your repository on GitHub and go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Select the **`main`** branch and **`/ (root)`** folder, then click **Save**.
5. Your portfolio will be live at `https://codename-147.github.io/<your-repo-name>/` within a minute.

---

## Customizing Content

- **Update Skills or Roadmap Items:** Edit the `SKILLS_DATA` or `ROADMAP_DATA` arrays inside `data.js`.
- **Update Theme Colors:** Modify the CSS custom properties (`--bg`, `--accent`, `--accent-2`) at the top of `styles.css`.
- **Add New Projects:** Duplicate a `.project-card` block inside the `#projects` section of `index.html`.
