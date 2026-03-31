const element1 = React.createElement("h1",{id:"first",className:"react",style:{color:"white",backgroundColor:"red"}},"Hello React Learner ");
const element2 = React.createElement("h1",{id:"second",className:"react",style:{color:"white",backgroundColor:"green"}},"How is your React Journey ");
const div1=React.createElement("div",{},[element1,element2])
// ReactDOM.render(element,document.getElementById('root'));
// this is how you can add more than one element through React Render,as when you render things there in the div is replaced by the latest rendering
const Reactroot = ReactDOM.createRoot(document.getElementById('root'));
Reactroot.render(div1);