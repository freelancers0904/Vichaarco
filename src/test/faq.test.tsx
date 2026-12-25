import { render, fireEvent, cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import FAQ from '@/components/FAQ';

vi.mock('@/hooks/useScrollAnimation', () => ({ useScrollAnimation: () => ({ current: null }) }));
afterEach(cleanup);

describe('FAQ accordion', () => {
  it('opens only the selected question and allows it to be closed again', () => {
    const { container } = render(<FAQ />);
    const items = Array.from(container.querySelectorAll<HTMLDetailsElement>('.studio-faq-item'));
    expect(items.every(item => !item.open)).toBe(true);
    fireEvent.click(items[0].querySelector('summary')!);
    expect(items[0].open).toBe(true);
    fireEvent.click(items[1].querySelector('summary')!);
    expect(items[0].open).toBe(false);
    expect(items[1].open).toBe(true);
    expect(items.filter(item => item.open)).toHaveLength(1);
    fireEvent.click(items[1].querySelector('summary')!);
    expect(items.every(item => !item.open)).toBe(true);
  });
});
