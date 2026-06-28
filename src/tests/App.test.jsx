import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import App from '../App';
import * as api from '../services/api';

// Mock the API calls
vi.mock('../services/api', () => {
  return {
    getUsers: vi.fn(),
    createUser: vi.fn(),
    updateUser: vi.fn(),
    deleteUser: vi.fn()
  };
});

const mockUsersList = [
  {
    id: 1,
    name: 'Leanne Graham',
    email: 'leanne@example.com',
    company: { name: 'Engineering' }
  },
  {
    id: 2,
    name: 'Ervin Howell',
    email: 'ervin@example.com',
    company: { name: 'Marketing' }
  }
];

describe('App Integration Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    api.getUsers.mockResolvedValue(mockUsersList);
  });

  it('renders application brand title and loading state', async () => {
    render(<App />);
    expect(screen.getByText('NexVihara')).toBeInTheDocument();
    expect(screen.getByText('User Management Engine')).toBeInTheDocument();

    // Verify mock API was called
    await waitFor(() => {
      expect(api.getUsers).toHaveBeenCalledTimes(1);
    });

    // Check that users are rendered in the list
    expect(await screen.findByText('Leanne')).toBeInTheDocument();
    expect(screen.getByText('Ervin')).toBeInTheDocument();
  });

  it('filters user list on search query changes', async () => {
    render(<App />);
    
    // Wait for list to load
    expect(await screen.findByText('Leanne')).toBeInTheDocument();
    expect(screen.getByText('Ervin')).toBeInTheDocument();

    const searchInput = screen.getByPlaceholderText(/search by name, email/i);
    
    // Search for "Leanne"
    fireEvent.change(searchInput, { target: { value: 'Leanne' } });

    // "Leanne" should match, "Ervin" should be hidden
    expect(screen.getByText('Leanne')).toBeInTheDocument();
    expect(screen.queryByText('Ervin')).not.toBeInTheDocument();

    // Reset search
    fireEvent.change(searchInput, { target: { value: '' } });
    expect(screen.getByText('Leanne')).toBeInTheDocument();
    expect(screen.getByText('Ervin')).toBeInTheDocument();
  });

  it('toggles body light/dark themes on click', async () => {
    const { act } = await import('@testing-library/react');
    render(<App />);
    
    // Wait for the async loading to finish first to prevent warning
    expect(await screen.findByText('Leanne')).toBeInTheDocument();

    const themeBtn = screen.getByTitle('Toggle Theme');
    expect(themeBtn).toBeInTheDocument();


    // Initial theme is light
    expect(document.documentElement.classList.contains('dark')).toBe(false);

    // Toggle once
    act(() => {
      fireEvent.click(themeBtn);
    });
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    // Toggle back
    act(() => {
      fireEvent.click(themeBtn);
    });
    expect(document.documentElement.classList.contains('dark')).toBe(false);
  });

});
