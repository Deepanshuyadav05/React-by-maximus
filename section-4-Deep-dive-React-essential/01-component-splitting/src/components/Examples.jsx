import {EXAMPLES} from "../data.js";
import TabButton from "./TabButton.jsx";
import {useState} from "react";

export default function Examples() {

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
        // children props
    <section id="examples">
        <h2>Examples</h2>
        <menu>
            <TabButton isSelected={tabContent === 'components'} onSelect={() => handleSelect('components')} >Components</TabButton>
            <TabButton isSelected={tabContent === 'jsx'} onSelect={() => handleSelect('jsx')} >JSX</TabButton>
            <TabButton isSelected={tabContent === 'props'} onSelect={() => handleSelect('props')} >Props</TabButton>
            <TabButton isSelected={tabContent === 'state'} onSelect={() => handleSelect('state')} >State</TabButton>

        </menu>
        {/*//conditional rendering
        {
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
              }
        //conditional rendering (seprate variable method)*/}
        {selectedTab}

    </section>
    )
}