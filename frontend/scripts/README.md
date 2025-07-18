# Frontend Scripts

[![Scripts](https://img.shields.io/badge/Scripts-Utility-green.svg)](https://github.com/your-username/rieltor-says)
[![Frontend](https://img.shields.io/badge/Frontend-Next.js-blue.svg)](https://nextjs.org/)
[![Testing](https://img.shields.io/badge/Testing-Isolated-orange.svg)](https://github.com/your-username/rieltor-says)

> Utility scripts for frontend development and maintenance in the Rieltor Says project.

## 📁 Purpose

This folder contains utility scripts for frontend development tasks, excluding test scripts which are stored in `_sandbox/tests/` for isolation.

## 🛠️ Available Scripts

### Development Scripts
- **Build scripts** - Production build automation
- **Deployment scripts** - Deployment automation
- **Utility scripts** - Development utilities
- **Maintenance scripts** - Code maintenance tools

### Testing Policy
- **Test scripts** are stored in `_sandbox/tests/` for isolation
- **Utility scripts** are stored here for development tasks
- **No test files** should be placed in this directory

## 🚀 Usage

### Running Scripts
```bash
# Navigate to scripts directory
cd frontend/scripts

# Run utility script
node script-name.js

# Run with parameters
node script-name.js --param value
```

### Script Categories
- **Build scripts** - `build-*.js`
- **Deploy scripts** - `deploy-*.js`
- **Utility scripts** - `util-*.js`
- **Maintenance scripts** - `maintenance-*.js`

## 📋 Script Guidelines

### Naming Convention
- **Descriptive names** - Clear and meaningful
- **Category prefix** - build-, deploy-, util-, maintenance-
- **Version suffix** - For versioned scripts

### Documentation
- **Header comments** - Script purpose and usage
- **Parameter documentation** - Input/output parameters
- **Example usage** - Practical examples
- **Error handling** - Error scenarios and solutions

### Code Quality
- **ESLint compliance** - Follow project linting rules
- **TypeScript** - Use TypeScript for type safety
- **Error handling** - Proper error handling and logging
- **Testing** - Unit tests for complex scripts

## 🔧 Development

### Adding New Scripts
1. **Follow naming convention** - Use appropriate prefix
2. **Add documentation** - Header comments and usage examples
3. **Include error handling** - Proper error management
4. **Test thoroughly** - Verify script functionality

### Script Structure
```javascript
#!/usr/bin/env node

/**
 * Script Name
 * Description: Brief description of script purpose
 * Usage: node script-name.js [options]
 * Author: Your Name
 * Date: YYYY-MM-DD
 */

// Imports
const fs = require('fs');
const path = require('path');

// Configuration
const CONFIG = {
  // Script configuration
};

// Main function
async function main() {
  try {
    // Script logic
    console.log('Script completed successfully');
  } catch (error) {
    console.error('Script failed:', error.message);
    process.exit(1);
  }
}

// Run script
if (require.main === module) {
  main();
}

module.exports = { main };
```

## 📝 Logging

### Log Structure
- **Script logs** - `frontend/logs/scripts.log`
- **Error logs** - `frontend/logs/errors.log`
- **Success logs** - `frontend/logs/success.log`

### Log Format
```javascript
const logScript = (level, message, data = {}) => {
  const timestamp = new Date().toISOString();
  const logEntry = {
    timestamp,
    level,
    script: 'script-name',
    message,
    data
  };
  
  console.log(JSON.stringify(logEntry));
};
```

## 🤝 Contributing

### Script Development Guidelines
1. **Follow existing patterns** - Maintain consistency
2. **Add comprehensive documentation** - Clear usage instructions
3. **Include error handling** - Robust error management
4. **Test thoroughly** - Verify all functionality

### Review Process
1. **Self-review** - Check your own scripts
2. **Peer review** - Get feedback from team
3. **Testing** - Verify in development environment
4. **Documentation** - Update documentation if needed

## 📄 License

This documentation is part of the Rieltor Says project and follows the same licensing terms.

## 🆘 Support

- **Script Issues**: [GitHub Issues](https://github.com/your-username/rieltor-says/issues)
- **Frontend Documentation**: [frontend/README.md](../README.md)
- **Project Documentation**: [instruction/](../../../instruction/README.md)

---

**Maintained with ❤️ for the Rieltor Says frontend team**
