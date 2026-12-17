import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import Footer from './index';
import Providers from '@/lib/providers';
import { localize } from '@/lib/i18n';
import '@testing-library/jest-dom';
import assert from 'node:assert';
import { describe, it } from '@jest/globals';


describe('Footer Component', () => {
  it('tracks the latest viewport coordinates outside the footer and fades on mouse leave', async () => {
    render(<Footer lang="pl" />);
    const { style } = screen.getByRole('contentinfo');

    fireEvent.mouseMove(window, { clientX: 12, clientY: 23 });
    fireEvent.mouseMove(window, { clientX: 420, clientY: 315 });
    await waitFor(() => {
      assert.equal(style.getPropertyValue('--mouse-x'), '420px');
      assert.equal(style.getPropertyValue('--mouse-y'), '315px');
      assert.equal(style.getPropertyValue('--glow-opacity'), '1');
    });

    fireEvent.mouseMove(window, { clientX: 0, clientY: 315 });
    fireEvent.mouseLeave(document);
    await new Promise(resolve => requestAnimationFrame(resolve));
    assert.equal(style.getPropertyValue('--glow-opacity'), '0');
  });

  it('stops updating the border glow when the footer unmounts', async () => {
    const { unmount } = render(<Footer lang="pl" />);
    const { style } = screen.getByRole('contentinfo');
    fireEvent.mouseMove(window, { clientX: 240, clientY: 120 });
    await waitFor(() => assert.equal(style.getPropertyValue('--glow-opacity'), '1'));

    fireEvent.mouseMove(window, { clientX: 250, clientY: 140 });
    unmount();
    const lastStyle = style.cssText;

    fireEvent.mouseLeave(document);
    fireEvent.mouseMove(window, { clientX: 10, clientY: 20 });
    await new Promise(resolve => requestAnimationFrame(resolve));
    assert.equal(style.cssText, lastStyle);
  });

  it('links to the six services, projects, guides and contact section', () => {
    render(<Footer lang="pl" />);
    const destinations = [
      ['/tworzenie-aplikacji', 'Aplikacje dedykowane'],
      ['/automatyzacja-procesow', 'Automatyzacja procesów'],
      ['/tworzenie-stron', 'Strony internetowe'],
      ['/integracje-systemow', 'Integracje systemów'],
      ['/mvp-prototypy', 'MVP i prototypy'],
      ['/agenci-ai', 'Agenci AI dla firm'],
      ['/realizacje', 'Realizacje'],
      ['/realizacje#demo', 'Interaktywne demo'],
      ['/how-we-build', 'Jak pracujemy'],
      ['/poradniki', 'Poradniki'],
      ['/#faq', 'FAQ'],
      ['/#o-nas', 'O nas'],
      ['/#team', 'Nasz zespół'],
      ['/#kontakt', 'Kontakt'],
      ['?showDialog=y', 'Napisz do nas'],
    ];
    for (const [href, name] of destinations) {
      assert.equal(screen.getByRole('link', { name }).getAttribute('href'), localize('pl', href));
    }
  });

  it.each<["de" | "en", string, string, string]>([
    ['de', 'Projekte', '/de/referenzen', 'Kontakt aufnehmen'],
    ['en', 'Projects', '/en/work', 'Get in touch'],
  ])('uses the %s navigation and contact labels', (lang, name, href, cta) => {
    render(<Providers lang={lang}><Footer lang={lang} /></Providers>);
    assert.equal(screen.getByRole('link', { name }).getAttribute('href'), href);
    assert.equal(screen.getByRole('link', { name: cta }).getAttribute('href'), '?showDialog=y');
    assert(screen.getByText(/notbyte_locale/));
  });

  it('displays correct contact info', () => {
    render(<Footer lang="pl" />);
    fireEvent.click(screen.getByText('Dane kontaktowe'));
    assert.equal(screen.getByText('+48 797 477 825').getAttribute('href'), 'tel:+48797477825');
    assert(screen.getByText(/Roberta Miki 2/));
    for (const address of screen.getAllByRole('link', { name: 'info@notbyte.com' })) {
      assert.equal(address.getAttribute('href'), 'mailto:info@notbyte.com');
    }
  });

  it('closes the footer details on Escape or an outside press', () => {
    render(<Footer lang="pl" />);
    const summary = screen.getByText('Prywatność');
    const details = summary.closest('details');
    fireEvent.click(summary);
    assert(details?.open);
    fireEvent.keyDown(summary, { key: 'Escape' });
    assert.equal(details.open, false);
    assert.equal(document.activeElement, summary);
    fireEvent.click(summary);
    assert(details.open);
    fireEvent.pointerDown(document.body);
    assert.equal(details.open, false);
  });

  it('has working social media links', () => {
    render(<Footer lang="pl" />);
    const instagramLink = screen.getByRole('link', { name: /instagram/i });
    assert(instagramLink.getAttribute('href') === 'https://www.instagram.com/not_byte/');
  });
});
