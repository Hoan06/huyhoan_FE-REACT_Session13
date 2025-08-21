import { Component } from "react";

interface State {
  theme: "light" | "dark";
  language: "english" | "vietnamese";
}

export default class ThemeLanguage extends Component<Record<string,never>, State> {
  state: State = {
    theme: "dark",
    language: "vietnamese"
  };

  render() {
    const { theme, language } = this.state;

    const style = {
      backgroundColor: theme === "light" ? "#fff" : "#000",
      color: theme === "light" ? "#000" : "#fff",
      padding: "20px",
      border: theme === "light" ? "1px solid #ccc" : "none",
      borderRadius: "8px"
    };

    const themeText = theme === "light" ? "Sáng" : "Tối";
    const langText = language === "english" ? "English" : "Tiếng Việt";

    return (
      <div>
        <div style={style}>
          <h2>Nền: {themeText}</h2>
          <h3>Ngôn ngữ: {langText}</h3>
        </div>
      </div>
    );
  }
}
