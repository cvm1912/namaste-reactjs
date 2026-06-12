
import React from "react";
import ReactDOM from "react-dom/client";

// React Elements
const jsxHeading = (
<h1 className="heading">Hello World</h1>
);


// title component 
const Title =()=>{
    return <h1 className="heading">This is Title</h1>
}
// React Component
const HeadingComponent = () =>(
   <div className="container">
     < Title/>
     <h1 className="heading">This is Heading</h1>
    </div>
);

const footerComponent = () =>{
    ( 
    <div className="container">
         <h1 className="footer">This is footer</h1>
    </div>  
    );
}
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<HeadingComponent/>);
