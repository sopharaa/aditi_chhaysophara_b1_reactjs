import React from 'react'
import Coursecard from './Coursecard';
function Course() {
    // const title = "React course 2025  ";
    // const year = 2025;
    // const homeimage="https://reactjs.org/logo-og.png";
    const cardobj={
        title:"React course 2025",
        year:2025,
        homeimage:"https://reactjs.org/logo-og.png"
    }
  return (
    <div className='course-container d-flex gap-3 flex-wrap p-4'>
      {/* <Coursecard title={title} year={year} homeimage={homeimage} />
      <Coursecard title={title} year={year} homeimage={homeimage}/> */}
      
      <Coursecard cardobj={cardobj}/>
      
    
    </div>
  )
}

export default Course
