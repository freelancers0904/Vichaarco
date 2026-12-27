import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Portfolio from '@/components/Portfolio';

vi.mock('@/hooks/useScrollAnimation', () => ({ useScrollAnimation: () => ({ current: null }) }));

afterEach(cleanup);

describe('portfolio projects', () => {
  it('starts with the two real featured projects and no All Projects tab', () => {
    const { container } = render(<Portfolio />);
    expect(screen.getByRole('button', { name: /Featured Projects/ })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.queryByRole('button', { name: /All Projects/ })).not.toBeInTheDocument();
    expect(screen.getByText('Showing 2 of 11')).toBeInTheDocument();
    expect(container.querySelectorAll('article')).toHaveLength(2);
    expect(Array.from(container.querySelectorAll('article h3')).slice(0,2).map(h => h.textContent)).toEqual(['Alpha Industries', 'IPRO Coworking']);
    expect(screen.getByRole('heading', { name: 'Alpha Industries' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'IPRO Coworking' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Open Alpha Industries live website/i })).toHaveAttribute('href', 'https://alpha-industries-1.vercel.app/');
    expect(screen.getByRole('link', { name: /Open IPRO Coworking live website/i })).toHaveAttribute('href', 'https://ipro-coworking.vercel.app/');
    expect(container.querySelectorAll('iframe')).toHaveLength(0);
    expect(screen.getByAltText(/Alpha Industries website homepage/)).toHaveAttribute('src', '/project-previews/alpha.webp');
    expect(screen.queryByText('98')).not.toBeInTheDocument();
  });

  it('preserves all seven existing demos and adds two wedding invitation demos', () => {
    const { container } = render(<Portfolio />);
    const groups = [
      ['Featured Projects', 'Alpha Industries', 'IPRO Coworking'],
      ['Interior Design', 'Noor Interior Studio', 'Vaastu Interior Studio', 'Digital Interio'],
      ['Restaurant', 'Purna Kolhapuri Tadka'],
      ['Gym & Fitness', 'IronForge Gym', 'FitZone Pro'],
      ['Wedding & Events', 'Wedding Visuals'],
      ['Wedding Invitations', 'Diya Wedding Invitation', 'Royal Wedding Invitation'],
    ];
    for (const [category, ...names] of groups) {
      fireEvent.click(screen.getByRole('button', { name: new RegExp(category) }));
      for (const name of names) expect(screen.getByRole('heading', { name })).toBeInTheDocument();
      expect(container.querySelectorAll('iframe')).toHaveLength(0);
      expect(container.querySelectorAll('img')).toHaveLength(names.length);
    }
    fireEvent.click(screen.getByRole('button', { name: /Featured Projects/ }));
    expect(container.querySelectorAll('article')).toHaveLength(2);
    expect(screen.getByText('Showing 2 of 11')).toBeInTheDocument();
  });

  it('links each wedding invitation card to its verified production deployment', () => {
    const { container } = render(<Portfolio />);
    fireEvent.click(screen.getByRole('button', { name: /Wedding Invitations/ }));
    expect(screen.getByText('Showing 2 of 11')).toBeInTheDocument();
    expect(container.querySelectorAll('article')).toHaveLength(2);
    expect(screen.getByRole('link', { name: /Open Diya Wedding Invitation live website/i })).toHaveAttribute('href', 'https://wedding-invitation-diya.vercel.app/');
    expect(screen.getByRole('link', { name: /Open Royal Wedding Invitation live website/i })).toHaveAttribute('href', 'https://wedding-invitation-seven-eta-56.vercel.app/');
  });
});
