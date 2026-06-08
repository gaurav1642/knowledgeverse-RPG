# KnowledgeVerse RPG

**Transform Learning Into an Epic Adventure**

KnowledgeVerse RPG is a gamified learning platform that combines educational content with RPG progression mechanics. Instead of endlessly scrolling through social media, users level up their character, complete quests, defeat bosses, collect rewards, and expand their knowledge across multiple domains.

The application is designed to make learning engaging, rewarding, and habit-forming through RPG-inspired progression systems.

---

# Features

## Character Progression

* Create and customize your character
* Earn XP by learning and completing challenges
* Level up and unlock new ranks
* Gain skill points and improve stats
* Unlock unique titles as you progress

### Character Stats

* Knowledge
* Intelligence
* Discipline
* Creativity
* Consistency

---

## Knowledge Feed

Explore an infinite feed of educational content across multiple categories:

* Psychology
* Space
* History
* Science
* Artificial Intelligence
* Programming
* Business
* Philosophy
* Geography
* Human Behavior

Each knowledge card provides:

* Educational facts
* Mini lessons
* XP rewards
* Category information
* Difficulty levels

---

## AI-Powered Adaptive Learning

The app now includes an AI-powered learning layer that generates personalized concept nodes, tracks mastery, and adapts recommendations over time.

Features:

* AI Dashboard for connection health, graph progress, and analytics
* AI Mastery page for tracking concept mastery and recommended learning paths
* AI Settings page with Gemini API key override, connection test, and cache management
* Optional Google Gemini API integration via environment variable
* Local fallback generation when Gemini is not configured or unavailable
* Knowledge graph nodes, topic registry, and AI analytics stored locally

---

## Quiz System

Test your knowledge through interactive quizzes.

Supported formats:

* Multiple Choice Questions
* True/False Questions

Features:

* Instant feedback
* Explanations for answers
* Accuracy tracking
* XP rewards
* Performance statistics

---

## Daily Quests

Complete daily missions to earn rewards.

Examples:

* Learn 5 facts
* Complete 3 quizzes
* Earn 200 XP
* Maintain your streak

Rewards include:

* XP
* Gold
* Items
* Skill points

---

## Achievements

Unlock achievements for reaching milestones.

Examples:

* First Knowledge
* Level Up
* Quiz Master
* History Expert
* Psychology Expert
* AI Apprentice
* Knowledge Hunter

Track your progress and collect rare achievement badges.

---

## Skill Trees

Specialize your learning journey through RPG-style skill trees.

### Available Trees

#### AI & Technology

* Python
* Machine Learning
* Deep Learning
* LLM Fundamentals

#### Programming

* Algorithms
* Data Structures
* Web Development

#### Business

* Marketing
* Entrepreneurship
* Sales

#### Psychology

* Human Behavior
* Persuasion
* Cognitive Biases

#### Science

* Physics
* Biology
* Space Exploration

---

## Boss Battles

Face powerful educational bosses.

Examples:

* History Titan
* Psychology Phantom
* Science Dragon
* AI Overlord
* Business King

Battle Mechanics:

* Correct answers damage bosses
* Wrong answers reduce player health
* Strategic progression
* Unique rewards

---

## Knowledge Dungeons

Explore randomly generated learning dungeons.

Dungeon Themes:

* Ancient Library
* Space Station Omega
* AI Research Center
* Lost Civilization
* Dragon Academy

Each dungeon contains:

* Learning Rooms
* Mini Bosses
* Final Bosses
* Loot Rewards

---

## Loot System

Collect rare knowledge-themed items.

### Rarities

* Common
* Uncommon
* Rare
* Epic
* Legendary
* Mythic

Examples:

* Ancient Book
* Wisdom Crown
* Quantum Tome
* AI Core
* Philosopher Scroll

---

## Inventory System

Manage your collected items.

Features:

* Inventory Grid
* Search
* Sorting
* Filtering by rarity
* Favorite items
* Item details modal

---

## Collection System

Unlock collectible historical figures.

Categories:

* Scientists
* Inventors
* Philosophers
* Entrepreneurs
* Historical Figures

Examples:

* Albert Einstein
* Nikola Tesla
* Isaac Newton
* Alan Turing
* Leonardo da Vinci
* Aristotle

Track collection completion percentage.

---

## Knowledge Pets

Collect and level up companion pets.

Examples:

* Owl of Wisdom
* Baby Dragon
* AI Companion
* Phoenix Scholar
* Time Fox

Pet Bonuses:

* XP Boost
* Gold Boost
* Learning Multipliers

---

## Daily Spin Wheel

Spin once every 24 hours to earn rewards.

Possible Rewards:

* XP
* Gold
* Rare Loot
* Skill Points
* Bonus Quests

---

## Mystery Chests

Open treasure chests for random rewards.

Chest Types:

* Wooden Chest
* Silver Chest
* Golden Chest
* Mythic Chest

---

## Seasonal Progression

30-Day Seasons include:

* Seasonal achievements
* Exclusive rewards
* Seasonal titles
* Progress tracking

---

## Statistics Dashboard

Track your learning journey with detailed analytics.

Metrics:

* Total XP
* Facts Learned
* Quiz Accuracy
* Achievements Unlocked
* Streak History
* Category Mastery
* Inventory Value

---

# Technology Stack

Frontend:

* React
* TypeScript
* Vite
* Tailwind CSS
* shadcn/ui
* Framer Motion
* React Router

Storage:

* LocalStorage

Deployment:

* Static Hosting
* Vercel
* Netlify
* GitHub Pages

No backend required.

Optional external AI API support via Google Gemini.

Fully client-side with optional AI integration.

---

# Installation

## Clone Repository

```bash
git clone https://github.com/your-username/knowledgeverse-rpg.git
```

## Navigate Into Project

```bash
cd knowledgeverse-rpg
```

## Install Dependencies

```bash
npm install
```

## Set Up Environment Variables

Create a `.env` file in the project root with:

```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

This is optional. If not set, the app will still run using local fallback content generation.

> Do not commit `.env` to source control.

## Start Development Server

```bash
npm run dev
```

## Build For Production

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```

---

# Project Structure

```text
src/
│
├── components/
├── pages/
├── data/
├── hooks/
├── utils/
├── types/
├── assets/
│
├── App.tsx
├── main.tsx
│
└── routes/
```

---

# Data Persistence

All user data is stored locally using LocalStorage.

Stored Data:

* Character Profile
* XP
* Levels
* Inventory
* Achievements
* Skill Trees
* Quests
* Streaks
* Dungeon Progress
* Collections

No personal data is sent to external servers.

---

# Future Roadmap

Planned Enhancements:

* More Knowledge Categories
* Additional Dungeon Types
* Expanded Skill Trees
* New Pets
* New Bosses
* Advanced Achievement System
* Better Analytics
* Offline PWA Support
* Data Synchronization
* Community Challenges

---

# Mission

KnowledgeVerse RPG was created with one simple goal:

**Replace mindless scrolling with meaningful progression.**

Every fact learned, every quiz completed, and every challenge conquered makes your character stronger while making you smarter in real life.

Learn. Level Up. Conquer Knowledge.
