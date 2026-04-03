/**
 * 
 * <div id="parent"
 *     <div id="child">
 * <h1>I am h1 tag</h1>
 * 
 * </div>
 * </div>
 *   
 * 
 * 
 * 
 * 
 * 
 */

const parent=React.createElement("div",{id:"parent"},[React.createElement("div",{id:"child"},React.createElement("h1",{},"using h1 tag"),React.createElement("h1",{},"using h1 tag"))])
    // const heading=React.createElement("h1",{id:"xyz"},"hello world using react");
    const root=ReactDOM.createRoot(document.getElementById("root"));
    root.render(parent);



