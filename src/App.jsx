import profile from "../src/assets/profile.jpg"
import "./App.css";

function App() {
  return (
    <>
      <div className="profile-container">
        
      
        <h1>Ijaz Ahmed</h1>

     
        <p>
          Hello! I am a beginner web developer learning React. I enjoy building
          websites and improving my skills every day.
        </p>

        {/* Skills */}
        <h2>My Skills</h2>
        <ul className="skills-list">
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>React</li>
        </ul>

        {/* Image */}
        <img
          className="profile-image"
          src={profile}
          alt="Profile"
        />

     
        <footer className="footer">
          <p>© 2026 Ijaz Ahmed | All Rights Reserved</p>
        </footer>

      </div>
    </>
  );
}

export default App;