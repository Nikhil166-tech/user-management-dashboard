import { describe, it, expect } from 'vitest';
import { parseFullName, combineName, validateUserForm } from '../utils/helpers';

describe('Name Parsers and Combiners', () => {
  it('should split full name into first and last name correctly', () => {
    expect(parseFullName('Leanne Graham')).toEqual({
      firstName: 'Leanne',
      lastName: 'Graham'
    });

    expect(parseFullName(' John  Doe ')).toEqual({
      firstName: 'John',
      lastName: 'Doe'
    });

    expect(parseFullName('Madonna')).toEqual({
      firstName: 'Madonna',
      lastName: ''
    });

    expect(parseFullName('')).toEqual({
      firstName: '',
      lastName: ''
    });

    expect(parseFullName(null)).toEqual({
      firstName: '',
      lastName: ''
    });
  });

  it('should combine first name and last name into full name correctly', () => {
    expect(combineName('Leanne', 'Graham')).toBe('Leanne Graham');
    expect(combineName(' John ', ' Doe ')).toBe('John Doe');
    expect(combineName('Madonna', '')).toBe('Madonna');
    expect(combineName(null, 'Smith')).toBe('Smith');
  });
});

describe('User Form Validation Utility', () => {
  it('should flag empty required fields', () => {
    const errors = validateUserForm({
      firstName: '',
      lastName: '',
      email: '',
      department: ''
    });

    expect(errors.firstName).toBe('First name is required');
    expect(errors.lastName).toBe('Last name is required');
    expect(errors.email).toBe('Email address is required');
    expect(errors.department).toBe('Department is required');
  });

  it('should flag short names', () => {
    const errors = validateUserForm({
      firstName: 'J',
      lastName: 'D',
      email: 'john@example.com',
      department: 'Engineering'
    });

    expect(errors.firstName).toBe('First name must be at least 2 characters');
    expect(errors.lastName).toBe('Last name must be at least 2 characters');
  });

  it('should flag invalid characters in names', () => {
    const errors = validateUserForm({
      firstName: 'John123',
      lastName: 'Doe#',
      email: 'john@example.com',
      department: 'Engineering'
    });

    expect(errors.firstName).toBe('First name contains invalid characters');
    expect(errors.lastName).toBe('Last name contains invalid characters');
  });

  it('should flag invalid email formats', () => {
    const invalidEmails = [
      'john',
      'john@',
      'john@example',
      'john.example.com',
      '@example.com'
    ];

    invalidEmails.forEach((email) => {
      const errors = validateUserForm({
        firstName: 'John',
        lastName: 'Doe',
        email,
        department: 'Engineering'
      });
      expect(errors.email).toBe('Please enter a valid email address');
    });
  });

  it('should return no errors for valid inputs', () => {
    const errors = validateUserForm({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      department: 'Engineering'
    });

    expect(Object.keys(errors).length).toBe(0);
  });
});
