/**
 * Greeting Component (TypeScript Conversion - Code 01)
 *
 * A simple functional component that displays a personalized greeting.
 */

import React from 'react';

/**
 * Step 1: Define a TypeScript interface for component props.
 * This replaces the untyped `{ name }` destructuring from JavaScript.
 * `name` is explicitly typed as `string` for compile-time safety.
 */
interface GreetingProps {
  name: string;
}

/**
 * Step 2: Annotate the component with React.FC<GreetingProps>.
 * React.FC (Function Component) tells TypeScript this is a React component
 * and automatically types `children` if needed.
 */
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
