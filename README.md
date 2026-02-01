# Redux Toolkit Counter App

A simple yet comprehensive React application demonstrating Redux Toolkit state management. This project showcases how to implement a counter with increment, decrement, and custom increment functionality using modern Redux patterns.

## 🚀 Features

- **Increment Counter**: Increase the counter value by 1
- **Decrement Counter**: Decrease the counter value by 1
- **Increment by Amount**: Add a custom value to the counter
- **Redux Toolkit Integration**: Modern Redux state management with simplified syntax
- **React Hooks**: Uses `useSelector` and `useDispatch` for clean component code

## 🛠️ Technologies Used

- **React 19.2.0** - UI library
- **Redux Toolkit 2.11.2** - Official Redux state management library
- **React-Redux 9.2.0** - React bindings for Redux
- **Vite 7.2.4** - Fast build tool and dev server
- **ESLint** - Code linting

## 📁 Project Structure

```
redux/
├── src/
│   ├── redux/
│   │   ├── features/
│   │   │   └── counterSlice.js    # Redux slice with counter logic
│   │   └── store.js                # Redux store configuration
│   ├── App.jsx                     # Main application component
│   ├── main.jsx                    # Application entry point with Provider
│   ├── index.css                   # Global styles
│   └── App.css                     # Component styles
├── public/                         # Static assets
├── package.json                    # Project dependencies
├── vite.config.js                  # Vite configuration
└── README.md                       # Project documentation
```

## 🎯 How It Works

### Redux Store Setup (`src/redux/store.js`)

The Redux store is configured using `configureStore` from Redux Toolkit, which includes good defaults like Redux DevTools support and thunk middleware:

```javascript
import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./features/counterSlice";

export const store = configureStore({
    reducer: {
        counter: counterReducer,
    }
});
```

### Counter Slice (`src/redux/features/counterSlice.js`)

The counter slice uses `createSlice` to define:
- **Initial State**: Starting counter value (0)
- **Reducers**: Actions that modify the state
  - `increment`: Adds 1 to the counter
  - `decrement`: Subtracts 1 from the counter
  - `incrementByAmount`: Adds a custom amount (from payload)

```javascript
export const counterSlice = createSlice({
    name: "counter",
    initialState: { value: 0 },
    reducers: {
        increment: (state) => { state.value += 1 },
        decrement: (state) => { state.value -= 1 },
        incrementByAmount: (state, action) => { 
            state.value += action.payload 
        }
    }
});
```

### Provider Setup (`src/main.jsx`)

The Redux `Provider` component wraps the entire application, making the store available to all components:

```javascript
import { Provider } from 'react-redux';
import { store } from './redux/store.js';

<Provider store={store}>
  <App />
</Provider>
```

### Using Redux in Components (`src/App.jsx`)

Components access the Redux store using hooks:
- `useSelector`: Reads state from the store
- `useDispatch`: Gets the dispatch function to send actions

```javascript
const count = useSelector((state) => state.counter.value);
const dispatch = useDispatch();

// Dispatching actions
dispatch(increment());
dispatch(decrement());
dispatch(incrementByAmount(5));
```

## 📜 Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build locally
- `npm run lint` - Run ESLint to check code quality

## 🎓 Key Redux Concepts Demonstrated

1. **Store**: Centralized state container
2. **Slice**: Redux Toolkit feature that combines actions and reducers
3. **Actions**: Events that describe what happened
4. **Reducers**: Pure functions that update state based on actions
5. **Provider**: React component that makes the store available
6. **Hooks**: `useSelector` and `useDispatch` for component integration

## 🔄 State Flow

1. User interacts with UI (clicks button, enters number)
2. Component dispatches an action using `dispatch(action())`
3. Redux store receives the action
4. Reducer function updates the state
5. Components subscribed to that state re-render automatically
6. UI reflects the updated state

## 📝 Example Usage

1. Click **Increment** to increase the counter by 1
2. Click **Decrement** to decrease the counter by 1
3. Enter a number in the input field and click **Increment by Amount** to add that value to the counter


---
