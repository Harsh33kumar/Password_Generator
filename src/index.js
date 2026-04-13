import React from 'react';
import ReactDOM from 'react-dom/client';
// import Hook from'./App';
import './learn1';
import "./index.css"
// import App from './App';




// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//     <Hook />
// );

class Car extends React.Component{
    constructor(props){
        super(props)
        this.state ={
            brand:"bmw",
            color:"black",
            model :"2022",
            year :"2025"
        };
        console.log("im in the class")
    }
};
ReactDOM.createRoot(document.getElementById("root")).render(
    <Car />
    
        // <div>
        //     <h3>
        //         car brand :{this.state.brand}
        //     </h3>
        // </div>
    
);