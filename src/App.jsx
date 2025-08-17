import Count from "./components/count/countNum";
import Todo from "./components/to-do/todo";
import TableData from './components/tableData/tableData'
import APIcall from "./components/api/APIcall";


function App() {
  return (
    <>
    <Count/>
    <hr />
    <Todo/>
    <hr />
    <TableData/>
    <hr />
    <APIcall/>
    
    </>
  );
}

export default App;
