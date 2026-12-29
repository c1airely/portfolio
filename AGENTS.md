# Development Guidelines

## General
- Use React functional components.
- Use semantic HTML.
- Use clean, readable JavaScript.
- Prioritize maintainability and simplicity.
- Avoid unnecessary dependencies.

## Components
- Keep components modular and reusable.
- Separate page sections from reusable UI components.
- Avoid putting the entire website in App.jsx.
- Keep content/data separate from presentation where practical.

## CSS
- Use organized CSS files or CSS Modules.
- Use CSS variables for design tokens.
- Prefer Flexbox and CSS Grid.
- Avoid excessive absolute positioning.
- Avoid unnecessary inline styles.
- Use responsive units where appropriate.

## Responsive Design
- Follow the desktop and mobile Figma references.
- Do not simply scale down the desktop layout.
- Check tablet layouts as well.

## Design Fidelity
- Preserve the supplied Figma design.
- Do not introduce new colors, fonts, or visual styles
  without asking.
- Do not replace custom design elements with generic templates.

## Development Workflow
- Inspect existing files before modifying them.
- Explain planned changes before major implementation.
- Do not rewrite unrelated files.
- Test changes locally.
- Explain important implementation decisions.