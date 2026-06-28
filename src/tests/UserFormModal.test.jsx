import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import UserFormModal from '../components/UserFormModal';

describe('UserFormModal Component', () => {
  const mockClose = vi.fn();
  const mockSubmit = vi.fn();

  it('should not render anything if isOpen is false', () => {
    const { container } = render(
      <UserFormModal isOpen={false} user={null} onClose={mockClose} onSubmit={mockSubmit} isSaving={false} />
    );
    expect(container.firstChild).toBeNull();
  });

  it('should render empty form fields for a new user', () => {
    render(
      <UserFormModal isOpen={true} user={null} onClose={mockClose} onSubmit={mockSubmit} isSaving={false} />
    );

    expect(screen.getByRole('heading', { name: /add new user/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/first name/i)).toHaveValue('');
    expect(screen.getByLabelText(/last name/i)).toHaveValue('');
    expect(screen.getByLabelText(/email address/i)).toHaveValue('');
    expect(screen.getByLabelText(/department/i)).toHaveValue('');
  });

  it('should pre-populate form fields when editing a user', () => {
    const editUser = {
      id: 1,
      firstName: 'Leanne',
      lastName: 'Graham',
      email: 'leanne@example.com',
      department: 'Engineering'
    };

    render(
      <UserFormModal isOpen={true} user={editUser} onClose={mockClose} onSubmit={mockSubmit} isSaving={false} />
    );

    expect(screen.getByRole('heading', { name: /edit user details/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/first name/i)).toHaveValue('Leanne');
    expect(screen.getByLabelText(/last name/i)).toHaveValue('Graham');
    expect(screen.getByLabelText(/email address/i)).toHaveValue('leanne@example.com');
    expect(screen.getByLabelText(/department/i)).toHaveValue('Engineering');
  });

  it('should trigger validations and show error messages on submit with empty fields', async () => {
    render(
      <UserFormModal isOpen={true} user={null} onClose={mockClose} onSubmit={mockSubmit} isSaving={false} />
    );

    const submitBtn = screen.getByRole('button', { name: /add user/i });
    fireEvent.click(submitBtn);

    expect(await screen.findByText('First name is required')).toBeInTheDocument();
    expect(screen.getByText('Last name is required')).toBeInTheDocument();
    expect(screen.getByText('Email address is required')).toBeInTheDocument();
    expect(screen.getByText('Department is required')).toBeInTheDocument();

    expect(mockSubmit).not.toHaveBeenCalled();
  });

  it('should show email validation errors when email is invalid', async () => {
    render(
      <UserFormModal isOpen={true} user={null} onClose={mockClose} onSubmit={mockSubmit} isSaving={false} />
    );

    const firstNameInput = screen.getByLabelText(/first name/i);
    const lastNameInput = screen.getByLabelText(/last name/i);
    const emailInput = screen.getByLabelText(/email address/i);
    const deptSelect = screen.getByLabelText(/department/i);

    fireEvent.change(firstNameInput, { target: { value: 'John' } });
    fireEvent.change(lastNameInput, { target: { value: 'Doe' } });
    fireEvent.change(emailInput, { target: { value: 'invalid-email' } });
    fireEvent.change(deptSelect, { target: { value: 'Engineering' } });

    const submitBtn = screen.getByRole('button', { name: /add user/i });
    fireEvent.click(submitBtn);

    expect(await screen.findByText('Please enter a valid email address')).toBeInTheDocument();
    expect(mockSubmit).not.toHaveBeenCalled();
  });

  it('should call onSubmit with input values when valid', () => {
    render(
      <UserFormModal isOpen={true} user={null} onClose={mockClose} onSubmit={mockSubmit} isSaving={false} />
    );

    fireEvent.change(screen.getByLabelText(/first name/i), { target: { value: 'John' } });
    fireEvent.change(screen.getByLabelText(/last name/i), { target: { value: 'Doe' } });
    fireEvent.change(screen.getByLabelText(/email address/i), { target: { value: 'john.doe@example.com' } });
    fireEvent.change(screen.getByLabelText(/department/i), { target: { value: 'Engineering' } });

    const submitBtn = screen.getByRole('button', { name: /add user/i });
    fireEvent.click(submitBtn);

    expect(mockSubmit).toHaveBeenCalledWith({
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      department: 'Engineering'
    });
  });
});
