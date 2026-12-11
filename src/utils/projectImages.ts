/** Estimate a gallery image's rendered width so srcset selects the smallest sharp variant. */
export function getProjectImageSizes(gridSpan: string): string {
  const tabletColumns = Number(gridSpan.match(/md:col-span-(\d+)/)?.[1] ?? 12);
  const desktopColumns = Number(gridSpan.match(/lg:col-span-(\d+)/)?.[1] ?? tabletColumns);

  return [
    `(min-width: 1280px) calc((min(80rem, 100vw - 6rem) + 1.75rem) * ${desktopColumns} / 12 - 1.75rem)`,
    `(min-width: 1024px) calc((100vw - 6rem + 1.75rem) * ${desktopColumns} / 12 - 1.75rem)`,
    `(min-width: 768px) calc((100vw - 6rem + 1.5rem) * ${tabletColumns} / 12 - 1.5rem)`,
    'calc(100vw - 3rem)',
  ].join(', ');
}
