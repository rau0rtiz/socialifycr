import { describe, expect, it } from 'vitest';
import { bookingEventId, bookingValueFrom, eventTypeMatches, normEmail, normPhone, saleEventId, splitName } from '../../supabase/functions/_shared/capi-core';

describe('Conversiones Meta', () => {
  it('valor por agenda = ticket × % de cierre', () => {
    expect(bookingValueFrom(3500, 10)).toBe(350);
    expect(bookingValueFrom(3500, 0)).toBe(0);
  });
  it('teléfonos de 8 dígitos se asumen de Costa Rica', () => {
    expect(normPhone('8888-1234')).toBe('50688881234');
    expect(normPhone('+506 8888 1234')).toBe('50688881234');
    expect(normPhone('')).toBeNull();
  });
  it('correo y nombre normalizados', () => {
    expect(normEmail('  Karen@Mail.COM ')).toBe('karen@mail.com');
    expect(splitName('José Pérez Mora')).toEqual({ fn: 'jose', ln: 'mora' });
  });
  it('agenda y venta usan identificadores distintos y estables', () => {
    expect(bookingEventId('u1')).toBe('calendly:u1');
    expect(saleEventId('u1')).toBe('sale:u1');
  });
  it('sin tipos elegidos cuentan todos; si hay, solo esos', () => {
    expect(eventTypeMatches([], 'a')).toBe(true);
    expect(eventTypeMatches(['a'], 'a')).toBe(true);
    expect(eventTypeMatches(['a'], 'b')).toBe(false);
  });
});
