import { useState } from 'react'
import teamsData from './CollegeBasketballTeams.json';
import './App.css'

function Welcome() {
  return (
    <div>
      <h1>NCAA Basketball Teams</h1>
      <p>Explore all the colleges and mascots participating in March Madness!</p>
      <p>This website is designed to showcase information about all NCAA basketball colleges in celebration of March Madness. Using a provided JSON file containing team data, the site is built in React and organized into multiple components for structure and reusability</p>
       </div>
  );
}

function Team({ school, mascot, city, state }: { school: string; mascot: string; city: string; state: string }) {
  return (
    <div className="team-card">
      <h2>{school}</h2>
      <h3>Mascot: {mascot}</h3>
      <h3>Location: {city}, {state}</h3>
    </div>
  );
}

function TeamList() {
  return (
    <div>
      {teamsData.teams.map((singleTeam) => (
        <Team 
          key={singleTeam.tid} // Using the Team ID (tid) as a unique key
          school={singleTeam.school} 
          mascot={singleTeam.name} // Map JSON 'name' to component 'mascot'
          city={singleTeam.city} 
          state={singleTeam.state} 
        />
      ))}
    </div>
  );
}

function App() {
  return (
    <>
      <Welcome />
      <TeamList />
    </>
  );
}

export default App;

