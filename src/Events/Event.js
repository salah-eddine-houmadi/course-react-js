/*export default function Event() {
  const handleClick = () => {
    alert("Boomm !!!");
  };

  return (
    <div>
      <button onClick={handleClick}>Click</button>
    </div>
  );
}*/

import { Component } from "react";

export default class Event extends Component {
    handleClick = () => { 
        console.log(this) 
        alert('boooooom !!!') 

    };
    render() {
        return <div>
            <button onClick={this.handleClick}>Click</button>
        </div>
    }

}
