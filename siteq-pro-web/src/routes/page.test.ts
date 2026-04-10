import { render, screen } from '@testing-library/svelte';
import { describe, it, expect } from 'vitest';
import Page from './+page.svelte';

describe('Login Page', () => {
  it('should render the login form', () => {
    render(Page);
    expect(screen.getByText('Portal Sign-in')).toBeDefined();
    expect(screen.getByLabelText('Professional Email')).toBeDefined();
    expect(screen.getByLabelText('Access Key')).toBeDefined();
    expect(screen.getByText('Authorized Entry')).toBeDefined();
  });
});
