import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import ConfirmModal from '../components/ConfirmModal';

const mockUser = {
  id: 3,
  firstName: 'Jane',
  lastName: 'Doe',
  email: 'jane@example.com',
  department: 'Marketing'
};

describe('ConfirmModal Component', () => {
  it('renders nothing when isOpen is false', () => {
    const { container } = render(
      <ConfirmModal
        isOpen={false}
        user={mockUser}
        isDeleting={false}
        onConfirm={vi.fn()}
        onCancel={vi.fn()}
      />
    );
    expect(container.firstChild).toBeNull();
  });

  it('renders nothing when user is null even if isOpen is true', () => {
    const { container } = render(
      <ConfirmModal
        isOpen={true}
        user={null}
        isDeleting={false}
        onConfirm={vi.fn()}
        onCancel={vi.fn()}
      />
    );
    expect(container.firstChild).toBeNull();
  });

  it('renders user name and department in the dialog', () => {
    render(
      <ConfirmModal
        isOpen={true}
        user={mockUser}
        isDeleting={false}
        onConfirm={vi.fn()}
        onCancel={vi.fn()}
      />
    );

    expect(screen.getByRole('alertdialog')).toBeInTheDocument();
    expect(screen.getByText('Delete User')).toBeInTheDocument();
    // "Jane Doe" appears in both the description <strong> and the user chip — both correct
    expect(screen.getAllByText('Jane Doe').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('Marketing')).toBeInTheDocument();
    // ID badge has aria-hidden so query by text directly
    expect(screen.getByText((content) => content.includes('3') && content.includes('#'))).toBeInTheDocument();
  });

  it('calls onConfirm when "Yes, Delete" button is clicked', () => {
    const onConfirm = vi.fn();
    render(
      <ConfirmModal
        isOpen={true}
        user={mockUser}
        isDeleting={false}
        onConfirm={onConfirm}
        onCancel={vi.fn()}
      />
    );

    // aria-label is "Confirm deletion of Jane Doe" — use that to find the button
    fireEvent.click(screen.getByRole('button', { name: /confirm deletion of jane doe/i }));
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it('calls onCancel when "Cancel" button is clicked', () => {
    const onCancel = vi.fn();
    render(
      <ConfirmModal
        isOpen={true}
        user={mockUser}
        isDeleting={false}
        onConfirm={vi.fn()}
        onCancel={onCancel}
      />
    );

    fireEvent.click(screen.getByRole('button', { name: /cancel/i }));
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it('disables both buttons while isDeleting is true', () => {
    render(
      <ConfirmModal
        isOpen={true}
        user={mockUser}
        isDeleting={true}
        onConfirm={vi.fn()}
        onCancel={vi.fn()}
      />
    );

    expect(screen.getByRole('button', { name: /cancel deletion/i })).toBeDisabled();
    expect(screen.getByRole('button', { name: /confirm deletion of jane doe/i })).toBeDisabled();
  });

  it('shows "Deleting…" text on the confirm button while isDeleting', () => {
    render(
      <ConfirmModal
        isOpen={true}
        user={mockUser}
        isDeleting={true}
        onConfirm={vi.fn()}
        onCancel={vi.fn()}
      />
    );

    // Button text changes to "Deleting…" during in-flight API call
    expect(screen.getByText('Deleting…')).toBeInTheDocument();
  });

  it('calls onCancel when the backdrop overlay is clicked', () => {
    const onCancel = vi.fn();
    render(
      <ConfirmModal
        isOpen={true}
        user={mockUser}
        isDeleting={false}
        onConfirm={vi.fn()}
        onCancel={onCancel}
      />
    );

    fireEvent.click(screen.getByRole('alertdialog'));
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it('does NOT call onCancel when overlay is clicked while isDeleting', () => {
    const onCancel = vi.fn();
    render(
      <ConfirmModal
        isOpen={true}
        user={mockUser}
        isDeleting={true}
        onConfirm={vi.fn()}
        onCancel={onCancel}
      />
    );

    fireEvent.click(screen.getByRole('alertdialog'));
    expect(onCancel).not.toHaveBeenCalled();
  });
});
