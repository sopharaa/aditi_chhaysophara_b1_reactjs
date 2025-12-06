import React from 'react'

function Coursecard(props) {
    const { title, year, homeimage } = props.cardobj;
  return (
    <>
        <div className="card col-2" >
            <img src={homeimage} class="card-img-top" alt="React Logo"/>
            <div class="card-body">
                <h5 class="card-title">{title}</h5>
                <p class="card-text">Current Year: {year}</p>
                <a href="#" class="btn btn-primary">Go somewhere</a>
            </div>
        </div>
    </>
  )
}

export default Coursecard
