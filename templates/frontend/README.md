# {{ project-name }}

A modern project template for building React applications.

## For Coding Agents

**The server runs with hot reload enabled** - Your changes are automatically applied when you save files.

**ALWAYS check logs after making changes**: After any code change, verify it worked by checking the server logs:
```bash
__polytope__logs(container: {{ project-name }}, tail: 100)
```
Look for import errors, syntax errors, or runtime exceptions. The hot reload will show if your agent loaded successfully or if there are any errors.

### Dependencies
To add packages, use the MCP tool:
```bash
__polytope__run(module: {{ project-name }}-add-dependencies, args: {packages: "axios react-query"})
```

### Theming & Styling Guidelines

This template uses **shadcn/ui's theme system** which automatically adapts to light/dark mode based on system preferences.

### DON'T: Use Fixed Tailwind Colors
Never use standard Tailwind color classes - they break theme consistency:
```tsx
// WRONG - These will cause visibility issues
<div className="bg-white text-black">        // ❌ Breaks in dark mode
<div className="bg-gray-50 text-gray-900">   // ❌ No theme adaptation
```

### Working with Colors
When you need variations or special effects, use Tailwind's opacity modifiers:
```tsx
// Opacity modifiers maintain theme consistency
<div className="bg-primary/10">            // 10% opacity of primary color
<div className="text-muted-foreground/50"> // 50% opacity text
<div className="bg-gradient-to-r from-primary/20 to-secondary/20">
```

### ALWAYS Use shadcn/ui Components First
Never create custom HTML elements when shadcn components exist:

```tsx
// CORRECT - Use shadcn components
import { Button } from "~/components/ui/button";
<Button variant="destructive" onClick={handleClick}>Click me</Button>
<Button variant="outline">Cancel</Button>

// WRONG - Manual button styling (even with semantic colors)
<button className="px-4 py-2 bg-primary text-primary-foreground rounded hover:bg-primary/90">
```

### Key Rules
1. **Use shadcn components first** - Don't reinvent buttons, cards, inputs, etc.
