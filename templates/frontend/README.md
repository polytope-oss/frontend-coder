# {{ project-name }}

A modern project template for building React applications.

## For Coding Agents

### Dependencies
To add packages, use the MCP tool:
```bash
__polytope__run(module: {{ project-name }}-add-dependencies, args: {packages: "axios react-query"})
```

## Theming & Styling Guidelines

This template uses **shadcn/ui's theme system** which automatically adapts to light/dark mode based on system preferences.

### Use Theme-Aware Classes
Always use shadcn/ui's semantic color classes that automatically adapt to the current theme:

```
// CORRECT - These work perfectly in both light and dark modes
<div className="bg-background text-foreground">
<div className="bg-card text-card-foreground">
<Button className="bg-primary text-primary-foreground">
<div className="border border-border">
```

### Key Rules
1. **Use shadcn components first** - Don't reinvent buttons, cards, inputs, etc.
