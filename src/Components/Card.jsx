import React from 'react'

const Card = (props) => {
  return (
    <div className="container">
      <div className="top">
        <div className="image">
          <img src={props.img}/>
        </div>
        <button className="save">Save</button>
      </div>

      <div className="center">
        <h2>{props.name} <span id='days'>5days ago</span></h2>
        <h2>Senior UI/UX Designer</h2>

        <div>
          <button className="job">Part Time</button>
          <button className="job">Senior Level</button>
        </div>
      </div>

      <hr />

      <div className="bottom">
        <div>
          <p>$120/hr</p>
          <span>Mumbai, India</span>
        </div>
        <button className="apply">Apply now</button>
      </div>
    </div>
  )
}

export default Card
