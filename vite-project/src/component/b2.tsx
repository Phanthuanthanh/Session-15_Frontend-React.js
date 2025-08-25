import{ Component } from "react";

interface State {
  color: string;
  submittedColor: string;
}

class ColorForm extends Component<Record<string,never>, State> {
  constructor(props: Record<string,never>) {
    super(props);
    this.state = {
      color: "",
      submittedColor: "",
    };
  }

  handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ color: event.target.value });
  };

  handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    this.setState({ submittedColor: this.state.color });
  };

  render() {
    const { color, submittedColor } = this.state;

    return (
      <div>
        <form onSubmit={this.handleSubmit}>
          <label>
            Nhập màu sắc:
            <input type="text" value={color} onChange={this.handleChange} />
          </label>
          <button type="submit">Submit</button>
        </form>

        {submittedColor && (
          <div> 
            <div style={{ 
                backgroundColor: submittedColor, 
                width: "100px", 
                height: "50px", 
                marginTop: "10px"
                }}></div>
          </div>
        )}
      </div>
    );
  }
}

export default ColorForm;
