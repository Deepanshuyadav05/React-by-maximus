import './App.css'
// importing img

import Header from './components/Header/Header.jsx';
import CoreConcepts from './components/CoreComponents/CoreConcepts.jsx';
import componentsImg from './assets/components.png';
import {CORE_CONCEPTS, EXAMPLES} from './data.js';
import TabButton from "./components/TabButton.jsx";
import {useState} from "react";

function App() {
    const [tabContent, setTabContent] = useState()

    function handleSelect(selectedButton){
        // selectedButton = components, JSX, props, state
        setTabContent(selectedButton);
        //Here it will not print the updated value of the tab content as the don't immediately update the value. It schedules a re-render and after the re-render there is an update in the value
        console.log(tabContent);
    }

    let selectedTab = <p>please select a topic!!</p>
    if(tabContent){
        selectedTab = <div id="tab-content">
            <h3>{EXAMPLES[tabContent].title}</h3>
            <p>{EXAMPLES[tabContent].description}</p>
            <pre>
               <code>
                {EXAMPLES[tabContent].code}
               </code>
            </pre>
        </div>
    }

  return (
    <div>
      <Header/>
      <main>
          <section id="core-concepts">
              <h2>Core concepts</h2>
              <ul>

                  {/*<CoreConcepts
                      title="Components"
                      description="The core UI building block"
                      image={componentsImg} />
                  <CoreConcepts
                      title={CORE_CONCEPTS[1].title}
                      description={CORE_CONCEPTS[1].description}
                      image={CORE_CONCEPTS[1].image}/>
                  If we have to give the same props name inside these core concepts as they are present in the data.js file, then we can simply destructure the incoming object
                  <CoreConcepts {...CORE_CONCEPTS[2]} />
                  <CoreConcepts {...CORE_CONCEPTS[3]} />*/}

                  {/*listing data dynamically*/}
                  {CORE_CONCEPTS.map((conceptItem) => {
                      return <CoreConcepts key={conceptItem.title} {...conceptItem} />
                      }
                  )}

              </ul>
          </section>

          {/*children props*/}
          <section id="examples">
              <h2>Examples</h2>
              <menu>
                  <TabButton isSelected={tabContent === 'components'} onSelect={() => handleSelect('components')} >Components</TabButton>
                  <TabButton isSelected={tabContent === 'jsx'} onSelect={() => handleSelect('jsx')} >JSX</TabButton>
                  <TabButton isSelected={tabContent === 'props'} onSelect={() => handleSelect('props')} >Props</TabButton>
                  <TabButton isSelected={tabContent === 'state'} onSelect={() => handleSelect('state')} >State</TabButton>

              </menu>
              {/*//conditional rendering*/}
              {/*{
                  tabContent ?
                  <div id="tab-content">
                      <h3>{EXAMPLES[tabContent].title}</h3>
                      <p>{EXAMPLES[tabContent].description}</p>
                      <pre>
                         <code>
                          {EXAMPLES[tabContent].code}
                         </code>
                      </pre>
                  </div>
                      :
                  <p>Please select a topic!!</p>
              }*/}
              {/*//conditional rendering (seprate variable method)*/}
              {selectedTab}

          </section>

      </main>
    </div>
  )
}

export default App
