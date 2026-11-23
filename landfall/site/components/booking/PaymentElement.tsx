'use client';
/* =====================================================================
   Landfall: Stripe's Payment Element, dressed in Landfall's tokens
   - PaymentProvider: the Elements group in deferred-intent mode (the
     amount is shown before any PaymentIntent exists; checkout creates it
     on Pay). Cards only, manual capture, as the server's PaymentIntent.
   - PaymentFields: the card fields themselves (number, expiry, CVC and
     the billing country and postcode Stripe asks for), or a notice when
     no publishable key is configured (traveler wording; the cause is
     logged on the server by app/checkout/page.tsx).
   Colours, radius and type are the role values of app/styles/tokens.css
   for each palette, written out because Stripe's fields live in an
   iframe that can't read the site's CSS variables; keep these values in
   step with tokens.css. The site's own font files can't reach that
   iframe, so Stripe loads the sans itself through STRIPE_FONTS (Host
   Grotesk from Google Fonts; the site's CSP is unchanged, the request
   comes from Stripe's frame). Host Grotesk stays here by Varun's ruling
   (round 5); only the colours follow the round-5 palette (refine-r5.md 3.2).
   ===================================================================== */
import type { ReactNode } from 'react';
import { Elements, PaymentElement } from '@stripe/react-stripe-js';
import type { Appearance, StripeElementsOptionsMode } from '@stripe/stripe-js';
import { getStripe, stripeConfigured } from '@/lib/stripe-client';
import { PALETTE, type Palette } from '@/lib/palette';
import Notice from '@/components/ui/Notice';
import Icon from '@/components/ui/Icon';

const TOKENS: Record<Palette, { ink: string; muted: string; surface: string; field: string; focus: string; error: string; tint: string }> = {
  navy: { ink: '#111A3E', muted: '#525A70', surface: '#FFFFFF', field: '#868DA3', focus: '#1A5FD6', error: '#B3261E', tint: '#EBF2FE' },
  harbour: { ink: '#0A2A3C', muted: '#46606F', surface: '#FFFFFF', field: '#7E95A3', focus: '#C2410C', error: '#B3261E', tint: '#EAF6FB' }
};

/* the sans inside Stripe's iframe (refine-r4.md 9.3) */
const STRIPE_FONTS: StripeElementsOptionsMode['fonts'] = [{ cssSrc: 'https://fonts.googleapis.com/css2?family=Host+Grotesk:wght@400;500;600&display=swap' }];

export function stripeAppearance(p: Palette = PALETTE): Appearance {
  const t = TOKENS[p];
  return {
    theme: 'stripe',
    variables: {
      colorPrimary: t.focus,
      colorText: t.ink,
      colorTextSecondary: t.muted,
      colorBackground: t.surface,
      colorDanger: t.error,
      fontFamily: '"Host Grotesk", "Helvetica Neue", Arial, sans-serif',
      fontSizeBase: '16px',
      spacingUnit: '4px',
      borderRadius: '8px'
    },
    rules: {
      '.Label': { color: t.ink, fontWeight: '600', marginBottom: '6px' },
      '.Input': { border: `1px solid ${t.field}`, boxShadow: 'none', padding: '12px' },
      '.Input:focus': { border: `1px solid ${t.focus}`, boxShadow: `0 0 0 2px ${t.focus}`, outline: 'none' },
      '.Input--invalid': { border: `1px solid ${t.error}`, boxShadow: 'none' },
      '.Error': { color: t.error }
    }
  };
}

/* the Elements group for one checkout; `amount` is the total shown when the page opens */
export function PaymentProvider({ amount, currency, children }: { amount: number; currency: string; children: ReactNode }) {
  const options: StripeElementsOptionsMode = {
    mode: 'payment',
    amount: Math.max(1, amount),
    currency: currency.toLowerCase(),
    captureMethod: 'manual',
    allowedPaymentMethodTypes: ['card'],
    appearance: stripeAppearance(),
    fonts: STRIPE_FONTS,
    locale: 'en'
  };
  return <Elements stripe={getStripe()} options={options}>{children}</Elements>;
}

/* round 7: the test card, in place of Stripe's fields while Stripe has no keys and every booking is a test booking
   (server/env.ts testPayments). Nothing to type: Pay books a test booking and nothing is charged anywhere. */
export function TestCard() {
  return (
    <div className="pay-test">
      <div className="pay-test__row">
        <span className="pay-test__card" aria-hidden="true"><span className="pay-test__chip" /><span className="pay-test__num t-num">4242</span></span>
        <span className="pay-test__name"><b>Test card ending 4242</b><span className="t-small t-muted">Selected for this booking</span></span>
        <Icon name="check" className="pay-test__tick" />
      </div>
      <p className="t-small pay-test__note"><b>Test mode.</b> Card payments aren’t connected yet, so this booking is paid with a test card. No real money is taken and no real ticket or room is booked.</p>
    </div>
  );
}

export function PaymentFields({ disabled, onReady }: { disabled?: boolean; onReady?: () => void }) {
  if (!stripeConfigured()) {
    return (
      <Notice tone="warn" title="Card payments are unavailable right now">
        <p>Nothing has been charged. Try again in a little while.</p>
      </Notice>
    );
  }
  return (
    <PaymentElement
      onReady={onReady}
      options={{
        layout: 'tabs',
        readOnly: disabled,
        /* the booking confirmation email is the receipt; no Stripe terms text under the fields */
        terms: { card: 'never' }
      }}
    />
  );
}
