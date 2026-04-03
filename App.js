



// Using reactElement create element
/*const heading = React.createElement("h1" , {
    id:"heading"},
     "Hello world From React!"
    );
const root = ReactDOM.createRoot(document.getElementById("root"));*/




// using reactElement create nested HTML element
/*const parent = React.createElement(
    "div",
    { id: "parent" }
    , React.createElement(
        "div",
        { id: "child" },
    React.createElement("h1", {}, "My Name is Walter Hartwal White")       
    )
);*/ 




// using reactElement how create siblings
const parent = React.createElement(
    "div",
    { id: "parent" }, [
    React.createElement("div", { id: "child1" }, [
        React.createElement("h1", {}, "My Name is Walter Hartwal White"),
        React.createElement("h2", {}, "Let's cook crystel")
        ,]),
    React.createElement(
        "div",
        { id: "child2" }, [
        React.createElement("h1", {}, "My Name is Walter Hartwal White"),
        React.createElement("h2", {}, "Let's cook crystel"),])



]);

console.log(parent);
const root = ReactDOM.createRoot(document.getElementById("root"));


root.render(parent);