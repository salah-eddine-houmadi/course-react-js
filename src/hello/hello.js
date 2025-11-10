/*export default function Hello({ lastName }) {
    const age  = 17
    return <h1>Hello {lastName} {age >= 18 ? 'Adult' : 'Minor'}</h1>
    

  
}*/

 import {Component} from "react";

  export default class hello extends Component{
     age  = 17

    render(){
        //console.log(this)
        //return <h1>hello {this.props.lastName} </h1>
        return <h1>Hello {this.props.lastName} {this.age >= 18 ? 'Adult' : 'Minor'}</h1>
    }

  }
