# React TypeScript Checkpoint

**Author:** Moahmed Amine Gharbi  
**Institution:** GoMyCode  
**Date:** June 2026

---

## Project Spec

| Field | Detail |
|-------|--------|
| **Project name** | React TypeScript Checkpoint |
| **Objective** | Convert two React JavaScript components to TypeScript with proper typing, documentation, and a runnable demo |
| **Scope** | `Greeting` (functional) and `Counter` (class-based) components |
| **Tech stack** | React 18, TypeScript 5, Vite |
| **Deliverables** | Typed `.tsx` source files, step-by-step conversion notes, this README |
| **Success criteria** | Components compile with `strict` mode, props/state are fully typed, code is commented |

### Functional requirements

1. **Greeting** — Accept a `name` prop (string) and render `Hello, {name}!`.
2. **Counter** — Display a count starting at 0 with a button that increments by 1.

### Non-functional requirements

- Enable TypeScript `strict` mode.
- Add inline comments explaining each conversion step.
- Fix the ASI bug in the original `Counter` render method.

---

## Conversion Steps Overview

### Code 01 — `Greeting` (Functional Component)

| Step | Action |
|------|--------|
| 1 | Rename file from `.jsx` / `.js` to `.tsx` |
| 2 | Create a `GreetingProps` interface with `name: string` |
| 3 | Type the component as `React.FC<GreetingProps>` |
| 4 | Install `@types/react` for React type definitions |

### Code 02 — `Counter` (Class Component)

| Step | Action |
|------|--------|
| 1 | Rename file to `.tsx` |
| 2 | Create a `CounterState` interface with `count: number` |
| 3 | Extend `Component<{}, CounterState>` with generic parameters |
| 4 | Explicitly type `state: CounterState` |
| 5 | Annotate methods: `increment(): void`, `render(): React.ReactNode` |
| 6 | Fix broken `return` — JSX must be on the same line as `return (` |

---

## Project Structure

```
react-typescript-checkpoint/
├── src/
│   ├── components/
│   │   ├── Greeting.tsx    # Code 01 — functional component
│   │   └── Counter.tsx     # Code 02 — class component
│   └── App.tsx             # Demo entry combining both components
├── package.json
├── tsconfig.json
└── README.md
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Type-check and build for production
npm run build
```

---

## Before vs After

### Code 01 — Before (JavaScript)

```jsx
const Greeting = ({ name }) => {
  return <div>Hello, {name}!</div>;
};
```

### Code 01 — After (TypeScript)

```tsx
interface GreetingProps {
  name: string;
}

const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};
```

### Code 02 — Before (JavaScript)

```jsx
class Counter extends Component {
  state = { count: 0 };
  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };
  render() {
    return
    ( <div>...</div> );  // Bug: ASI returns undefined
  }
}
```

### Code 02 — After (TypeScript)

```tsx
interface CounterState {
  count: number;
}

class Counter extends Component<{}, CounterState> {
  state: CounterState = { count: 0 };
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };
  render(): React.ReactNode {
    return (
      <div>...</div>
    );
  }
}
```

---

## Key TypeScript Concepts Used

- **Interfaces** — Define contracts for props and state objects.
- **Generics** — `Component<Props, State>` and `React.FC<Props>` parameterize types.
- **Strict mode** — Catches null/undefined errors and implicit `any` at compile time.
- **Type annotations** — Method return types (`void`, `React.ReactNode`) document intent.

---

## License

Educational project — GoMyCode checkpoint submission.
