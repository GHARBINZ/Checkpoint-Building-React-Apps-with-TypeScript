# Project Spec — React TypeScript Checkpoint

**Student:** Moahmed Amine Gharbi  
**School:** GoMyCode  
**Checkpoint:** JavaScript → TypeScript Conversion

---

## Summary

Convert two React components from JavaScript to TypeScript, add type-safe interfaces, inline documentation, and package the result as a small demo app.

## Components

| # | Name | Pattern | Input | Output |
|---|------|---------|-------|--------|
| 01 | Greeting | Functional | `name: string` | Renders greeting text |
| 02 | Counter | Class | — | Renders count + increment button |

## Technical Requirements

- TypeScript with `strict: true`
- React 18 with `@types/react`
- File extension `.tsx` for JSX + TypeScript
- Comments explaining each conversion step

## Out of Scope

- Routing, API calls, styling framework, unit tests

## Acceptance Criteria

- [x] `GreetingProps` interface defines `name`
- [x] `CounterState` interface defines `count`
- [x] Class component uses `Component<{}, CounterState>`
- [x] Original `Counter` render bug fixed (ASI)
- [x] README with setup instructions and before/after examples
