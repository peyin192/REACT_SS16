import React, { Component } from "react";
interface State {}
export default class SubjectList extends Component<{}, State> {
  render() {
    const subjects: string[] = ["Toán", "Văn", "Anh", "Hóa", "Sinh"];

    return (
      <div>
        <h2>Danh sách môn học</h2>
        <ul>
          {subjects.map((subject, index) => (
            <li key={index}>{subject}</li>
          ))}
        </ul>
      </div>
    );
  }
}
