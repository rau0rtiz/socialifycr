import { describe, expect, it } from 'vitest';
import { bookingEventId, bookingValueFrom, economicQualification, eventTypeMatches, normEmail, normPhone, saleEventId, splitName } from '../../supabase/functions/_shared/capi-core';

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
  it('una capacidad económica afirmativa califica la agenda', () => {
    const result = economicQualification([{ question: 'La inversión total es de US$3.500. ¿Cuál opción describe mejor tu situación?', answer: 'Puedo asumir el total en cuotas' }]);
    expect(result.status).toBe('calificado');
    expect(result.answer).toBe('Puedo asumir el total en cuotas');
  });
  it('cualquier respuesta que dice que no puede pagar descarta la agenda', () => {
    expect(economicQualification([{ question: 'Capacidad económica', answer: 'No puedo pagar la inversión ahora' }]).status).toBe('no_califica');
    expect(economicQualification([{ question: 'Capacidad económica', answer: 'No tengo el presupuesto' }]).status).toBe('no_califica');
  });
  it('sin respuesta económica la agenda queda para revisión y no califica automáticamente', () => {
    expect(economicQualification([]).status).toBe('revisar');
    expect(economicQualification([{ question: 'Nombre completo', answer: 'Raúl Ortiz' }]).status).toBe('revisar');
  });
});

describe('economicQualification con pregunta de inversión mínima', () => {
  it('reconoce la pregunta nueva de inversión mínima', () => {
    const r = economicQualification([{ question: 'Sabiendo que la inversión mínima es de $2,000. ¿Cuál opción describe mejor tu situación?', answer: 'Puedo asumir la inversión y prefiero pagar de contado' }]);
    expect(r.status).toBe('calificado');
  });
});
