/**
 * Root application component — demonstrates both converted components.
 */

import React from 'react';
import Greeting from './components/Greeting';
import Counter from './components/Counter';

const App: React.FC = () => {
  return (
    <main>
      <Greeting name="Moahmed Amine Gharbi" />
      <Counter />
    </main>
  );
};

export default App;
