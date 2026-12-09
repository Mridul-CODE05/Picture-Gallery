import PictureCard from './PictureCard.jsx'

function PictureList({ pictures, onEdit, onDelete }) {
  if (pictures.length === 0) {
    return (
      <section className="empty-state">
        <h2>Your gallery is empty</h2>
        <p>Add a picture to get started.</p>
      </section>
    )
  }

  return (
    <section className="picture-grid" aria-label="Pictures">
      {pictures.map((picture) => (
        <PictureCard
          key={picture.id}
          picture={picture}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </section>
  )
}

export default PictureList
