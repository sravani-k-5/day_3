// Custom higher-order function: customFilter (callback)
function customFilter(array, callback) {
    const result = [];
    array.forEach(item => {
        if (callback(item)) {
            result.push(item);
        }
    });
    return result;
}

// API base URL
const API_URL = 'https://jsonplaceholder.typicode.com/users';

// Global variable to store current users
let currentUsers = [];

// DOM elements
const usersList = document.getElementById('users');
const form = document.getElementById('form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const usernameInput = document.getElementById('username');
const userIdInput = document.getElementById('user-id');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');
const formTitle = document.getElementById('form-title');

// Fetch and display users on load
function fetchUsers() {
    console.log('Fetching users...');
    fetch(API_URL)
        .then(response => {
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(users => {
            console.log('Users fetched successfully:', users.length, 'users');
            currentUsers = users; // Store users globally
            displayUsers(currentUsers);
        })
        .catch(error => {
            console.error('Error fetching users:', error);
        });
}

// Display users using array methods
function displayUsers(users) {
    usersList.innerHTML = '';
    users.forEach(user => {
        const li = document.createElement('li');
        li.innerHTML = `
            <div class="user-info">
                <strong>${user.name}</strong> (${user.username})<br>
                <span>${user.email}</span>
            </div>
            <div>
                <button class="edit-btn" data-id="${user.id}">Edit</button>
                <button class="delete-btn" data-id="${user.id}">Delete</button>
            </div>
        `;
        usersList.appendChild(li);
    });

    // Use map to get all user IDs for logging
    const userIds = users.map(user => user.id);
    console.log('Displayed user IDs:', userIds);

    // Use reduce to count users
    const totalUsers = users.reduce((count) => count + 1, 0);
    console.log('Total users displayed:', totalUsers);
}

// Add user with POST
function addUser(userData) {
    console.log('Adding user:', userData);
    return fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
    })
    .then(response => response.json())
    .then(newUser => {
        console.log('User added successfully:', newUser);
        // Add to local array and display immediately (since JSONPlaceholder doesn't persist)
        currentUsers.push(newUser);
        displayUsers(currentUsers);
        return newUser;
    });
}

// Edit user with PUT
function editUser(id, userData) {
    console.log('Editing user ID:', id, 'with data:', userData);
    return fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData),
    })
    .then(response => response.json())
    .then(updatedUser => {
        console.log('User updated successfully:', updatedUser);
        return updatedUser;
    });
}

// Delete user with DELETE
function deleteUser(id) {
    console.log('Deleting user ID:', id);
    return fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
    })
    .then(response => {
        if (response.ok) {
            console.log('User deleted successfully');
            return true;
        } else {
            throw new Error('Failed to delete user');
        }
    });
}

// Validate email using string methods
function validateEmail(email) {
    // Use includes to check for '@' and '.'
    if (!email.includes('@') || !email.includes('.')) {
        return false;
    }
    // Use split to check domain
    const parts = email.split('@');
    if (parts.length !== 2) return false;
    const domain = parts[1];
    if (!domain.includes('.')) return false;
    return true;
}

// Validate name using string methods
function validateName(name) {
    // Use trim and check length
    const trimmed = name.trim();
    return trimmed.length > 0 && trimmed.length <= 50;
}

// Handle form submission
form.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const username = usernameInput.value.trim();
    const id = userIdInput.value;

    // Validation using string methods
    if (!validateName(name)) {
        alert('Please enter a valid name (1-50 characters)');
        return;
    }

    if (!validateEmail(email)) {
        alert('Please enter a valid email address');
        return;
    }

    if (!validateName(username)) {
        alert('Please enter a valid username (1-50 characters)');
        return;
    }

    const userData = { name, email, username };

    if (id) {
        // Edit mode
        editUser(id, userData)
            .then(() => {
                resetForm();
                fetchUsers(); // Refresh list
            })
            .catch(error => {
                console.error('Error updating user:', error);
                alert('Failed to update user');
            });
    } else {
        // Add mode
        addUser(userData)
            .then(() => {
                resetForm();
                // No need to fetchUsers() as addUser already updates the display
            })
            .catch(error => {
                console.error('Error adding user:', error);
                alert('Failed to add user');
            });
    }
});

// Handle edit button click
usersList.addEventListener('click', function(e) {
    if (e.target.classList.contains('edit-btn')) {
        const id = e.target.getAttribute('data-id');
        // Fetch user data for editing
        fetch(`${API_URL}/${id}`)
            .then(response => response.json())
            .then(user => {
                // Populate form
                userIdInput.value = user.id;
                nameInput.value = user.name;
                emailInput.value = user.email;
                usernameInput.value = user.username;
                formTitle.textContent = 'Edit User';
                submitBtn.textContent = 'Update User';
                cancelBtn.style.display = 'inline-block';

                // Use Object.keys to log editable fields
                const editableFields = Object.keys(user).filter(key =>
                    ['name', 'email', 'username'].includes(key)
                );
                console.log('Editable fields for user:', editableFields);
            })
            .catch(error => {
                console.error('Error fetching user for edit:', error);
            });
    } else if (e.target.classList.contains('delete-btn')) {
        const id = e.target.getAttribute('data-id');
        if (confirm('Are you sure you want to delete this user?')) {
            deleteUser(id)
                .then(() => {
                    fetchUsers(); // Refresh list
                })
                .catch(error => {
                    console.error('Error deleting user:', error);
                    alert('Failed to delete user');
                });
        }
    }
});

// Handle cancel button
cancelBtn.addEventListener('click', resetForm);

// Reset form
function resetForm() {
    form.reset();
    userIdInput.value = '';
    formTitle.textContent = 'Add User';
    submitBtn.textContent = 'Add User';
    cancelBtn.style.display = 'none';
}

// Initialize app
document.addEventListener('DOMContentLoaded', fetchUsers);

// Demonstrate custom filter
console.log('Demonstrating customFilter:');
const sampleArray = [1, 2, 3, 4, 5, 6];
const evenNumbers = customFilter(sampleArray, num => num % 2 === 0);
console.log('Even numbers from [1,2,3,4,5,6]:', evenNumbers);

// Use Object.entries for logging
const sampleObject = { a: 1, b: 2, c: 3 };
console.log('Object entries:', Object.entries(sampleObject));
