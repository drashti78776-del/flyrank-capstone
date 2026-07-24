import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, test, expect, beforeEach } from 'vitest';
import SettingsForm from './SettingsForm';

describe('SettingsForm Component', () => {
  beforeEach(() => {
    localStorage.clear();
    // Reset theme attribute on document root
    document.documentElement.removeAttribute('data-theme');
  });

  test('renders all form fields with default values', () => {
    render(<SettingsForm />);

    expect(screen.getByRole('heading', { name: /Profile Settings/i })).toBeInTheDocument();
    
    // Inputs & Labels
    expect(screen.getByLabelText(/Full Name/i)).toHaveValue('Jane Doe');
    expect(screen.getByLabelText(/Email Address/i)).toHaveValue('jane.doe@example.com');
    expect(screen.getByLabelText(/Username/i)).toHaveValue('janedoe');
    
    // Bio and char counter
    const bioTextarea = screen.getByLabelText(/Bio/i);
    expect(bioTextarea).toHaveValue('Software engineer and design enthusiast.');
    expect(screen.getByText('40/200')).toBeInTheDocument(); // length of default bio is 40

    // Theme selector
    expect(screen.getByLabelText(/Theme Preference/i)).toHaveValue('system');

    // Checkboxes
    expect(screen.getByLabelText(/Email Notifications/i)).toBeChecked();
    expect(screen.getByLabelText(/Push Notifications/i)).not.toBeChecked();

    // Button
    expect(screen.getByRole('button', { name: /Save Changes/i })).toBeInTheDocument();
  });

  test('displays validation errors when fields are empty', async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);

    const fullNameInput = screen.getByLabelText(/Full Name/i);
    const emailInput = screen.getByLabelText(/Email Address/i);
    const usernameInput = screen.getByLabelText(/Username/i);

    // Clear the inputs
    await user.clear(fullNameInput);
    await user.clear(emailInput);
    await user.clear(usernameInput);

    // Submit form
    const submitBtn = screen.getByRole('button', { name: /Save Changes/i });
    await user.click(submitBtn);

    // Check for validation error messages
    expect(await screen.findByText('Full name is required.')).toBeInTheDocument();
    expect(await screen.findByText('Email address is required.')).toBeInTheDocument();
    expect(await screen.findByText('Username is required.')).toBeInTheDocument();

    // Verify aria-invalid states
    expect(fullNameInput).toHaveAttribute('aria-invalid', 'true');
    expect(emailInput).toHaveAttribute('aria-invalid', 'true');
    expect(usernameInput).toHaveAttribute('aria-invalid', 'true');
  });

  test('displays error for invalid Full Name (numbers, special chars, too short)', async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);

    const fullNameInput = screen.getByLabelText(/Full Name/i);

    // Test numbers in name
    await user.clear(fullNameInput);
    await user.type(fullNameInput, 'Jane123');
    await user.tab(); // trigger blur validation
    expect(await screen.findByText('Full name can only contain letters and spaces.')).toBeInTheDocument();

    // Test too short
    await user.clear(fullNameInput);
    await user.type(fullNameInput, 'J');
    await user.tab();
    expect(await screen.findByText('Full name must be at least 2 characters.')).toBeInTheDocument();
  });

  test('displays error for invalid Email address', async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);

    const emailInput = screen.getByLabelText(/Email Address/i);

    await user.clear(emailInput);
    await user.type(emailInput, 'invalid-email');
    await user.tab();
    expect(await screen.findByText('Please enter a valid email address.')).toBeInTheDocument();
  });

  test('displays error for invalid Username', async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);

    const usernameInput = screen.getByLabelText(/Username/i);

    // Test special chars
    await user.clear(usernameInput);
    await user.type(usernameInput, 'jane_doe!');
    await user.tab();
    expect(await screen.findByText('Username must be alphanumeric (no spaces or special characters).')).toBeInTheDocument();

    // Test too short
    await user.clear(usernameInput);
    await user.type(usernameInput, 'ja');
    await user.tab();
    expect(await screen.findByText('Username must be at least 3 characters.')).toBeInTheDocument();
  });

  test('updates character counter and shows limit error when exceeding 200 characters', async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);

    const bioTextarea = screen.getByLabelText(/Bio/i);
    await user.clear(bioTextarea);

    const longText = 'a'.repeat(201);
    // Directly fire input event to avoid typing 201 chars in RTL (faster)
    fireEvent.change(bioTextarea, { target: { name: 'bio', value: longText } });
    fireEvent.blur(bioTextarea);

    expect(screen.getByText('201/200')).toBeInTheDocument();
    expect(await screen.findByText('Bio cannot exceed 200 characters.')).toBeInTheDocument();
  });

  test('applies theme attribute to document element', async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);

    const themeSelect = screen.getByLabelText(/Theme Preference/i);

    // Default option is system, data-theme should not be set
    expect(document.documentElement.getAttribute('data-theme')).toBeNull();

    // Change to Dark
    await user.selectOptions(themeSelect, 'dark');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');

    // Change to Light
    await user.selectOptions(themeSelect, 'light');
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');

    // Change back to System
    await user.selectOptions(themeSelect, 'system');
    expect(document.documentElement.getAttribute('data-theme')).toBeNull();
  });

  test('disables the save button, displays saving spinner, and shows success message on submission', async () => {
    const user = userEvent.setup();
    render(<SettingsForm />);

    const submitBtn = screen.getByRole('button', { name: /Save Changes/i });
    
    // Submit the form
    await user.click(submitBtn);

    // Verify submitting state immediately
    expect(submitBtn).toBeDisabled();
    expect(screen.getByText('Saving...')).toBeInTheDocument();

    // Verify success banner is shown after delay (1000ms)
    // Wait for the success banner to appear in the document
    const successBanner = await screen.findByRole('alert', {}, { timeout: 1500 });
    expect(successBanner).toBeInTheDocument();
    expect(screen.getByText('Settings saved successfully!')).toBeInTheDocument();

    // Verify state reset after submit completes
    expect(submitBtn).not.toBeDisabled();
    expect(screen.getByText('Save Changes')).toBeInTheDocument();

    // Verify settings saved to localstorage
    const saved = localStorage.getItem('user_profile_settings');
    expect(saved).not.toBeNull();
    if (saved) {
      const parsed = JSON.parse(saved);
      expect(parsed.fullName).toBe('Jane Doe');
      expect(parsed.email).toBe('jane.doe@example.com');
    }

    // Dismiss banner
    const closeBtn = screen.getByRole('button', { name: /Dismiss success message/i });
    await user.click(closeBtn);
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});
