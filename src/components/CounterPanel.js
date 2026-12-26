import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Card from './Card';
import { useUser } from '../context/UserContext';
import { increment, decrement } from '../redux/actions';

// Uses both states: the count from Redux and the user from Context.
function CounterPanel() {
  const count = useSelector((state) => state.count);
  const dispatch = useDispatch();
  const { loggedIn, user } = useUser();
  const name = loggedIn && user ? user.name : 'Guest';

  return (
    <Card title="Counter (Redux)">
      <p>{name}'s count: <strong className="count">{count}</strong></p>
      <button className="inc" onClick={() => dispatch(increment())}>Increment</button>{' '}
      <button className="dec" onClick={() => dispatch(decrement())}>Decrement</button>
    </Card>
  );
}

export default CounterPanel;
