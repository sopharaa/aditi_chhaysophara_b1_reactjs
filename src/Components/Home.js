import React from 'react'

function Home() {
    const title = "React course 2025  ";
    const year = 2025;
    const homeimage="https://reactjs.org/logo-og.png";
  return (
    <div>
      <h2>{title}</h2>
      <p>Current Year: {year}</p>
      <img src={homeimage} alt="React Logo" />
    </div>
  )
}

export default Home
