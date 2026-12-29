import globe from '../../assets/globe-placeholder.png'
import star from '../../assets/star.svg'
import './Globe.css'

const starPositions = [
  { left: 31.4, top: 34.2 },
  { left: 72.0, top: 34.2 },
  { left: 73.1, top: 25.4 },
  { left: 80.2, top: 27.0 },
]

function Globe({ layout }) {
  return (
    <div className={`globe globe--${layout}`} aria-label="Placeholder globe">
      <img className="globe__image" src={globe} alt="Placeholder globe" />
      {starPositions.map((position) => (
        <img
          className="globe__star"
          key={position.left + position.top}
          src={star}
          alt=""
          aria-hidden="true"
          style={{ left: `${position.left}%`, top: `${position.top}%` }}
        />
      ))}
    </div>
  )
}

export default Globe
