import Person from "./Person.jsx";
import About from "./About.jsx";
import Course from "./Course.jsx";
import Footer from "./Footer.jsx";
import "./App.css";

function App() {
  return (
    <div className="container">

      <Person />
      <About />

      <div className="courses-section">
        <h2>My Courses</h2>

        <Course name="swer 313" credits={3} />
        <Course name="swer 366" credits={3} />
        <Course name="SWER 415" credits={3} />
        <Course name="SWER 451" credits={3} />

      </div>

      <Footer />

    </div>
  );
}

export default App;