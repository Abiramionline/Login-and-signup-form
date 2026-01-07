import React, { useState } from 'react';
import './styles.css';

function App() {
  const [isLogin, setIsLogin] = useState(true);

  const toggleForm = () => setIsLogin(!isLogin);

  return (
    <div className="container">
      <h1>{isLogin ? 'Login' : 'Signup'}</h1>
      <form>
        <input type="text" placeholder="Username" />
        {!isLogin && <input type="email" placeholder="Email" />}
        <input type="password" placeholder="Password" />
        <button type="submit">{isLogin ? 'Login' : 'Signup'}</button>
      </form>
      <p>
        {isLogin ? "Don't have an account?" : "Already have an account?"}
        <button onClick={toggleForm} style={{ marginLeft: '10px' }}>
          {isLogin ? 'Signup' : 'Login'}
        </button>
      </p>
    </div>
  );
}

export default App;