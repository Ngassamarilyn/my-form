import { useState } from 'react';


function App() {
  const [name,setName]= useState('');
  const [message,setMessage]= useState('');
  const handleClick = () => {
    setMessage('Hello ' + name);
  };
  
  return (
  
        <div className="container">
          <h1 className="title">User Form</h1>
          <input type="text" className="input"
          onChange={(e) =>setName(e.target.value)}
          placeholder="Enter your Name" />
        
          
          <button className="btn" onClick= {handleClick}>
             Click here
          </button>
          <p className="message">{message}</p>
          </div>
      
  );
}

export default App;
