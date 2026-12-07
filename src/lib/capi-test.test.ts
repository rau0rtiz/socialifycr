import { describe, expect, it } from 'vitest';
import { testCodeError, testEventInput } from '../../supabase/functions/_shared/capi-test';

describe('Pruebas CAPI aisladas', () => {
  const flow = { booking_event: 'Schedule', booking_value: 700, currency: 'USD' };
  it('permite probar cualquier evento sin cambiar las agendas', () => {
    expect(testEventInput(flow, { event_name: 'VentaCerrada', value: 3500, currency: 'CRC' })).toEqual({ event_name: 'VentaCerrada', value: 3500, currency: 'CRC', test: true });
    expect(flow).toEqual({ booking_event: 'Schedule', booking_value: 700, currency: 'USD' });
  });
  it('una prueba siempre lleva test true, incluso con Purchase', () => {
    expect(testEventInput(flow, { event_name: 'Purchase', value: 0 })).toEqual({ event_name: 'Purchase', value: 0, currency: 'USD', test: true });
  });
  it('no permite enviar pruebas sin código de Meta', () => {
    expect(testCodeError(null)).not.toBeNull();
    expect(testCodeError('')).not.toBeNull();
    expect(testCodeError('12345')).not.toBeNull();
    expect(testCodeError('TEST31849')).toBeNull();
  });
  it('rechaza valores negativos, no finitos y nombres inválidos', () => {
    expect(() => testEventInput(flow, { value: -1 })).toThrow();
    expect(() => testEventInput(flow, { value: NaN })).toThrow();
    expect(() => testEventInput(flow, { event_name: 'Venta cerrada' })).toThrow();
  });
});