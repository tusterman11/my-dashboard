import { Link } from 'react-router-dom';

function ListItem({ id, title, year, genre, onDelete }) {
  return (
    <li
      className="flex flex-wrap items-center justify-between gap-2
        border-b border-border py-3"
    >
      <div>
        <p className="font-bold">{title}</p>
        <p className="text-sm text-primary">{genre}</p>
        <p className="text-sm text-muted">{year}</p>
      </div>
      {onDelete && (
        <div className="flex items-center gap-1">
          <Link
            to={`/editar/${id}`}
            aria-label={`Edit ${title}`}
            className="inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-bold text-primary hover:underline"
          >
            Edit
          </Link>
          <button
            type="button"
            onClick={onDelete}
            aria-label={`Delete ${title}`}
            className="inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-bold text-danger hover:underline"
          >
            Delete
          </button>
        </div>
      )}
    </li>
  );
}

export default ListItem;
