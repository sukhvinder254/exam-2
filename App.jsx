import React from 'react';

// 1. Child Component (Isse Parent ke bahar upar define karte hain)
const ChildComponent = ({ name, age, hobby }) => {
  return (
    <div style={{
      marginTop: '20px',
      padding: '15px',
      border: '2px solid #4CAF50',
      borderRadius: '10px',
      backgroundColor: '#e8f5e9'
    }}>
      <h3>Child Component (Display UI)</h3>
      <p><b>Name:</b> {name}</p>
      <p><b>Age:</b> {age}</p>
      <p><b>Hobby:</b> {hobby}</p>
    </div>
  );
};

// 2. Parent Component (Main App)
export default function App() {
  // Variables yahan define kiye hain
  const myName = "Rahul";
  const myAge = 24;
  const myHobby = "Coding";

  return (
    <div style={{ padding: '30px', textAlign: 'center', fontFamily: 'sans-serif' }}>
      <h1>Parent Component</h1>
      <p>Data yahan se Child ko ja raha hai...</p>
      
      {/* Child ko call karna aur props pass karna */}
      <ChildComponent 
        name={myName} 
        age={myAge} 
        hobby={myHobby} 
      />
    </div>
  );
}
