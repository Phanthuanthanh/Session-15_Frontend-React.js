import{ Component } from "react";

interface State {
  birthDate: string;
  submittedDate: string;
}

class BirthForm extends Component<Record<string,never>, State> {
  constructor(props: Record<string,never>) {
    super(props);
    this.state = {
      birthDate: "",
      submittedDate: "",
    };
  }

  handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ birthDate: event.target.value });
  };

  handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    this.setState({ submittedDate: this.state.birthDate });
  };

  render() {
    const { birthDate, submittedDate } = this.state;

    return (
      <div>
        <form onSubmit={this.handleSubmit}>
          <label>
            Ngày sinh:
            <input type="date" value={birthDate} onChange={this.handleChange} />
          </label>
          <button type="submit">Submit</button>
        </form>

        {submittedDate && (
          <div>
            <p>Ngày sinh: {submittedDate}</p>
          </div>
        )}
      </div>
    );
  }
}

export default BirthForm;
