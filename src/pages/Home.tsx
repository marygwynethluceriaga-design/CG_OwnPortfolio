import { Link } from "react-router-dom";

function Home() {
  return (
    <main>
      <p>Hello, I am</p>
      <h1>Mary Gwyneth Luceriaga</h1>
      <h2>BSIT Student</h2>

      <p>
           I am a 3rd year Information Technology student from Cebu Technological
           University - Danao Campus. I enjoy learning web development and building
           simple, functional projects.
      </p>

      <Link to="/projects"> View my Recent Projects </Link>
    </main>
  );
}

export default Home;