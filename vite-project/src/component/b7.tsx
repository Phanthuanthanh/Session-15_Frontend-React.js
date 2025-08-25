import{ Component } from "react";

interface ClockState {
  time: string;
}

class Clock extends Component<Record<string,never>, ClockState> {
  private timerId: number | undefined;

  constructor(props: Record<string,never>) {
    super(props);
    this.state = {
      time: new Date().toLocaleTimeString(),
    };
  }

  componentDidMount() {
    this.timerId = window.setInterval(() => {
      this.setState({ time: new Date().toLocaleTimeString() });
    }, 1000);
  }

  componentWillUnmount() {
    if (this.timerId !== undefined) {
      clearInterval(this.timerId);
    }
  }

  render() {
    return (
      <div>
        <div><h2>Thời gian hiện tại: {this.state.time}</h2></div>
      </div>
    );
  }
}

export default Clock;
