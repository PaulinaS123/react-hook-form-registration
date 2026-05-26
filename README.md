# react-hook-form-registration

# React Hook Form User Registration Form

## Project Overview

This project is a User Registration Form built using React and React Hook Form. The application demonstrates modern form handling techniques using uncontrolled components, built-in validation, form state tracking, and localStorage persistence.

The form includes validation rules, async submission handling, loading states, password confirmation logic, and automatic draft saving.

---

## Features

- Full Name validation
- Email regex validation
- Secure password validation
- Confirm password matching
- Role selection dropdown
- Terms & Conditions checkbox validation
- Auto-focus on page load
- Real-time validation feedback
- LocalStorage draft caching
- Async simulated API submission
- Loading submission state
- Automatic form reset after successful submission

---

## Technologies Used

- React
- Vite
- React Hook Form
- JavaScript
- HTML/CSS

---

## Form Fields

The registration form contains:

- Full Name
- Email Address
- Password
- Confirm Password
- Role / Account Type
- Terms & Conditions Checkbox

---

## Validation Rules

### Full Name
- Required
- Minimum 3 characters

### Email
- Required
- Must match valid email format

### Password
- Required
- Minimum 8 characters
- Must contain:
  - 1 uppercase letter
  - 1 lowercase letter
  - 1 number

### Confirm Password
- Required
- Must exactly match password field

### Role
- Required
- User must select a valid role

### Terms & Conditions
- Required
- Checkbox must be checked

---

## Advanced Features Implemented

### Auto Focus
The Full Name field automatically receives focus when the application loads.

### Draft Persistence
The form automatically saves user input to localStorage using React Hook Form's `watch()` method.

### Loading State
The submit button changes from:

```text
Register
```
to:
```bash
Registering...
```
during simulated API submission.

Clone Repository
```bash
git clone https://github.com/PaulinaS123/react-hook-form-registration
```
Navigate Into Project
```bash
cd react-hook-form-registration
```
Install Dependencies
```bash
npm install
```
Install React Hook Form
```bash
npm install react-hook-form
```
Run Development Server
```bash
npm run dev
```
## Test Cases
Normal Test Cases
- Successful registration using valid data
- Password and Confirm Password match correctly
- Form data saves and reloads from localStorage
  
Edge Test Cases
- Invalid email format
- Weak password missing uppercase/lowercase/number
- Password mismatch
- Empty role selection
- Terms checkbox not selected
- Full Name under 3 characters
