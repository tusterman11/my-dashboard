function AlbumEraChart({ items }) {
  if (items.length === 0) {
    return <p className="text-muted">No albums to show in the chart.</p>;
  }

  const eras = ['1990s', '2000s', '2010s+'];
  const chartItems = eras
    .map((era) => ({
      id: era,
      title: era,
      count: items.filter((item) => item.era === era).length,
    }))
    .filter((item) => item.count > 0);
  const maxCount = Math.max(...chartItems.map((item) => item.count));

  return (
    <ul className="grid gap-3">
      {chartItems.map((item) => {
        const percent = maxCount > 0 ? (item.count / maxCount) * 100 : 0;

        return (
          <li key={item.id}>
            <div className="flex justify-between gap-2 text-sm">
              <span className="truncate">{item.title}</span>
              <span className="shrink-0 font-bold">
                {item.count} {item.count === 1 ? 'album' : 'albums'}
              </span>
            </div>
            <div
              className="mt-1 h-3 rounded-full bg-background"
              aria-hidden="true"
            >
              <div
                className="h-3 rounded-full bg-primary"
                style={{ width: `${percent}%` }}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default AlbumEraChart;
