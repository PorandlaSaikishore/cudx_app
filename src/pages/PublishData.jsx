import React from 'react'
import publish from "../image/publishdata.png"
import "../styles/PublishData.css"

const PublishData = () => {
  return (
    <div className="publish-wrapper content-margin">
      <div className="left-section">
        <h1 className="title">
          Provide or Purchase Data on CUDX
        </h1>

        <p className="subtitle">
          List your data on our global B2B platform to reach 120k monthly visitors
        </p>

        <ul className="points">
          <li>✔ List your data easily with no tech effort</li>
          <li>✔ Tap into qualified budgets for data</li>
          <li>✔ Get B2B intent insights on data buyers</li>
        </ul>

        <button className="signup-btn">
          Sign up as a data provider →
        </button>
      </div>

      <div className="right-section">
        <img src={publish} alt="provider demo" className="right-image" width={100} height={100}/>
      </div>
    </div>
  )
}

export default PublishData