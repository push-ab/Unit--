import healthIndicator from '../src/js/health.js';

describe('Health Indicator Function', () => {
  test('health > 50 returns "healthy"', () => {
    expect(healthIndicator({ name: 'Маг', health: 90 })).toBe('healthy');
  });

  test('health = 50 returns "wounded"', () => {
    expect(healthIndicator({ name: 'Маг', health: 50 })).toBe('wounded');
  });

  test('health = 15 returns "wounded"', () => {
    expect(healthIndicator({ name: 'Маг', health: 15 })).toBe('wounded');
  });

  test('health between 15 and 50 returns "wounded"', () => {
    expect(healthIndicator({ name: 'Воин', health: 30 })).toBe('wounded');
  });

  test('health < 15 returns "critical"', () => {
    expect(healthIndicator({ name: 'Лучник', health: 10 })).toBe('critical');
  });

  test('health = 0 returns "critical"', () => {
    expect(healthIndicator({ name: 'Мертвец', health: 0 })).toBe('critical');
  });
});