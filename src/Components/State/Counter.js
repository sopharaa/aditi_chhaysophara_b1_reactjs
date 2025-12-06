import React, { Component } from 'react'

export default class Counter extends Component {
    constructor(){
        super();
        this.state={count:0}
    }
    increment=()=>{
        this.setState({count:this.state.count+1});
    }
    decrement=()=>{
        this.setState({count:this.state.count-1});
    }
  render() {
    return (
      <div>
        <button onClick={this.increment}>Increment</button>
        <button onClick={this.decrement}>Decrement</button> 
        <h2>Count Value: {this.state.count}</h2> 
      </div>
    )
  }
}
