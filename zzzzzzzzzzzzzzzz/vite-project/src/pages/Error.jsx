import React from 'react'
import { useRouteError,useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

function Error() {
    const error = useRouteError();
    const navigate=useNavigate()

    const handleClick=()=>{
      navigate(-1)
    }

    if (error.status === 404) {
        return (
          <section className="error-section">
            <div id="error-text">
              <figure>
                <img
                  src="https://cdn.dribbble.com/users/722246/screenshots/3066818/404-page.gif"
                  alt="404 page"
                />
              </figure>
              <div className="text-center">
                <p className="p-a">
                  • The page you were looking for could not be found
                </p>
                <p className="p-b">... Back to previous page</p>
              </div>
            </div>
           
           {/* <Link to='/'> */}
             <button className='flex mx-auto font-bold border border-black p-4 m-2 rounded-2xl' onClick={handleClick}>Back</button> 
          <button className='border' onClick={()=>navigate('/about')}>Go to Home Page</button>
          </section>
        );
      }
      console.log(error)
      return <h1>404 error page</h1>
}

export default Error