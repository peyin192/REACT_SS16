import { Component } from 'react'
interface State {
  isLoggedIn: boolean;
}


export default class Ex02 extends Component <{}, State> {
  state: State = {
    isLoggedIn: false,
  };

  toggleLogin = () => {
    this.setState({ isLoggedIn: !this.state.isLoggedIn });
  };

  render() {
    const { isLoggedIn } = this.state;

    return (
      <div style={{ textAlign: "center", marginTop: 20 }}>
        <h2>{isLoggedIn ? "Xin chào, User!" : "Vui lòng đăng nhập để tiếp tục."}</h2>
        <button onClick={this.toggleLogin}>
          {isLoggedIn ? "Đăng xuất" : "Đăng nhập"}
        </button>
      </div>
    );
  }
}
