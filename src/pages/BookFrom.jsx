import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch ,useSelector } from 'react-redux';
import { addBook, UpdateBook, viewBook } from '../features/bookSlice';
import { useNavigate, useParams } from 'react-router-dom';

function BookForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();

  const{id}=useParams()
  const dispatch = useDispatch()
  const redirect=useNavigate('/')

  // const onSubmit = (data) => {
  //   // console.log(data);
  //   alert('Book submitted successfully!');
  //   dispatch(addBook(data))
  //   reset();
  // };
 const { bookList } = useSelector(state => state)

  useEffect(()=>{
   dispatch(viewBook())
   const singleBook=bookList.find((book)=>{
    return book.id==id
    
   })
   reset(singleBook)
  },[dispatch,reset])

  function onSubmit(data){
  // {
  //   id==null?
  //       dispatch(addBook(data))
  //       alert("done")
  //  :
  //  dispatch(UpdateBook(data))
  //  reset()



  if(id==null){
     dispatch(addBook(data))
        alert("done")
       

        reset()
  }else{
     dispatch(UpdateBook(data))
      redirect('/')
   reset()
  }
  
  // }
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h3 className="card-title mb-0">
                {id==null?"Add New Book":"Update existing Book"}
              </h3>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit(onSubmit)}>
                <div className="mb-3">
                  <label htmlFor="title" className="form-label">
                    Book Title *
                  </label>
                  <input
                    type="text"
                    className={`form-control ${errors.title ? 'is-invalid' : ''}`}
                    {...register('title', {
                      required: 'Book title is required',
                      minLength: {
                        value: 2,
                        message: 'Title must be at least 2 characters'
                      }
                    })}
                  />
                  {errors.title && (
                    <div className="invalid-feedback">
                      {errors.title.message}
                    </div>
                  )}
                </div>

       
                <div className="mb-3">
                  <label htmlFor="author" className="form-label">
                    Author *
                  </label>
                  <input
                    type="text"
                    className={`form-control ${errors.author ? 'is-invalid' : ''}`}
                    {...register('author', {
                      required: 'Author name is required'
                    })}
                  />
                  {errors.author && (
                    <div className="invalid-feedback">
                      {errors.author.message}
                    </div>
                  )}
                </div>

      
                <div className="mb-3">
                  <label htmlFor="isbn" className="form-label">
                    ISBN
                  </label>
                  <input
                    type="text"
                    className={`form-control ${errors.isbn ? 'is-invalid' : ''}`}
                    {...register('isbn', {
                      pattern: {
                        value: /^(?:\d{10}|\d{13})$/,
                        message: 'ISBN must be 10 or 13 digits'
                      }
                    })}
                  />
                  {errors.isbn && (
                    <div className="invalid-feedback">
                      {errors.isbn.message}
                    </div>
                  )}
                </div>

             
                <div className="mb-3">
                  <label htmlFor="publicationYear" className="form-label">
                    Publication Year
                  </label>
                  <input
                    type="number"
                    className={`form-control ${errors.publicationYear ? 'is-invalid' : ''}`}
                    {...register('publicationYear', {
                      min: {
                        value: 1000,
                        message: 'Please enter a valid year'
                      },
                      max: {
                        value: new Date().getFullYear(),
                        message: 'Year cannot be in the future'
                      }
                    })}
                  />
                  {errors.publicationYear && (
                    <div className="invalid-feedback">
                      {errors.publicationYear.message}
                    </div>
                  )}
                </div>

                <div className="mb-3">
                  <label htmlFor="genre" className="form-label">
                    Genre
                  </label>
                  <select
                    className="form-select"
                    {...register('genre')}
                  >
                    <option value="">Select Genre</option>
                    <option value="fiction">Fiction</option>
                    <option value="non-fiction">Non-Fiction</option>
                    <option value="science-fiction">Science Fiction</option>
                    <option value="fantasy">Fantasy</option>
                    <option value="mystery">Mystery</option>
                    <option value="biography">Biography</option>
                    <option value="history">History</option>
                    <option value="self-help">Self Help</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label htmlFor="description" className="form-label">
                    Description
                  </label>
                  <textarea
                    className="form-control"
                    id="description"
                    rows="3"
                    {...register('description')}
                  ></textarea>
                </div>

                <div className="mb-3">
                  <label htmlFor="price" className="form-label">
                    Price ($)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    className={`form-control ${errors.price ? 'is-invalid' : ''}`}
                    {...register('price', {
                      min: {
                        value: 0,
                        message: 'Price cannot be negative'
                      }
                    })}
                  />
                  {errors.price && (
                    <div className="invalid-feedback">
                      {errors.price.message}
                    </div>
                  )}
                </div>

                <div className="mb-3 form-check">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    {...register('inStock')}
                  />
                  <label className="form-check-label" htmlFor="inStock">
                    Currently in stock
                  </label>
                </div>

                <div className="d-grid gap-2 d-md-flex justify-content-md-end">
                  <button
                    type="button"
                    className="btn btn-secondary me-md-2"
                    onClick={() => reset()}
                  >
                    Reset
                  </button>
                  <button type="submit" className="btn btn-primary">
                {
                id==null?
                  "Add Data":
                  "Updatedata"
                }
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookForm;
