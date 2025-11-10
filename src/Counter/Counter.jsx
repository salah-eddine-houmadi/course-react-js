import { useState } from "react";

/*export default class Counter extends Component {
  state = {
    counter: 0,
  };

  componentDidMount() {
    this.interval = setInterval(() => {
      this.setState((prevState) => ({
        counter: prevState.counter + 1,
      }));
    }, 1000);

    this.setState({ counter: 2 });
  }

  render() {
    return <h1>Counter: {this.state.counter}</h1>;
  }
}*/

export default function Counter() {
  const [count, setCount] = useState(5);

  return (
    <div>
      <button onClick={() => setCount((prevCount) => prevCount + 1)}>
        Click to increment !!
      </button>
      <button onClick={() => setCount(0)}>Reset</button>

      <span>Il y a {count} secondes</span>
    </div>
  );
}
