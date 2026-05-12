import './App.css'
// importing img
import reactImg from './assets/react-core-concepts.png';
import componentsImg from './assets/components.png';
import {CORE_CONCEPTS} from './data.js';

//displaying dynamic content
const reactDescription = ['Crucial', 'Core', 'Fundamental'];

function genRandomIdx(max){
    return Math.floor(Math.random() * max) + 1;
}


function Header(){

    const description = reactDescription[genRandomIdx(2)];

  return (
      <header>
          {/*//using imported img*/}
        <img src={reactImg} alt="Stylized atom" />
        <h1>React Essentials</h1>
        <p>
            {/*dynamic value*/}
            {description} React concepts you will need for almost any app you are
          going to build!
        </p>
      </header>
  )
}

//props
// We can name it anything instead of props
function CoreConcepts({image, title, description}){ //order dosen't matter
    return (
        <>
            <li>
                <img src={image} alt={title}/>
                <h3>{title}</h3>
                <p>{description}</p>
            </li>
        </>
    )
}

function App() {


  return (
    <div>
      <Header/>
      <main>
          <section id="core-concepts">
              <h2>Core concepts</h2>
              <ul>

                  <CoreConcepts
                      title="Components"
                      description="The core UI building block"
                      image={componentsImg} />
                  <CoreConcepts
                      title={CORE_CONCEPTS[1].title}
                      description={CORE_CONCEPTS[1].description}
                      image={CORE_CONCEPTS[1].image}/>
                  {/*If we have to give the same props name inside these core concepts as they are present in the data.js file, then we can simply destructure the incoming object */}
                  <CoreConcepts {...CORE_CONCEPTS[2]} />
                  <CoreConcepts {...CORE_CONCEPTS[3]} />

              </ul>
          </section>
      </main>
    </div>
  )
}

export default App
