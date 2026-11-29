import { describe, it, expect } from 'vitest';
import { parseConfig } from '../src/config/parser.js';
import { serializeConfig } from '../src/config/serializer.js';
import { normalizeCrossfeed } from '../src/dsp/crossfeed.js';

describe('crossfeed and output balance integration', () => {
  it('round trips all balance positions with each crossfeed mode', () => {
    const base = parseConfig('Device: all\nPreamp: -6 dB\nFilter: ON PK Fc 1000 Hz Gain 3 dB Q 1\nCopy: L=R R=L');
    for (const mode of ['off', 'meier', 'chu']) {
      for (let balance = -12; balance <= 12; balance += 0.5) {
        const crossfeed = normalizeCrossfeed({ mode, frequency: 800, attenuation: 12, chuFrequency: 900, chuAttenuation: 8 });
        const text = serializeConfig({ ...base, crossfeed, balance });
        const restored = parseConfig(text);
        expect(restored.crossfeed).toEqual(crossfeed);
        expect(restored.balance).toBe(balance);
        expect(restored.preamp).toBe(-6);
        expect(restored.filters).toHaveLength(1);
        expect(restored.copies).toHaveLength(2);
        expect(restored.delays).toHaveLength(0);
        expect(serializeConfig(restored)).toBe(text);
        if (balance) expect(text.indexOf('# Neon Balance')).toBeGreaterThan(text.indexOf('# End Neon Crossfeed'));
      }
    }
  });
});
