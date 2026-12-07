import { useNavigate, useParams } from 'react-router-dom';
import AlbumForm from '../components/AlbumForm.jsx';
import Menu from '../components/Menu.jsx';
import Panel from '../components/Panel.jsx';
import { useOpeth } from '../context/OpethContext';
import NotFoundPage from './NotFoundPage.jsx';

function EditAlbum() {
  const { id } = useParams();
  const { opeth, updateOpeth } = useOpeth();
  const navigate = useNavigate();

  const album = opeth.find((item) => item.id === id);

  if (!album) {
    return <NotFoundPage />;
  }

  function handleSave(values) {
    updateOpeth(album.id, values);
    navigate('/lista');
  }

  return (
    <>
      <Menu />
      <Panel
        id="edit-album"
        title="Edit Album"
        className="md:col-span-2 xl:row-span-3"
      >
        <AlbumForm
          key={album.id}
          initialValues={album}
          submitLabel="Save changes"
          onSave={handleSave}
        />
      </Panel>
    </>
  );
}

export default EditAlbum;
