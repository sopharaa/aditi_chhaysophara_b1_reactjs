import logo from './logo.svg';
import './App.css';
import Welcome from './Components/Welcome';
import Home from './Components/Home';
import Course from './Components/Props/Course';
import Counter from './Components/State/Counter';
import CounterApp from './Components/State/CounterApp';
import TodoList from './Components/State/TodoList';
function App() {
  return (
    <div className="App">
     {/* <Course />
      <Course /> */}
      {/* <Counter /> */}
      {/* <CounterApp /> */}
      <TodoList/>
    </div>  
  );
}

export default App;
