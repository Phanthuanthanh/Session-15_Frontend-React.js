import{ Component } from "react";

interface CounterState {
  count: number;
}

class Counter extends Component<Record<string,never>, CounterState> {
  private timerId: number | undefined;

  constructor(props: Record<string,never>) {
    super(props);
    this.state = { count: 0 };
  }

  componentDidMount() {
    this.timerId = window.setInterval(() => {
      this.setState(prevState => ({
        count: prevState.count === 10 ? 0 : prevState.count + 1
      }));
    }, 1000);
  }

  componentWillUnmount() {
    if (this.timerId !== undefined) {
      clearInterval(this.timerId);
    }
  }

  render() {
    return <div>Counter: {this.state.count}</div>;
  }
}

export default Counter;
