import React, { Component } from "react";

interface FormState {
  name: string;
  email: string;
  age: string;
}

interface State extends FormState {
  error: string;
  submitted: boolean;
}

export default class UserForm extends Component<{}, State> {
  state: State = {
    name: "",
    email: "",
    age: "",
    error: "",
    submitted: false,
  };

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    this.setState({ [name]: value } as Pick<FormState, keyof FormState>);
  };

  handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, age } = this.state;

    if (!email.includes("@"))
      return this.setState({ error: "Email không hợp lệ", submitted: false });
    if (Number(age) < 0)
      return this.setState({ error: "Tuổi không được âm", submitted: false });

    this.setState({ error: "", submitted: true });
  };

  resetForm = () => {
    this.setState({ name: "", email: "", age: "", error: "", submitted: false });
  };

  render() {
    const { name, email, age, error, submitted } = this.state;

    return (
      <div style={{ maxWidth: 400, margin: "20px auto" }}>
        <h2>User Form</h2>
        <form onSubmit={this.handleSubmit}>
          <input
            name="name"
            value={name}
            onChange={this.handleChange}
            placeholder="Tên"
          />
          <input
            name="email"
            value={email}
            onChange={this.handleChange}
            placeholder="Email"
          />
          <input
            name="age"
            type="number"
            value={age}
            onChange={this.handleChange}
            placeholder="Tuổi"
          />
          <div style={{ marginTop: 10 }}>
            <button type="submit">Gửi</button>
            <button
              type="button"
              onClick={this.resetForm}
              style={{ marginLeft: 10 }}
            >
              Xóa tất cả
            </button>
          </div>
        </form>

        {error && <p style={{ color: "red" }}>{error}</p>}

        {submitted && !error && (
          <div style={{ marginTop: 15 }}>
            <p>
              <b>Tên:</b> {name}
            </p>
            <p>
              <b>Email:</b> {email}
            </p>
            <p>
              <b>Tuổi:</b> {age}
            </p>
          </div>
        )}
      </div>
    );
  }
}
