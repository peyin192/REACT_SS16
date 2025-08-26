import React, { Component } from "react";

type Props = {};
type State = {
  isDarkMode: boolean;
};

export default class ThemeSwitcher extends Component<Props, State> {
  state: State = {
    isDarkMode: false,
  };

  toggleTheme = () => {
    this.setState({ isDarkMode: !this.state.isDarkMode });
  };

  render() {
    const { isDarkMode } = this.state;
    const themeStyle = {
      backgroundColor: isDarkMode ? "#222" : "#fff",
      color: isDarkMode ? "#fff" : "#000",
      height: "100vh",
      display: "flex",
      flexDirection: "column" as const,
      justifyContent: "center",
      alignItems: "center",
      transition: "all 0.3s ease",
    };

    return (
      <div style={themeStyle}>
        <h2>{isDarkMode ? "🌙 Chế độ Tối đang bật" : "☀️ Chế độ Sáng đang bật"}</h2>
        <button onClick={this.toggleTheme}>Chuyển theme</button>
      </div>
    );
  }
}
