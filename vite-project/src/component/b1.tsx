import{ Component } from "react";

interface State {
  email: string;
}

class EmailForm extends Component<Record<string,never>, State> {
  constructor(props: Record<string,never>) {
    super(props);
    this.state = {
      email: "",
    };
  }

  handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ email: event.target.value });
  };

  handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log(this.state);  
  };

  render() {
    return (
      <form onSubmit={this.handleSubmit}>
        <input
          type="email"
          placeholder="Nhập email"
          value={this.state.email}
          onChange={this.handleChange}
          required
        />
        <button type="submit">Submit</button>
      </form>
    );
  }
}

export default EmailForm;
