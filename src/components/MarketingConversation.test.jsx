import { render, screen, fireEvent, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import MarketingConversation from './MarketingConversation';

describe('MarketingConversation Unit Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders both advisor avatars with current alt text and webp sources', () => {
    render(<MarketingConversation />);

    const boyImg = screen.getByAltText('Aman, business consultant');
    const girlImg = screen.getByAltText('Priya, business advisor');

    expect(boyImg).toBeDefined();
    expect(girlImg).toBeDefined();
    expect(boyImg.getAttribute('src')).toBe('/marketing-boy.webp');
    expect(girlImg.getAttribute('src')).toBe('/marketing-girl.webp');
  });

  it('displays initial question and advances through answer and next topic timers', () => {
    render(<MarketingConversation />);

    expect(screen.getByText(/Aman · Consultant/i)).toBeDefined();
    expect(screen.getByText(/Which government schemes can support my business\?/i)).toBeDefined();
    expect(screen.getByText('Government Schemes')).toBeDefined();
    expect(screen.getByText('1/4')).toBeDefined();

    // Advance past QUESTION_TIME (3800ms) to reveal Priya's answer stage
    act(() => {
      vi.advanceTimersByTime(3800);
    });

    expect(screen.getByText(/Priya · Business Advisor/i)).toBeDefined();
    expect(
      screen.getByText(/We'll help you explore relevant schemes, eligibility criteria and funding opportunities\./i)
    ).toBeDefined();

    // Advance past ANSWER_TIME (4800ms) to cycle to second conversation
    act(() => {
      vi.advanceTimersByTime(4800);
    });

    expect(screen.getByText(/Can I get funding without heavy collateral\?/i)).toBeDefined();
    expect(screen.getByText('Funding Guidance')).toBeDefined();
    expect(screen.getByText('2/4')).toBeDefined();
  });

  it('advances to the next conversation when clicking the Next conversation button', () => {
    render(<MarketingConversation />);

    expect(screen.getByText('1/4')).toBeDefined();

    const nextButton = screen.getByRole('button', { name: /Next conversation/i });
    fireEvent.click(nextButton);

    expect(screen.getByText(/Can I get funding without heavy collateral\?/i)).toBeDefined();
    expect(screen.getByText('Funding Guidance')).toBeDefined();
    expect(screen.getByText('2/4')).toBeDefined();
  });
});
