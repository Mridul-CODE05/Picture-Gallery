import { useEffect, useState } from 'react'
import PictureForm from './components/PictureForm.jsx'
import PictureList from './components/PictureList.jsx'

const API_URL = 'https://jsonplaceholder.typicode.com/photos'
const STORAGE_KEY = 'picture-gallery'

function App() {
  const [pictures, setPictures] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [galleryLoaded, setGalleryLoaded] = useState(false)
  const [loadError, setLoadError] = useState('')
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingPicture, setEditingPicture] = useState(null)
  const [saveError, setSaveError] = useState('')
  const [reloadNumber, setReloadNumber] = useState(0)

  useEffect(() => {
    async function loadPictures() {
      setIsLoading(true)
      setLoadError('')

      try {
        const savedPictures = localStorage.getItem(STORAGE_KEY)

        if (savedPictures !== null) {
          const parsedPictures = JSON.parse(savedPictures)
          if (!Array.isArray(parsedPictures)) {
            throw new Error('Saved gallery data is not a list.')
          }

          setPictures(parsedPictures)
          setGalleryLoaded(true)
          setIsLoading(false)
          return
        }

        const response = await fetch(API_URL)
        if (!response.ok) {
          throw new Error('The picture service could not be reached.')
        }

        const data = await response.json()
        setPictures(data.slice(0, 20))
        setGalleryLoaded(true)
      } catch (error) {
        setLoadError(error.message || 'Pictures could not be loaded.')
      } finally {
        setIsLoading(false)
      }
    }

    loadPictures()
  }, [reloadNumber])

  useEffect(() => {
    if (galleryLoaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(pictures))
        setSaveError('')
      } catch {
        setSaveError('The gallery changed, but this browser could not save it.')
      }
    }
  }, [pictures, galleryLoaded])

  function openAddForm() {
    setEditingPicture(null)
    setIsFormOpen(true)
  }

  function openEditForm(picture) {
    setEditingPicture(picture)
    setIsFormOpen(true)
  }

  function closeForm() {
    setIsFormOpen(false)
    setEditingPicture(null)
  }

  function savePicture(pictureDetails) {
    if (editingPicture) {
      setPictures((currentPictures) => currentPictures.map((picture) => (
        picture.id === editingPicture.id
          ? { ...picture, ...pictureDetails }
          : picture
      )))
    } else {
      const newPicture = {
        ...pictureDetails,
        id: Date.now(),
        albumId: 1,
      }
      setPictures((currentPictures) => [newPicture, ...currentPictures])
    }

    closeForm()
  }

  function deletePicture(picture) {
    const shouldDelete = window.confirm(`Delete "${picture.title}"?`)
    if (!shouldDelete) {
      return
    }

    setPictures((currentPictures) => (
      currentPictures.filter((item) => item.id !== picture.id)
    ))
  }

  function retryLoading() {
    setReloadNumber((currentNumber) => currentNumber + 1)
  }

  return (
    <main className="page">
      <header className="page-header">
        <div>
          <h1>Picture Gallery</h1>
        </div>
        <button className="primary-button" onClick={openAddForm} disabled={!galleryLoaded}>
          Add Picture
        </button>
      </header>

      {saveError && <p className="status-box error-box" role="alert">{saveError}</p>}

      {isLoading && <p className="status-box" role="status">Loading pictures…</p>}

      {!isLoading && loadError && (
        <div className="status-box error-box" role="alert">
          <p>{loadError}</p>
          <button className="secondary-button" onClick={retryLoading}>Try again</button>
        </div>
      )}

      {!isLoading && galleryLoaded && (
        <PictureList
          pictures={pictures}
          onEdit={openEditForm}
          onDelete={deletePicture}
        />
      )}

      {isFormOpen && (
        <PictureForm
          key={editingPicture ? editingPicture.id : 'new-picture'}
          picture={editingPicture}
          onSave={savePicture}
          onClose={closeForm}
        />
      )}
    </main>
  )
}

export default App
