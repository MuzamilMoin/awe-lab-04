# AWE Lab 04: State Management with Hooks, Context API and Redux

One React app that uses the right kind of state for each job.

| State | Tool | Reason |
|---|---|---|
| Login status and user data | Context API (`UserContext`) | Several components need it |
| Light or dark theme | Context API (`ThemeContext`) | The whole page needs it |
| Shared counter | Redux (`redux/`) | Changes go through actions and a reducer |
| Local click counter | `useState` | Only one component needs it |

- `useEffect` loads the users from https://jsonplaceholder.typicode.com/users when the app starts.
- `useLocalStorage` saves the login status and the theme, so both stay after a refresh.
- The login button only switches a state. It is a demo and not real security.

## Run

```
npm install
npm start
```
