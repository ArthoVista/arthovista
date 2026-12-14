import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { BrowserRouter } from 'react-router-dom';
import Home from './Home';
import ConsultationModal from '../components/ConsultationModal';
import { ConsultationProvider } from '../context/ConsultationContext';

const renderHome = () => {
  return render(
    <ConsultationProvider>
      <BrowserRouter>
        <Home />
        <ConsultationModal />
      </BrowserRouter>
    </ConsultationProvider>
  );
};

describe('Homepage Integration Tests', () => {
  beforeEach(() => {
    sessionStorage.clear();
    vi.clearAllMocks();
  });

  it('renders hero title, primary actions, and advisor conversation in hero', () => {
    renderHome();

    expect(screen.getByText(/The right guidance/i)).toBeDefined();
    expect(screen.getByText(/for your next/i)).toBeDefined();
    expect(screen.getByText(/business move/i)).toBeDefined();

<<<<<<< HEAD
    // Verify Consultation Buttons
    const consultationButtons = screen.getAllByRole('button', { name: /Book a Consultation/i });
    expect(consultationButtons.length).toBeGreaterThanOrEqual(1);
=======
    expect(screen.getByRole('button', { name: /Book a Consultation/i })).toBeDefined();
    expect(screen.getByRole('link', { name: /View Our Achievements/i })).toBeDefined();
>>>>>>> testing

    expect(screen.getByAltText('Aman, business consultant')).toBeDefined();
    expect(screen.getByAltText('Priya, business advisor')).toBeDefined();
  });

  it('opens consultation modal when clicking Book a Consultation', () => {
    renderHome();

    const consultBtn = screen.getByRole('button', { name: /Book a Consultation/i });
    fireEvent.click(consultBtn);

<<<<<<< HEAD
    // Verify CTA button triggers
    const consultBtn = screen.getAllByRole('button', { name: /Book a Consultation/i })[0];
    expect(consultBtn).toBeDefined();
    fireEvent.click(consultBtn);
=======
    expect(screen.getByRole('dialog')).toBeDefined();
    expect(screen.getByText(/Let's Discuss Your/i)).toBeDefined();
>>>>>>> testing
  });
});
