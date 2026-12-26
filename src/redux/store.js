import { legacy_createStore as createStore } from 'redux';
import { counterReducer } from './reducers';

// Redux renamed createStore to legacy_createStore. It works the same way.
const store = createStore(counterReducer);

export default store;
