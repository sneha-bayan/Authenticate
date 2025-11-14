
import './App.css'

function App() {
  const handlesubmit = async(e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const username = formData.get("username");
    const password = formData.get("password");

    console.log("username",username);
    console.log("password",password);
    const response = await fetch("http://localhost:3000/",{

      body: JSON.stringify({username,password}),
      method: "POST",
        headers:{"Content-Type":"application/json",
        
        },
  });
    console.log("Form submitted");
  };

  return (
    <>
      <div className="login">
        <h2 className="l">Login</h2>
        <form action="" method="post" className='login-form' onSubmit={handlesubmit}>
          <div className="u">

            <label htmlFor="username">Username:</label>
            <input className='user' type="text" id="username" name="username" placeholder="Enter username" required />
          </div>
          <div className="p">
            <label htmlFor="password">Password:</label>
            <input type="password" id="password" name="password" placeholder="password" required />
          </div>

          <button className="login-button" type="submit">Sign in</button>
          <div>
            <h3 className='d'>Don't have an account?</h3>
            <h2 className='s'>Sign up</h2>
          </div>
        </form>
      </div>
    </>
  )
}

export default App
