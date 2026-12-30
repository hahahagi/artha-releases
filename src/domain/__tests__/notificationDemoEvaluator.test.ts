import { describe, expect, it } from 'vitest';
import {
  DEMO_NOTIFICATIONS,
  evaluateDemoNotification,
} from '../notificationDemoEvaluator';

const getSample = (id: 'bank_ganesha' | 'promo_cashback' | 'otp_code') => {
  const found = DEMO_NOTIFICATIONS.find((item) => item.id === id);
  if (!found) throw new Error(`Sample ${id} not found`);
  return found;
};

describe('evaluateDemoNotification', () => {
  it('always blocks OTP regardless of filterPromo toggle', () => {
    const otp = getSample('otp_code');
    const whenFiltering = evaluateDemoNotification(otp, { filterPromo: true });
    const whenAllowing = evaluateDemoNotification(otp, { filterPromo: false });

    expect(whenFiltering.status).toBe('blocked_otp');
    expect(whenFiltering.entersQueue).toBe(false);
    expect(whenAllowing.status).toBe('blocked_otp');
    expect(whenAllowing.entersQueue).toBe(false);
  });

  it('filters promo when toggle is on and queues promo when toggle is off', () => {
    const promo = getSample('promo_cashback');
    const filtered = evaluateDemoNotification(promo, { filterPromo: true });
    const allowed = evaluateDemoNotification(promo, { filterPromo: false });

    expect(filtered.status).toBe('filtered_promo');
    expect(filtered.entersQueue).toBe(false);
    expect(allowed.status).toBe('queued');
    expect(allowed.entersQueue).toBe(true);
  });

  it('always queues Transaksi Bank Ganesha Rp 42.000 regardless of toggle', () => {
    const ganesha = getSample('bank_ganesha');
    const whenFiltering = evaluateDemoNotification(ganesha, { filterPromo: true });
    const whenAllowing = evaluateDemoNotification(ganesha, { filterPromo: false });

    expect(whenFiltering.status).toBe('queued');
    expect(whenFiltering.entersQueue).toBe(true);
    expect(whenAllowing.status).toBe('queued');
    expect(whenAllowing.entersQueue).toBe(true);
    expect(ganesha.amount).toBe(42000);
  });
});
