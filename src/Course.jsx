function Course(props) {
  return (
    <div className="course-card">
      <h3>{props.name}</h3>
      <p>Credits: {props.credits}</p>
    </div>
  );
}

export default Course;