// src/components/Navbar.jsx
import React, { useEffect, useState } from 'react'; 
import { Link, useLocation } from 'react-router-dom';
import auth from '../../firebase';
import { GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { onAuthStateChanged } from "firebase/auth";

function Navbar() {
  const location = useLocation();
  const [isAuth, setAuth] = useState(null);
  const [userData, setUserData] = useState(null);

  const signup = () => {
    const provider = new GoogleAuthProvider();
    signInWithPopup(auth, provider)
      .then((result) => {
        alert("Signed up successfully!");
        setAuth(result.user);
      })
      .catch(err => console.log(err));
  }

  const checkAuth = () => {
    onAuthStateChanged(auth, (user) => {
      setAuth(user);
      setUserData(user);
    });
  }

  useEffect(() => {
    checkAuth();
  }, []);

  function logout() {
    signOut(auth)
      .then(() => {
        alert("User logged out");
        setAuth(null);
        setUserData(null);
      })
      .catch(err => console.log(err));
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container-fluid">
       
        <Link className="navbar-brand fw-bold d-flex align-items-center" to="/">
          <i className="bi bi-book me-2"></i>
          <span>📚 BookStore</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            {/* Navigation Links */}
            <li className="nav-item mx-2">
              <Link 
                className={`nav-link ${location.pathname === '/' ? 'active' : ''}`} 
                to="/"
              >
                <i className="bi bi-list-ul me-1"></i>
                Book List
              </Link>
            </li>

            <li className="nav-item mx-2">
              <Link 
                className={`nav-link ${location.pathname === '/addBook' ? 'active' : ''}`} 
                to="/addBook"
              >
                <i className="bi bi-plus-circle me-1"></i>
                Add Book
              </Link>
            </li>

            {/* Auth Button */}
            <li className="nav-item mx-2">
              {isAuth == null ? (
                <button onClick={signup} className='btn btn-outline-light'>
                  <i className="bi bi-google me-2"></i>
                  Sign In With Google
                </button>
              ) : (
                <button onClick={logout} className='btn btn-outline-light'>
                  <i className="bi bi-box-arrow-right me-2"></i>
                  Logout
                </button>
              )}
            </li>

            {/* User Dropdown - Only show when authenticated */}
            {isAuth && (
              <li className="nav-item dropdown mx-2">
                <a
                  className="nav-link dropdown-toggle d-flex align-items-center"
                  href="#"
                  id="userDropdown"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  {userData?.photoURL ? (
                    <img 
                      src={userData.photoURL} 
                      alt="Profile" 
                      className="rounded-circle me-2"
                      style={{
                        width: '35px',
                        height: '35px',
                        objectFit: 'cover',
                        border: '2px solid white'
                      }}
                    />
                  ) : (
                    <div className="rounded-circle bg-light text-primary d-flex align-items-center justify-content-center me-2"
                      style={{
                        width: '35px',
                        height: '35px',
                        fontSize: '18px',
                        fontWeight: 'bold'
                      }}
                    >
                      {userData?.displayName?.charAt(0) || userData?.email?.charAt(0) || 'U'}
                    </div>
                  )}
                  <span className="d-none d-md-inline">
                    {userData?.displayName?.split(' ')[0] || 'User'}
                  </span>
                </a>

                {/* Enhanced Dropdown Menu */}
                <ul 
                  className="dropdown-menu dropdown-menu-end shadow-lg" 
                  aria-labelledby="userDropdown"
                  style={{
                    minWidth: '250px',
                    border: 'none',
                    borderRadius: '10px',
                    overflow: 'hidden',
                    marginTop: '10px'
                  }}
                >
                  {/* User Info Header */}
                  <li>
                    <div className="dropdown-header bg-primary text-white py-3">
                      <div className="d-flex align-items-center">
                        {userData?.photoURL ? (
                          <img 
                            src={userData.photoURL} 
                            alt="Profile" 
                            className="rounded-circle me-3"
                            style={{
                              width: '50px',
                              height: '50px',
                              objectFit: 'cover',
                              border: '2px solid white'
                            }}
                          />
                        ) : (
                          <div className="rounded-circle bg-white text-primary d-flex align-items-center justify-content-center me-3"
                            style={{
                              width: '50px',
                              height: '50px',
                              fontSize: '22px',
                              fontWeight: 'bold'
                            }}
                          >
                            {userData?.displayName?.charAt(0) || userData?.email?.charAt(0) || 'U'}
                          </div>
                        )}
                        <div>
                          <h6 className="mb-0 text-truncate" style={{ maxWidth: '150px' }}>
                            {userData?.displayName || 'User'}
                          </h6>
                          <small className="text-light opacity-75">
                            {userData?.email}
                          </small>
                        </div>
                      </div>
                    </div>
                  </li>
                  
                  <li><hr className="dropdown-divider my-2" /></li>

                  <li>
                    <Link className="dropdown-item py-2" to="/profile">
                      <i className="bi bi-person me-2"></i>
                      My Profile
                    </Link>
                  </li>
                  
                  <li>
                    <Link className="dropdown-item py-2" to="/settings">
                      <i className="bi bi-gear me-2"></i>
                      Account Settings
                    </Link>
                  </li>
                  
                  <li>
                    <Link className="dropdown-item py-2" to="/my-books">
                      <i className="bi bi-bookmark me-2"></i>
                      My Books
                    </Link>
                  </li>
                  
                  <li><hr className="dropdown-divider my-2" /></li>

                  <li>
                    <div className="px-3 py-2">
                      <small className="text-muted d-block mb-1">Account Stats</small>
                      <div className="d-flex justify-content-between">
                        <span className="badge bg-primary rounded-pill px-3 py-1">
                          <i className="bi bi-star me-1"></i> Pro
                        </span>
                        <span className="text-muted small">
                          Member since {userData?.metadata?.creationTime?.split(' ')[0]}
                        </span>
                      </div>
                    </div>
                  </li>
                  
                  <li><hr className="dropdown-divider my-2" /></li>

                
                  <li>
                    <button 
                      className="dropdown-item py-2 text-danger"
                      onClick={logout}
                    >
                      <i className="bi bi-box-arrow-right me-2"></i>
                      Logout
                    </button>
                  </li>
                </ul>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;