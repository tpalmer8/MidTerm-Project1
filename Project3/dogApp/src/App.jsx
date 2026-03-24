import dogImg from './assets/goldenDoodle.jpg'
import './App.css'

function App() {

  const openResume = () => {
    window.open('/index.html', '_blank')
  }


  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={dogImg} className="base" width="170" height="179" alt="" />
        </div>
        <div>
          <h1>Best Dog Breed:</h1>
          <p>
            A Goldendoodle is a great dog breed for many reasons. They are super friendly and love to play or cuddle. They are among the smartest dog breeds, so, with patience, they are easy to train. Finally, they are hypoallergenic and do not shed much. If you are looking for a friendly dog that won't leave fur all over the house, this may be the breed for you.
          </p>
        </div>
          <button onClick={openResume}>
            Resume
          </button>
      </section>
    </>
  )
}

export default App



