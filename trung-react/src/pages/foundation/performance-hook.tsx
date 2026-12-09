/* memo
- Prevent the component re-render unnecessary.
- It takes 2 arguments: one for React Component (required), one for custom compare (option). 
*/

import React from "react"
import Report from "./components/report"

function PerformanceHook() {
  const [count, setCount] = React.useState(1);
  const [user, setUser] = React.useState({
    name: 'tony',
    age: 18
  })

  function updateUser() {
    setUser(prevState => ({
      ...prevState,
      name: 'tony' + Date.now()
    }))
  }

  console.log('PerformanceHook render')
  return (
    <div>
      Count: {count} <br />
      <button className="border cursor-pointer" onClick={() => setCount(prevState => prevState + 1)}>Update Count</button>
      <br />
      <button className="border cursor-pointer" onClick={updateUser}>Update User</button>
      
      <Report 
        user={user}
      />
    </div>

  )
}

export default PerformanceHook