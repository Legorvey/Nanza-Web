const marker = /\[(?:TODO|METRIC|PLACEHOLDER)\b[^\]]*\]/gi;

export function publicText(value) {
  return typeof value === 'string' ? value.replace(marker, '').trim() : '';
}

export function hasCaseStudy(project) {
  return ['approach', 'execution'].some((stage) => {
    const blocks = project?.story?.[stage];
    return (
      Array.isArray(blocks) &&
      blocks.some(
        (block) =>
          block?.type === 'text' &&
          [block.body]
            .flat()
            .some(
              (body) =>
                typeof body === 'string' &&
                !/\[(?:TODO|METRIC|PLACEHOLDER)\b/i.test(body) &&
                publicText(body),
            ),
      )
    );
  });
}

export function publicContent(value, key) {
  if (typeof value === 'string') {
    if (key === 'note') return publicText(value);
    return /\[(?:TODO|METRIC|PLACEHOLDER)\b/i.test(value) ? '' : value;
  }
  if (Array.isArray(value)) return value.map((item) => publicContent(item));
  if (value && typeof value === 'object')
    return Object.fromEntries(
      Object.entries(value).map(([name, item]) => [
        name,
        publicContent(item, name),
      ]),
    );
  return value;
}
