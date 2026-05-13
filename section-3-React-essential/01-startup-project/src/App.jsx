import './App.css'
// importing img

import Header from './components/Header/Header.jsx';
import CoreConcepts from './components/CoreComponents/CoreConcepts.jsx';
import componentsImg from './assets/components.png';
import {CORE_CONCEPTS} from './data.js';
import TabButton from "./components/TabButton.jsx";


function App() {
    let tabContent = 'Please click a button'

    function handleSelect(selectedButton){
        // selectedButton = components, JSX, props, state
        tabContent = selectedButton;
    }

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

          {/*children props*/}
          <section id="examples">
              <h2>Examples</h2>
              <menu>
                  <TabButton onSelect={() => handleSelect('components')} >Components</TabButton>
                  <TabButton onSelect={() => handleSelect('JSX')} >JSX</TabButton>
                  <TabButton onSelect={() => handleSelect('Props')} >Props</TabButton>
                  <TabButton onSelect={() => handleSelect('State')} >State</TabButton>

              </menu>
              {tabContent}
          </section>

      </main>
    </div>
  )
}

export default App
