import React from 'react'
import ChildComponent from './childComponent.js'

class ExampleComponent extends React.Component{
  // Konstruktor für die Klasse
  constructor(props) {
    // super(props) sorgt dafür, dass die Komponente sich selsbt mit tihs referenziert
    super(props)

    // Der State der Komponente
    this.state = {
      number: "1"
    }

    // Binding einer 'Nicht-React' Methode
    this.update = this.update.bind(this)

  }

  update(number) {
    // Setzt einen neuen State und sorgt so für ein neues Rendern der Komponente
    this.setState({number: number})
  }
  
  
  render() {
    return (
      <div>
        {/* Container für die Anzeige */}
        <h1>{this.state.number}</h1>
        {/* Child Komponente, die die Radio Button enthält */}
        <ChildComponent update={this.update} selectedOption={this.state.number} />
      </div>

    )
  } 
}

export default ExampleComponent
