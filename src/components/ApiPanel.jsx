import { useEffect, useState } from 'react';
import Panel from './Panel.jsx';

const API_URL = import.meta.env.VITE_API_URL;

function ApiPanel() {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadItems() {
      try {
        if (!API_URL) {
          throw new Error('VITE_API_URL is not configured');
        }

        const response = await fetch(API_URL, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`The API responded with status ${response.status}`);
        }

        const data = await response.json();
        setItems(data.results.slice(0, 5));
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(`Could not load albums (${err.message}).`);
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    }

    loadItems();

    return () => controller.abort();
  }, []);

  return (
    <Panel
      id="api"
      title="Opeth albums on Apple Music"
      className="md:col-span-2 xl:col-start-2"
    >
      {isLoading && (
        <p role="status" className="text-muted">
          Loading albums...
        </p>
      )}
      {error && (
        <p role="alert" className="text-danger">
          {error}
        </p>
      )}
      {!isLoading && !error && items.length === 0 && (
        <p className="text-muted">No albums found.</p>
      )}
      {items.length > 0 && (
        <ul className="grid gap-3">
          {items.map((item) => (
            <li key={item.collectionId} className="flex items-center gap-3">
              <img
                src={item.artworkUrl100}
                alt=""
                width="100"
                height="100"
                className="size-[100px] rounded-md object-cover"
              />
              <div>
                <a
                  href={item.collectionViewUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-bold hover:text-primary hover:underline"
                >
                  {item.collectionName}
                </a>
                <p className="text-sm text-muted">
                  {item.primaryGenreName} · {item.releaseDate.slice(0, 4)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
      <p className="mt-4 text-xs text-muted">Data: iTunes Search API</p>
    </Panel>
  );
}

export default ApiPanel;
