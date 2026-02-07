# Extreme Performance Optimization ~ Ujwal Mishra

This project focuses on handling massive datasets (10,000+ items) in Angular with high performance and zero unnecessary change detection.

## 🚀 Key Features
- **Signals**: Declarative reactive state management for fine-grained updates.
- **OnPush Strategy**: Optimization to skip change detection for stable components.
- **Reference Management**: Ensuring unchanged items maintain memory reference identity.
- **Grid UI**: Minimal, responsive 3-column grid layout with premium SCSS styling.

## 🛠 Tech Stack
- Angular
- Signals API
- SCSS (Grid, Transitions)
- Functional Components

## 💡 How it Works
The project demonstrates **Granular Change Detection**. Instead of updating items randomly, each cart item has its own **Update Item** button:

1.  **Direct Updates**: When you click an "Update" button, only that specific item's state is modified in the Signal array.
2.  **Referential Integrity**: We use `Array.map()` to create a new object only for the clicked item, while maintaining the **same memory reference** for all other 9,999 items.
3.  **OnPush Optimization**: Because of `ChangeDetectionStrategy.OnPush`, Angular only re-renders the specific component whose input reference has changed.

This proves that even with 10,000 components, Angular only does work for the one component that actually changed!



Video :- https://github.com/user-attachments/assets/ecd79a31-abe2-4d59-b90c-00030d5c0812


