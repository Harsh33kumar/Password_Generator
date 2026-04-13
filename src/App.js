import {useState} from "react";


// function App() {
//   return (
//     <div>
//       <h1 style={
//         {
//           textAlign:'center',
//           color:'BLUE'
//       }
//     }> RESUME</h1>
//     <br/>
// <p>
//   <b>About me</b>
//   <br/>
//   Name : Harsh Kumar,
//   <br/>
//   Course : B.tech CSE,
//   <br/>
//   Roll No. :2131293,
//   <br/>
//   College Name : Lyallpur Khalsa College Technical Campus
//   <br/>
// </p>
// <br/>
// <p>
// <b>Skills</b>
// <br/>
// * HTML
// <br/>
// * CSS
// <br/>
// * JAVASCRIPT
// <br/>
// * BOOTSTRAP 5
// <br/>
// * REACT
// <br/>
// * MYSQL
// <br/>
// * DJANGO (PYTHON)
// <br/>
// </p>
//     </div>
//   );
// }

// export default App;

function Hook(){
  const [counter,setCounter ] = useState(15)
  // let counter = 15;

  const addvalue =()=>{
    // let counter1 = counter+1;
    setCounter(counter+1);
    setCounter(counter+1);
    setCounter(counter+1);
    setCounter(counter+1);

    console.log("clicked",counter);
  }

  return (
    <>
    <p>
      counter : {counter}
    </p>
    <button onClick={addvalue}> CLICK ME!</button>
    </>
  );

}
export default Hook;
