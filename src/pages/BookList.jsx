import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deletBook, viewBook } from '../features/bookSlice'
import { FaTrash } from 'react-icons/fa'
import { NavLink } from 'react-router-dom'

function BookList() {
  const dispatch = useDispatch()
  
  useEffect(() => {
    dispatch(viewBook())
  }, [dispatch])

  const { bookList } = useSelector(state => state)
  
function Trash(id){
 dispatch(deletBook(id))
}


  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12">
          <h2 className="mb-4">Book Collection</h2>
          <p className="text-muted">Total Books: {bookList?.length || 0}</p>
        </div>
      </div>

      {!bookList || bookList.length === 0 ? (
        <div className="text-center py-5">
          <div className="text-muted">
            <i className="bi bi-book" style={{ fontSize: '3rem' }}></i>
            <h4 className="mt-3">No books found</h4>
            <p>Start by adding some books to your collection.</p>
          </div>
        </div>
      ) : (
        <div className="row">
          {bookList.map((book) => (
            <div key={book.id} className="col-lg-4 col-md-6 mb-4">
              <div className="card h-100 shadow-sm">
                <div className="card-header bg-light">
                  <div className="d-flex justify-content-between align-items-center">
                    <span className={`badge ${book.inStock ? 'bg-success' : 'bg-danger'}`}>
                      {book.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                    <small className="text-muted">#{book.id}</small>
                  </div>
                </div>
                
                <div className="card-body">
                  <h5 className="card-title text-primary">{book.title}</h5>
                  <h6 className="card-subtitle mb-2 text-muted">by {book.author}</h6>
                  
                  <p className="card-text small text-dark mt-3">
                    {book.description || 'No description available.'}
                  </p>
                  
                  <div className="mt-3">
                    <div className="row small text-muted">
                      <div className="col-6">
                        <strong>Genre:</strong>
                        <br />
                        <span className="text-capitalize">{book.genre?.replace('-', ' ') || 'N/A'}</span>
                      </div>
                      <div className="col-6">
                        <strong>Year:</strong>
                        <br />
                        {book.publicationYear || 'N/A'}
                      </div>
                    </div>
                    
                    <div className="row small text-muted mt-2">
                      <div className="col-6">
                        <strong>ISBN:</strong>
                        <br />
                        {book.isbn || 'N/A'}
                      </div>
                      <div className="col-6">
                        <strong>Price:</strong>
                        <br />
                        ${book.price || '0.00'}
                      </div>
                    </div>
                  </div>
                </div>
               <div className=' p-2 btn-group '>
                 <button className='btn  btn-danger' onClick={()=>Trash(book.id)} ><FaTrash/></button>
                 <NavLink className="btn btn-warning" to={`/UpdateBook/${book.id}`} >Update</NavLink>
               </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default BookList