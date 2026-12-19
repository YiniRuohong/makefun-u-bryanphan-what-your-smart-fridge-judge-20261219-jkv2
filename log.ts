const RULE = "-".repeat(34);

export function heading(label: string): string {
  return `${RULE}\n${label}\n${RULE}`;
}

export function field(name: string, value: string | number): string {
  return `${name.padEnd(8)} ${value}`;
}

export function lengthLine(count: number, limit = 199): string {
  return field("length", `${count}/${limit} chars`);
}