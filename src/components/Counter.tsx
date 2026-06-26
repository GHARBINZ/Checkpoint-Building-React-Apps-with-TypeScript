/**
 * Counter Component (TypeScript Conversion - Code 02)
 *
 * A class-based component that maintains and increments a numeric count.
 */

import React, { Component } from 'react';

/**
 * Step 1: Define an interface for the component's state shape.
 * In JavaScript, `state = { count: 0 }` had no type information.
 * TypeScript ensures `count` is always a number.
 */
interface CounterState {
  count: number;
}

/**
 * Step 2: Extend Component with generic type parameters.
 * - First generic `{}`  = props (empty, no props used)
 * - Second generic `CounterState` = state shape
 */
class Counter extends Component<{}, CounterState> {
  /**
   * Step 3: Explicitly type the state property with CounterState.
   * This gives autocomplete and prevents assigning wrong value types.
   */
  state: CounterState = {
    count: 0,
  };

  /**
   * Step 4: Type the increment method return value as void.
   * Arrow function syntax preserves `this` binding (same as original).
   */
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  /**
   * Step 5: Annotate render() return type as React.ReactNode.
   * Also fixed: original code had `return` on a separate line from JSX,
   * which causes Automatic Semicolon Insertion to return `undefined`.
   */
  render(): React.ReactNode {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
