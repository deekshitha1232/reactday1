import React from "react";
import ProfileCard from "./Components/Profilecard";
import profilePic from "./assets/download.jpeg"; 

function App() {
  return (
    <div className="app">
      <h2>Profile Card React Task</h2>
      <p>concepts include: props ,state ,conditional rendering,toggle,basics of react</p>

      
      <ProfileCard
        name="Jhon"
        pho_No = "9090909090"
        country="India"
        bio="React Developer with 2 years of experience. 
Done FarmToHome web application using React. 
Skilled in building responsive UIs, state management, and API integration. 
Passionate about writing clean, reusable code and creating user-friendly web apps."

        image={profilePic}
      />
    </div>
  );
}

export default App;

