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
        <div className="flex items-center gap-3">
          <Link
            to={`/editar/${id}`}
            aria-label={`Edit ${title}`}
            className="text-sm font-bold text-primary hover:underline"
          >
            Edit
          </Link>
          <button
            type="button"
            onClick={onDelete}
            aria-label={`Delete ${title}`}
            className="text-sm font-bold text-danger hover:underline"
          >
            Delete
          </button>
        </div>
      )}
    </li>
  );
}

export default ListItem;
