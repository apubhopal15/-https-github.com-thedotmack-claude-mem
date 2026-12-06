import { describe, expect, it } from 'bun:test';
import { isOutsideTempRoots, outsideTempDir } from './hermetic.js';

describe('isOutsideTempRoots', () => {
  it('rejects a path under a temp root at a path boundary', () => {
    expect(isOutsideTempRoots('/tmp/witness', ['/tmp'])).toBe(false);
    expect(isOutsideTempRoots('/tmp', ['/tmp'])).toBe(false);
    expect(isOutsideTempRoots('/anything', ['/'])).toBe(false);
    expect(isOutsideTempRoots('/var/tmp/witness', ['/tmp'])).toBe(true);
    expect(isOutsideTempRoots('/home/operator/tmp/witness', ['/tmp'])).toBe(true);
    expect(isOutsideTempRoots('/home/operator/witness', ['/tmp', '/var/tmp'])).toBe(true);
  });
});

describe('outsideTempDir', () => {
  it('refuses to hand out a directory inside an allowed root', () => {
    expect(() => outsideTempDir('witness', ['/'])).toThrow(/inside a system temp root/);
  });
});
