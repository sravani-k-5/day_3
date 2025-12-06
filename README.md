# User Dashboard with API Integration

This project is a User Dashboard built for Day 3 of a JavaScript course, demonstrating various JavaScript concepts including callbacks, promises, API calls, and built-in methods.

## Features

- **Fetch and Display Users**: Loads user data from JSONPlaceholder API on page load
- **Add User**: Add new users via POST request with form validation
- **Edit User**: Edit existing users via PUT request
- **Delete User**: Delete users via DELETE request
- **Form Validation**: Client-side validation using JavaScript string methods
- **Responsive UI**: Clean, simple dashboard interface

## JavaScript Concepts Demonstrated

### Callbacks and Higher-Order Functions
- Custom `customFilter` function that mimics Array.filter() using forEach

### Promises and API Calls
- Uses `fetch()` API for all HTTP requests (GET, POST, PUT, DELETE)
- Promise chaining with `.then()` for handling responses
- Error handling with `.catch()`

### Array Methods
- `forEach()`: Iterating over users for display and custom filter
- `map()`: Extracting user IDs for logging
- `reduce()`: Counting total users
- `filter()`: Used in customFilter implementation

### String Methods
- `includes()`: Checking for '@' and '.' in email validation
- `split()`: Splitting email for domain validation
- `trim()`: Removing whitespace from inputs

### Object Methods
- `Object.keys()`: Getting editable fields for logging
- `Object.entries()`: Demonstrating object iteration

## Project Structure

```
day_3/
├── index.html          # Main HTML file
├── styles/
│   └── style.css       # CSS styles
├── scripts/
│   └── app.js          # Main JavaScript logic
├── README.md           # Project documentation
└── TODO.md             # Development tasks
```

## How to Run

1. Open `index.html` in a web browser
2. The dashboard will automatically load existing users
3. Use the form to add new users
4. Click "Edit" to modify existing users
5. Click "Delete" to remove users

## API Used

- **JSONPlaceholder**: https://jsonplaceholder.typicode.com/users
- Provides mock user data for demonstration purposes

## Console Logging

The application includes extensive console logging to demonstrate operations:
- User fetching and display
- Add/Edit/Delete operations
- Validation results
- Array and object method usage examples

Open browser developer tools to view console output.
