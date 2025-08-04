import React, { Component } from 'react';
import "./todo.css"
class MyComponent extends Component {
  constructor(props) {
    super(props);
    this.state = {
      input: "",
      items: []
    };
  }

  handlechange = (e) => {
    this.setState({ input: e.target.value }, this.print);
  };

  print = () => {
    console.log(`input ${this.state.input}`);
  };

  submission = (e) => {
    e.preventDefault();
    const { input, items } = this.state;
    if (input.trim() !== "") {
      this.setState({
        items: [...items, input],
        input: ""
      });
    }
  };
delete = (index) => {
    console.log(index) ;
    const allitems = this.state.items ;
    allitems.splice(index , 1) ;
    this.setState({items : allitems})
}
  render() {
    const { input, items } = this.state;
    return (
      <div className='todocontainer'>
        <h1>ToDo APP</h1>
        <form className='inputsection' onSubmit={this.submission}>
          <input
            type='text'
            value={input}
            onChange={this.handlechange}
          />
          <button type="submit">Add</button>
        </form>
        <div className='list-area'>
          <ul>
            {items.map((data, index) => ( 
              <li key={index}>{data} <button id='deletebutton' onClick={()=>this.delete(index)}>delete</button></li>
            ))}
          </ul>
        </div>
      </div>
    );
  }
}

export default MyComponent;
