import { useState } from 'react'

function isValidImageUrl(value) {
  try {
    const parsedUrl = new URL(value)
    return parsedUrl.protocol === 'http:' || parsedUrl.protocol === 'https:'
  } catch {
    return false
  }
}

function PictureForm({ picture, onSave, onClose }) {
  const [title, setTitle] = useState(picture ? picture.title : '')
  const [url, setUrl] = useState(picture ? (picture.url || picture.thumbnailUrl) : '')
  const [errors, setErrors] = useState({})

  function handleSubmit(event) {
    event.preventDefault()

    const newErrors = {}
    if (!title.trim()) {
      newErrors.title = 'Please enter a picture title.'
    }
    if (!isValidImageUrl(url.trim())) {
      newErrors.url = 'Enter a valid image URL starting with http:// or https://.'
    }

    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) {
      return
    }

    onSave({
      title: title.trim(),
      url: url.trim(),
      thumbnailUrl: url.trim(),
    })
  }

  return (
    <div className="modal-backdrop" onClick={(event) => {
      if (event.target === event.currentTarget) onClose()
    }}>
      <section className="form-dialog" role="dialog" aria-modal="true" aria-labelledby="form-title">
        <div className="dialog-heading">
          <h2 id="form-title">{picture ? 'Edit Picture' : 'Add Picture'}</h2>
          <button className="close-button" type="button" onClick={onClose} aria-label="Close form">×</button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-field">
            <label htmlFor="picture-title">Picture Title</label>
            <input
              id="picture-title"
              name="title"
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              aria-invalid={Boolean(errors.title)}
              aria-describedby={errors.title ? 'title-error' : undefined}
            />
            {errors.title && <p className="field-error" id="title-error">{errors.title}</p>}
          </div>

          <div className="form-field">
            <label htmlFor="picture-url">Picture URL</label>
            <input
              id="picture-url"
              name="url"
              type="url"
              value={url}
              onChange={(event) => setUrl(event.target.value)}
              aria-invalid={Boolean(errors.url)}
              aria-describedby={errors.url ? 'url-error' : undefined}
            />
            {errors.url && <p className="field-error" id="url-error">{errors.url}</p>}
          </div>

          <div className="form-actions">
            <button className="primary-button" type="submit">{picture ? 'Save changes' : 'Add picture'}</button>
            <button className="secondary-button" type="button" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default PictureForm
