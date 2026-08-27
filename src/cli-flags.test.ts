import { describe, expect, it } from 'vitest';
import { consumeValueFlag, hasFlagName } from './cli-flags.ts';

describe('hasFlagName', () => {
  it('matches long, short, and equals forms', () => {
    expect(hasFlagName('--skill', '--skill', '-s')).toBe(true);
    expect(hasFlagName('-s', '--skill', '-s')).toBe(true);
    expect(hasFlagName('--skill=grill-me', '--skill', '-s')).toBe(true);
    expect(hasFlagName('--agent', '--skill', '-s')).toBe(false);
  });
});

describe('consumeValueFlag', () => {
  it('parses --flag=value without consuming the next token', () => {
    const result = consumeValueFlag(
      ['source', '--skill=grill-me', '--yes'],
      1,
      '--skill=grill-me',
      '--skill',
      '-s'
    );
    expect(result).toEqual({
      values: ['grill-me'],
      index: 1,
      missing: false,
      matched: true,
    });
  });

  it('parses space-separated values until the next flag', () => {
    const args = ['source', '--skill', 'one', 'two', '-y'];
    const result = consumeValueFlag(args, 1, '--skill', '--skill', '-s');
    expect(result.values).toEqual(['one', 'two']);
    expect(result.index).toBe(3);
    expect(result.missing).toBe(false);
  });

  it('treats an empty equals value as missing', () => {
    const result = consumeValueFlag(['--metadata='], 0, '--metadata=', '--metadata');
    expect(result.values).toEqual([]);
    expect(result.missing).toBe(true);
    expect(result.matched).toBe(true);
  });

  it('honors maxValues for single-argument flags', () => {
    const args = ['--metadata', '{"a":1}', 'source'];
    const result = consumeValueFlag(args, 0, '--metadata', '--metadata', undefined, 1);
    expect(result.values).toEqual(['{"a":1}']);
    expect(result.index).toBe(1);
  });
});
