import React from 'react';
import { Link } from 'react-router-dom';

const navbar = () => {
  return (
    <>
      <ul className='bg-red-100'>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/blog">Blog</Link>
        </li>
        <li>
          <Link to="/contact">contact</Link>
        </li>
        <li>
          <Link to="/join">join</Link>
        </li>
        <li>
          <Link to="/program">program</Link>
        </li>
        <li>
          <Link to="/wildlife">wildlife</Link>
        </li>
      </ul>
    </>
  )
}

export default navbar