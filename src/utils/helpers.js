/**
 * Parses a full name string into first and last names.
 * Splitting is done by the first whitespace encountered.
 * 
 * @param {string} fullName 
 * @returns {{firstName: string, lastName: string}}
 */
export function parseFullName(fullName) {
  if (!fullName || typeof fullName !== 'string') {
    return { firstName: '', lastName: '' };
  }
  
  const trimmed = fullName.trim();
  const parts = trimmed.split(/\s+/);
  
  if (parts.length === 0 || !parts[0]) {
    return { firstName: '', lastName: '' };
  }
  
  if (parts.length === 1) {
    return {
      firstName: parts[0],
      lastName: ''
    };
  }
  
  return {
    firstName: parts[0],
    lastName: parts.slice(1).join(' ')
  };
}


/**
 * Combines first name and last name into a single formatted full name.
 * 
 * @param {string} firstName 
 * @param {string} lastName 
 * @returns {string}
 */
export function combineName(firstName, lastName) {
  return `${(firstName || '').trim()} ${(lastName || '').trim()}`.trim();
}

/**
 * Validates a user record on the client side.
 * 
 * @param {object} values - Form values
 * @param {string} values.firstName
 * @param {string} values.lastName
 * @param {string} values.email
 * @param {string} values.department
 * @returns {object} errors - Validation errors mapping fields to message strings
 */
export function validateUserForm(values) {
  const errors = {};
  
  // First Name validation
  const firstName = (values.firstName || '').trim();
  if (!firstName) {
    errors.firstName = 'First name is required';
  } else if (firstName.length < 2) {
    errors.firstName = 'First name must be at least 2 characters';
  } else if (!/^[A-Za-z\s-'\.]+$/.test(firstName)) {
    errors.firstName = 'First name contains invalid characters';
  }

  // Last Name validation
  const lastName = (values.lastName || '').trim();
  if (!lastName) {
    errors.lastName = 'Last name is required';
  } else if (lastName.length < 2) {
    errors.lastName = 'Last name must be at least 2 characters';
  } else if (!/^[A-Za-z\s-'\.]+$/.test(lastName)) {
    errors.lastName = 'Last name contains invalid characters';
  }

  // Email validation
  const email = (values.email || '').trim();
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!email) {
    errors.email = 'Email address is required';
  } else if (!emailRegex.test(email)) {
    errors.email = 'Please enter a valid email address';
  }

  // Department validation
  const department = (values.department || '').trim();
  if (!department) {
    errors.department = 'Department is required';
  }

  return errors;
}
