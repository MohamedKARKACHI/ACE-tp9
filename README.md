# Account Management Portal

**Version 2.0.0** | A comprehensive financial account management solution

## Overview

Account Management Portal is a full-featured web application designed for efficient customer account administration. Built with cutting-edge React technologies and modern UI frameworks, this platform provides an intuitive interface for managing financial accounts with real-time data synchronization.

## Key Capabilities

### Account Operations
- **Account Creation**: Seamlessly create new customer accounts with initial balance configuration
- **Account Type Selection**: Support for multiple account types including checking and savings accounts
- **Date Management**: Flexible creation date assignment for accurate account tracking
- **Real-time Updates**: Instant synchronization with backend services

### User Interface
- **Responsive Design**: Fully responsive layout optimized for desktop, tablet, and mobile devices
- **Modern Card-based UI**: Clean, professional interface using Bootstrap 5 components
- **Interactive Tables**: Sortable and filterable account listings
- **Loading States**: Visual feedback during data operations
- **Error Handling**: Comprehensive error messages and user notifications

### Technical Features
- **RESTful API Integration**: Seamless communication with backend services
- **Async/Await Patterns**: Modern JavaScript for efficient data handling
- **Component-based Architecture**: Modular React components for maintainability
- **Performance Monitoring**: Built-in web vitals tracking

## Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (version 16 or higher)
- npm (version 8 or higher)
- A running backend API server on port 8082

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd account-management-system
   ```

2. **Install project dependencies**
   ```bash
   npm install
   ```
   This will install all required packages including React, Bootstrap, Axios, and testing libraries.

3. **Configure API endpoint**
   
   Edit `src/config.js` to match your backend API configuration:
   ```javascript
   const API_ENDPOINT = "http://localhost:8082/api";
   ```

4. **Start the development server**
   ```bash
   npm start
   ```
   The application will automatically open in your default browser at `http://localhost:3000`

## Project Structure

```
account-management-system/
├── public/                 # Static assets and HTML template
│   ├── index.html         # Main HTML entry point
│   ├── manifest.json      # PWA manifest configuration
│   └── robots.txt         # Search engine directives
├── src/                   # Source code directory
│   ├── components/        # React components
│   │   ├── AccountForm.js # Account creation form component
│   │   └── AccountList.js # Account listing and display component
│   ├── config.js          # API endpoint configuration
│   ├── App.js             # Main application component
│   ├── App.css            # Application-specific styles
│   ├── index.js           # React DOM entry point
│   └── index.css          # Global styles
├── package.json           # Project dependencies and scripts
└── README.md             # This file
```

## Available Scripts

### Development
```bash
npm start
```
Launches the development server with hot-reload functionality. The page will automatically refresh when you make code changes.

### Production Build
```bash
npm run build
```
Creates an optimized production build in the `build` folder. The build is minified and includes hashed filenames for optimal caching.

### Testing
```bash
npm test
```
Runs the test suite in interactive watch mode. Tests are written using Jest and React Testing Library.

### Eject (Advanced)
```bash
npm run eject
```
**Warning**: This is a one-way operation. Ejects from Create React App to expose all configuration files. Use only if you need full control over build configuration.

## Usage Guide

### Creating a New Account

1. Navigate to the "Create New Account" section
2. Enter the initial balance (must be a positive number)
3. Select the account creation date
4. Choose the account type (Checking or Savings)
5. Click "Create Account" to submit

### Viewing Accounts

- All accounts are automatically displayed in the "All Accounts" section
- Use the "Refresh" button to manually reload the account list
- Accounts are displayed in a responsive table format with:
  - Account ID
  - Current Balance (formatted as currency)
  - Creation Date (formatted for readability)
  - Account Type (with visual badges)

## Technology Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19.2.0 | UI framework |
| React DOM | 19.2.0 | DOM rendering |
| Bootstrap | 5.3.2 | CSS framework and components |
| Axios | 1.6.0 | HTTP client for API requests |
| React Scripts | 5.0.1 | Build tooling and configuration |
| Web Vitals | 2.1.4 | Performance monitoring |

## API Integration

The application communicates with a RESTful backend API. Ensure your backend server is running and accessible at the configured endpoint before starting the application.

### API Endpoints Used

- `GET /api/comptes` - Retrieve all accounts
- `POST /api/comptes` - Create a new account

### Request/Response Format

**Create Account Request:**
```json
{
  "solde": "1000.00",
  "dateCreation": "2024-01-15",
  "type": "COURANT"
}
```

**Account Response:**
```json
{
  "id": 1,
  "solde": "1000.00",
  "dateCreation": "2024-01-15",
  "type": "COURANT"
}
```

## Browser Support

This application supports all modern browsers:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### Common Issues

**Issue**: Accounts not loading
- **Solution**: Verify that the backend API server is running on port 8082
- Check the browser console for CORS errors
- Verify the API endpoint in `src/config.js`

**Issue**: Build fails
- **Solution**: Ensure all dependencies are installed with `npm install`
- Clear node_modules and package-lock.json, then reinstall
- Check Node.js version compatibility

**Issue**: Styles not applying
- **Solution**: Verify Bootstrap is properly imported in `src/index.js`
- Clear browser cache and restart the development server

## Contributing

This is a private project. For modifications or enhancements, please contact the project maintainer.

## License

Copyright © 2024. All rights reserved. This software is proprietary and confidential.

## Support

For technical support or questions, please refer to the project documentation or contact the development team.

---

**Last Updated**: 2024 | **Version**: 2.0.0
