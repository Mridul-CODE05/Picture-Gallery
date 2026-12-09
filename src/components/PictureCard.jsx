function PictureCard({ picture, onEdit, onDelete }) {
  const imageUrl = picture.url || picture.thumbnailUrl

  return (
    <article className="picture-card">
      <img className="picture-image" src={imageUrl} alt={picture.title} loading="lazy" />
      <div className="picture-info">
        <h2>{picture.title}</h2>
        <div className="card-actions">
          <button className="secondary-button" onClick={() => onEdit(picture)}>Edit</button>
          <button className="delete-button" onClick={() => onDelete(picture)}>Delete</button>
        </div>
      </div>
    </article>
  )
}

export default PictureCard
