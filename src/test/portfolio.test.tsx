import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import Portfolio from '@/components/Portfolio';

vi.mock('@/hooks/useScrollAnimation', () => ({ useScrollAnimation: () => ({ current: null }) }));

afterEach(cleanup);

describe('portfolio projects', () => {
  it('starts with two real featured projects, uses local images and links to the live sites', () => {
    const { container } = render(<Portfolio />);
    expect(screen.getByRole('button', { name: 'Featured Projects' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('heading', { name: 'Alpha Industries' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'IPRO Coworking' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Open Alpha Industries live website/i })).toHaveAttribute('href', 'https://alpha-industries-1.vercel.app/');
    expect(screen.getByRole('link', { name: /Open IPRO Coworking live website/i })).toHaveAttribute('href', 'https://ipro-coworking.vercel.app/');
    expect(container.querySelectorAll('iframe')).toHaveLength(0);
    expect(screen.getByAltText(/Alpha Industries website homepage/)).toHaveAttribute('src', '/project-previews/alpha.webp');
    expect(screen.queryByText('98')).not.toBeInTheDocument();
  });

  it('preserves all seven existing demo projects under the original filters', () => {
    const { container } = render(<Portfolio />);
    const groups = [
      ['Interior Design', 'Noor Interior Studio', 'Vaastu Interior Studio', 'Digital Interio'],
      ['Restaurant', 'Purna Kolhapuri Tadka'],
      ['Gym & Fitness', 'IronForge Gym', 'FitZone Pro'],
      ['Wedding & Events', 'Wedding Visuals'],
    ];
    for (const [category, ...names] of groups) {
      fireEvent.click(screen.getByRole('button', { name: category }));
      for (const name of names) expect(screen.getByRole('heading', { name })).toBeInTheDocument();
      expect(container.querySelectorAll('iframe')).toHaveLength(0);
      expect(container.querySelectorAll('img')).toHaveLength(names.length);
    }
  });
});
