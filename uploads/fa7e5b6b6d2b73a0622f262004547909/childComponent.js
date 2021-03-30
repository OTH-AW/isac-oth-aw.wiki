import React from 'react'

class ChildComponent extends React.Component{
  constructor(props) {
    // super(props) sorgt dafür, dass die Komponente sich selsbt mit tihs referenziert
    super(props)

    // Binding einer 'Nicht-React' Methode
    this.handleChange = this.handleChange.bind(this)
  }

  handleChange(e) {
      // Ruft die Über die props vom Parent mitgegebene Methode auf
      this.props.update(e.target.value)
  }
  
  render() {
    return (
      <div>
        <form>
            <label>
                <input  
                    type="radio" 
                    value="1" 
                    // Gibt true oder false zurück, was das Aussehen des Radiobutton festlegt
                    checked={this.props.selectedOption === '1'}
                    onChange={this.handleChange} 
                />
                Option 1
            </label>
            <label>
                <input  
                    type="radio" 
                    value="2" 
                    // Gibt true oder false zurück, was das Aussehen des Radiobutton festlegt
                    checked={this.props.selectedOption === '2'}
                    onChange={this.handleChange}
                />
                Option 2
            </label>
            <label>
                <input  
                    type="radio" 
                    value="3" 
                    // Gibt true oder false zurück, was das Aussehen des Radiobutton festlegt
                    checked={this.props.selectedOption === '3'}
                    onChange={this.handleChange}
                />
                Option 3
            </label>
        </form>
      </div>

    )
    } 
}

export default ChildComponent
