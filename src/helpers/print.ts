/**
 * print()
 *
 * Funciona como console.log: recibe cualquier cantidad de valores,
 * los muestra en la consola del navegador y también en la página,
 * con colores según el tipo de cada valor.
 */

type TokenType =
  | 'text'
  | 'string'
  | 'number'
  | 'boolean'
  | 'nullish'
  | 'key'
  | 'punctuation'
  | 'class'
  | 'function'
  | 'symbol'
  | 'error';

interface Token {
  text: string;
  type: TokenType;
}

// Los objetos siempre se muestran tabulados; los arrays cortos, en una sola línea
const MAX_INLINE_LENGTH = 72;
const INDENT = '  ';

const token = (text: string, type: TokenType): Token => ({ text, type });

const tokensToText = (tokens: Token[]) => tokens.map(({ text }) => text).join('');

const quote = (text: string) => `'${text.replaceAll('\\', '\\\\').replaceAll("'", "\\'")}'`;

const formatKey = (key: string): Token =>
  token(/^[A-Za-z_$][\w$]*$/.test(key) ? key : quote(key), 'key');

const getClassName = (value: object): string | undefined => {
  const name = value.constructor?.name;
  return name && name !== 'Object' && name !== 'Array' ? name : undefined;
};

const getEntries = (value: object): [key: Token[], value: unknown][] => {
  if (Array.isArray(value) || value instanceof Set) {
    return [...value].map((item) => [[], item]);
  }

  if (value instanceof Map) {
    return [...value].map(([key, item]) => [
      [...inspect(key), token(' => ', 'punctuation')],
      item,
    ]);
  }

  return Object.entries(value).map(([key, item]) => [
    [formatKey(key), token(': ', 'punctuation')],
    item,
  ]);
};

const inspectObject = (
  value: object,
  depth: number,
  seen: WeakSet<object>,
  column: number,
): Token[] => {
  if (value instanceof Error) return [token(`${value.name}: ${value.message}`, 'error')];
  if (value instanceof Date) return [token(value.toLocaleString(), 'string')];
  if (seen.has(value)) return [token('[Circular]', 'nullish')];

  seen.add(value);

  const className = getClassName(value);
  const prefix = className ? [token(`${className} `, 'class')] : [];
  const isList = Array.isArray(value) || value instanceof Set;
  const [open, close] = isList ? ['[', ']'] : ['{', '}'];

  const items = getEntries(value).map(([key, item]) => [
    ...key,
    ...inspect(item, depth + 1, seen),
  ]);

  seen.delete(value);

  if (items.length === 0) {
    return [...prefix, token(`${open}${close}`, 'punctuation')];
  }

  const inline = [
    ...prefix,
    token(`${open} `, 'punctuation'),
    ...items.flatMap((item, index) => (index === 0 ? item : [token(', ', 'punctuation'), ...item])),
    token(` ${close}`, 'punctuation'),
  ];

  const inlineText = tokensToText(inline);
  const fitsInline =
    isList &&
    !inlineText.includes('\n') &&
    column + inlineText.length + depth * 2 <= MAX_INLINE_LENGTH;

  if (fitsInline) return inline;

  const padding = INDENT.repeat(depth);

  return [
    ...prefix,
    token(open, 'punctuation'),
    ...items.flatMap((item, index) => [
      token(`\n${padding}${INDENT}`, 'text'),
      ...item,
      ...(index < items.length - 1 ? [token(',', 'punctuation')] : []),
    ]),
    token(`\n${padding}`, 'text'),
    token(close, 'punctuation'),
  ];
};

const primitiveTypes: Partial<Record<string, TokenType>> = {
  number: 'number',
  boolean: 'boolean',
  undefined: 'nullish',
  symbol: 'symbol',
};

// column: caracteres que ya hay antes del valor en la misma línea
const inspect = (
  value: unknown,
  depth = 0,
  seen = new WeakSet<object>(),
  column = 0,
): Token[] => {
  if (value === null) return [token('null', 'nullish')];
  if (typeof value === 'object') return inspectObject(value, depth, seen, column);
  if (typeof value === 'string') return [token(quote(value), 'string')];
  if (typeof value === 'bigint') return [token(`${value}n`, 'number')];
  if (typeof value === 'function') {
    return [token(`[Function ${value.name || 'anónima'}]`, 'function')];
  }

  return [token(String(value), primitiveTypes[typeof value] ?? 'text')];
};

// Igual que console.log: los strings sueltos se muestran sin comillas
const formatValue = (value: unknown, column: number): Token[] =>
  typeof value === 'string' ? [token(value, 'text')] : inspect(value, 0, new WeakSet(), column);

const renderTokens = (tokens: Token[]) =>
  tokens.map(({ text, type }) => {
    const span = document.createElement('span');
    span.className = `token-${type}`;
    span.textContent = text;
    return span;
  });

export const print = (...values: unknown[]): void => {
  console.log(...values);

  const output = document.querySelector('#output');
  if (!output) return;

  const tokens: Token[] = [];

  values.forEach((value, index) => {
    if (index > 0) tokens.push(token(' ', 'text'));
    const column = tokensToText(tokens).split('\n').at(-1)?.length ?? 0;
    tokens.push(...formatValue(value, column));
  });

  const line = document.createElement('pre');
  line.className = 'output-line';
  line.append(...renderTokens(tokens));
  output.append(line);
};
