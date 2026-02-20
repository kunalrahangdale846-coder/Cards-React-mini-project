import React from 'react'

const Card = (props) => {
  return (
    <div className="container">
      <div className="top">
        <div className="image">
          <img src={props.Array.companyLogo}/>
        </div>
        <button className="save">Save</button>
      </div>

      <div className="center">
        <h2>{props.Array.companyName} <span id='days'>{props.Array.posted}</span></h2>
        <h2>Senior UI/UX Designer</h2>

        <div>
          <button className="job">{props.Array.type}</button>
          <button className="job">{props.Array.level}</button>
        </div>
      </div>

      <hr />

      <div className="bottom">
        <div>
          <p>{props.Array.stipend}</p>
          <span>{props.Array.location}</span>
        </div>
        <button className="apply">Apply now</button>
      </div>
    </div>
  )
}

export default Card
