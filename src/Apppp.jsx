import './Apppp.css';
import Button from './Button';
import Greeting from './Greeting';
import pic from '@/assets/images/person-island.jpg';
import flower from '/flower.jpg';

// In this file

// Component 2 - Parent
function Apppp() {
  const firstName = 'Donata';
  const age = 20;
  // const now = new Date();
  // const year = now.getFullYear();
  // const isLoggedIn = false;

  return (
    <div>
      <Greeting name={firstName} age={age} />
      <Greeting name="Evangel" age={age} />
      <Greeting name="Ridwan" age={age} />

      <h2>This is my small Application</h2>
      <Button name={firstName} age={age} />

      <img src={pic} alt="" width="600" />
      <img src={flower} alt="" width="600" />
    </div>
  );
}

export default Apppp;

// function noName(params) {
//   console.log(params);  // john
// }

// noName('John');

//  <h2 id="" className="heading">
//         Hello {firstName}
//       </h2>
//       <p>This {year} is a new year</p>
//       <p>2 + 2 = {2 + 2}</p>

//       <p>
//         Status: {/* Ternary Operator */}
//         {isLoggedIn ? 'Welcome, you are already logged in' : 'Please, log in'}
//       </p>

//       <Button />
