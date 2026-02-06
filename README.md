# Extreme Performance Optimization ~ Ujwal Mishra

This project focuses on handling massive datasets (10,000+ items) in Angular with high performance and zero unnecessary change detection.

## 🚀 Key Features
- **Signals**: Declarative reactive state management for fine-grained updates.
- **OnPush Strategy**: Optimization to skip change detection for stable components.
- **Reference Management**: Ensuring unchanged items maintain memory reference identity.
- **Grid UI**: Minimal, responsive 3-column grid layout with premium SCSS styling.

## 🛠 Tech Stack
- Angular 19+
- Signals API
- SCSS (Grid, Transitions)
- Functional Components

## 💡 How it Works
When a random item is updated, we use `Array.map()` to create a new object for the specific item but keep the **original reference** for everything else. Because we use `ChangeDetectionStrategy.OnPush`, Angular's change detector simply skips any component whose input reference hasn't changed.

Made with ⚡ by Ujwal Mishra
