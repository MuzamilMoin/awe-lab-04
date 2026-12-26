import React, { useState } from 'react';
import Card from './Card';

// This count belongs only to this component, so useState is enough.
function HookCounter() {
  const [count, setCount] = useState(0);
  return (
    <Card title="Local counter (useState)">
      <p>Clicks: <strong className="local-count">{count}</strong></p>
      <button className="local-inc" onClick={() => setCount(count + 1)}>Click me</button>
    </Card>
  );
}

export default HookCounter;
