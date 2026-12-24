import { render, screen, fireEvent, cleanup, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Contact from '@/components/Contact';
import { submitContactForm } from '@/lib/submitContactForm';

vi.mock('@/hooks/useScrollAnimation', () => ({ useScrollAnimation: () => ({ current: null }) }));
vi.mock('@/lib/submitContactForm', () => ({ submitContactForm: vi.fn() }));
const send = vi.mocked(submitContactForm);
afterEach(() => { cleanup(); vi.resetAllMocks(); });

function fillForm() {
  render(<Contact />);
  fireEvent.change(screen.getByLabelText('Full Name'), { target: { value: 'Test Customer' } });
  fireEvent.change(screen.getByLabelText('Business / Project Type'), { target: { value: 'Wedding / Event' } });
  fireEvent.change(screen.getByLabelText('Email Address'), { target: { value: 'test@example.com' } });
  fireEvent.change(screen.getByLabelText('Contact Number'), { target: { value: '9876543210' } });
  fireEvent.change(screen.getByLabelText('Tell us about your project'), { target: { value: 'Digital invitation enquiry' } });
}

describe('enquiry confirmation', () => {
  it('reports success only after the email provider acknowledges the request', async () => {
    send.mockResolvedValueOnce(undefined);
    fillForm();
    fireEvent.click(screen.getByRole('button', { name: /Send Message/ }));
    await waitFor(() => expect(screen.getByText(/your enquiry was submitted successfully/i)).toBeInTheDocument());
    expect(send).toHaveBeenCalledTimes(1);
    expect(screen.queryByText('Send your message')).not.toBeInTheDocument();
  });

  it('keeps the form and does not claim delivery after opening an email draft', async () => {
    send.mockRejectedValueOnce(new Error('Provider unavailable'));
    fillForm();
    fireEvent.click(screen.getByRole('button', { name: /Send Message/ }));
    await screen.findByText(/Delivery could not be confirmed/i);
    const fallback = screen.getByRole('link', { name: /Send by email/i });
    expect(fallback.getAttribute('href')).toContain('mailto:');
    fallback.addEventListener('click', e => e.preventDefault());
    fireEvent.click(fallback);
    expect(screen.getByText(/Please press Send there/i)).toBeInTheDocument();
    expect(screen.queryByText(/your enquiry was submitted successfully/i)).not.toBeInTheDocument();
    expect(screen.getByLabelText('Full Name')).toHaveValue('Test Customer');
  });
});
