import{ Component } from "react";

interface State {
  progress: number;
  submittedProgress: number | null;
}

class ProgressForm extends Component<Record<string,never>, State> {
  constructor(props: Record<string,never>) {
    super(props);
    this.state = {
      progress: 0,
      submittedProgress: null,
    };
  }

  handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ progress: Number(event.target.value) });
  };

  handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    this.setState({ submittedProgress: this.state.progress });
  };

  render() {
    const { progress, submittedProgress } = this.state;

    return (
      <div>
        <form onSubmit={this.handleSubmit}>
          <label>
            Tiến độ: {progress}%
            <input
              type="range"
              min="0"
              max="100"
              value={progress}
              onChange={this.handleChange}
            />
          </label>
          <button type="submit">Submit</button>
        </form>

        {submittedProgress !== null && (
          <div>
            <p>Tiến độ : {submittedProgress}%</p>
          </div>
        )}
      </div>
    );
  }
}

export default ProgressForm;
