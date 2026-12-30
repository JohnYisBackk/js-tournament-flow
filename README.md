# 🏆 TournamentFlow

A modern and interactive tournament management dashboard built with HTML, CSS and Vanilla JavaScript.

TournamentFlow allows users to create tournaments, manage teams, generate single-elimination brackets, enter match results and automatically advance winners until the tournament champion is crowned.

---

## 🌐 Live Demo

[Launch TournamentFlow](https://johnyisbackk.github.io/js-tournament-flow/)

---

## 📸 Project Preview

![TournamentFlow Dashboard](./assets/preview.png)

---

## ✨ Features

### 👥 Team Management

- Add up to 8 tournament teams.
- Remove registered teams before the tournament begins.
- Automatic team icons and unique colors.
- Dynamic team seeding.
- Duplicate team name prevention.
- Randomized team order using the Fisher–Yates shuffle algorithm.

### 🏆 Tournament Management

- Create custom tournaments.
- Set a custom tournament name.
- Generate a single-elimination tournament bracket.
- Automatically create 7 tournament matches.
- Manage quarterfinals, semifinals and the grand final.
- Reset the tournament bracket without removing teams.
- Reset the entire tournament.

### ⚔️ Match Results

- Select an available match.
- Enter scores for both teams.
- Validate match results.
- Prevent invalid scores and draws.
- Automatically determine the winning team.
- Automatically advance winners to the next round.
- Visually highlight completed matches and winning teams.

### 📊 Tournament Statistics

- Dynamic tournament status.
- Registered team counter.
- Completed match counter.
- Real-time tournament progress.
- Animated progress bar.
- Automatic tournament champion display.

### 🎨 User Interface

- Modern dashboard design.
- Dark and light themes.
- Glass-inspired UI components.
- Sticky animated header.
- Responsive layout.
- Custom tournament creation modal.
- Toast notifications.
- Lucide icons.
- Smooth transitions and interactive elements.

### 💾 Persistent Storage

The application uses LocalStorage to preserve:

- Selected theme.
- Tournament name.
- Registered teams.
- Match results.
- Tournament progress.

Users can refresh the page without losing their tournament data.

---

## 🛠️ Technologies Used

| Technology         | Purpose                             |
| ------------------ | ----------------------------------- |
| HTML5              | Application structure               |
| CSS3               | Styling and responsive design       |
| Vanilla JavaScript | Application logic and functionality |
| LocalStorage       | Persistent data storage             |
| Lucide Icons       | Interface icons                     |

---

## 🧠 JavaScript Concepts

This project was created to practice intermediate JavaScript concepts and application development.

- DOM manipulation
- Dynamic element creation
- Event handling
- Event delegation
- State management
- Array and object manipulation
- Conditional rendering
- Template literals
- Ternary operators
- Optional chaining
- Nullish coalescing
- Form validation
- LocalStorage
- JSON serialization
- Fisher–Yates shuffle algorithm
- Dynamic tournament bracket generation

### Array Methods

- `forEach()`
- `map()`
- `filter()`
- `find()`
- `findIndex()`
- `some()`
- `every()`

---

## 🏅 Tournament Structure

TournamentFlow uses a single-elimination tournament format.

| Round         | Teams | Matches |
| ------------- | ----- | ------- |
| Quarterfinals | 8     | 4       |
| Semifinals    | 4     | 2       |
| Grand Final   | 2     | 1       |

A complete tournament consists of 8 teams and 7 matches.

Each winning team automatically advances to its assigned position in the next round.

---

## 🚀 How to Use

1. Open TournamentFlow.
2. Create a new tournament or use the default tournament.
3. Register 8 teams.
4. Optionally shuffle the team order.
5. Generate the tournament bracket.
6. Select a match.
7. Enter the final score.
8. Save the match result.
9. Continue until the grand final is completed.
10. Discover the tournament champion.

---

## ⚙️ Getting Started

Clone the repository:

```bash
git clone https://github.com/johnyisbackk/js-tournament-flow.git
```

Navigate to the project directory:

```bash
cd js-tournament-flow
```

Open `index.html` in your browser or use the Live Server extension in Visual Studio Code.

No installation, external API keys or build tools are required.

An internet connection is needed to load CDN-hosted dependencies unless they are stored locally.

---

## 🎯 Project Goals

TournamentFlow was developed as a personal frontend portfolio project focused on building a more complex interactive application without relying on JavaScript frameworks.

The main goals were to practice:

- Managing interconnected application states.
- Working with structured data.
- Building dynamic user interfaces.
- Connecting multiple JavaScript functions.
- Implementing tournament progression logic.
- Creating reusable rendering functions.
- Improving responsive dashboard design.

---

## 🔮 Future Improvements

- Support for larger tournaments.
- Double-elimination tournament format.
- Tournament history.
- Export tournament results.
- Custom team logos.
- Additional tournament statistics.

---

## 👨‍💻 Author

**Samuel Jahn**

Aspiring Frontend Developer focused on building modern, interactive and responsive web applications.

- [Portfolio](https://samueljahn.sk)
- [GitHub](https://github.com/johnyisbackk)
- [Online CV](https://johnyisbackk.github.io/frontend-developer-cv/)

---

## 📄 License

This project is licensed under the MIT License.

See the [LICENSE](./LICENSE) file for more information.

---

⭐ If you like this project, consider giving it a star!
