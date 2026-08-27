/**
 * Shared helpers for CLI option parsing.
 *
 * Several commands historically only accepted `--flag value` and silently
 * dropped `--flag=value`. That form is the usual GNU/POSIX style (and is
 * already supported by `skills find --owner=`), so missing it caused
 * `--skill=name` to install every skill instead of filtering (#2039).
 */

export function hasFlagName(arg: string, longName: string, shortName?: string): boolean {
  return (
    arg === longName ||
    arg.startsWith(`${longName}=`) ||
    (shortName !== undefined && arg === shortName)
  );
}

/**
 * Consume a flag that takes one or more values.
 *
 * Supports `--flag value [value...]`, `-f value [value...]`, and `--flag=value`.
 * Returns the last consumed index so a typical `for (let i; i++)` loop can
 * continue at the next token.
 */
export function consumeValueFlag(
  args: string[],
  i: number,
  arg: string,
  longName: string,
  shortName?: string,
  maxValues?: number
): { values: string[]; index: number; missing: boolean; matched: boolean } {
  const equalsPrefix = `${longName}=`;
  if (arg.startsWith(equalsPrefix)) {
    const value = arg.slice(equalsPrefix.length);
    return {
      values: value ? [value] : [],
      index: i,
      missing: !value,
      matched: true,
    };
  }

  if (arg === longName || (shortName !== undefined && arg === shortName)) {
    const values: string[] = [];
    const limit = maxValues ?? Number.POSITIVE_INFINITY;
    i += 1;
    let nextArg = args[i];
    while (i < args.length && values.length < limit && nextArg && !nextArg.startsWith('-')) {
      values.push(nextArg);
      i += 1;
      nextArg = args[i];
    }
    return {
      values,
      index: i - 1,
      missing: values.length === 0,
      matched: true,
    };
  }

  return { values: [], index: i, missing: false, matched: false };
}
