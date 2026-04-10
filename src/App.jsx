import react from "react";
import Header from "./components/Header/Header";
import StringProp from "./components/StringProp";
import NumberState from "./components/NumberState";
import StringState from "./components/StringState";
//import BooleanState from "./components/BooleanState";
import InputState from "./components/InputState";
import ArrayState from "./components/ArrayState";
import TitleState from "./components/Homework/TitleState";
import TodoState from "./components/Homework/TodoState";
import RenderList from "./components/List-Array/RenderList";
import ObjectList from "./components/List-Array/ObjectList";

function App() {
  return (
    <>
      <Header />
      <StringProp />
      <NumberState />
      <StringState />
      {/* <BooleanState/> */}
      <InputState />
      <ArrayState />

      <h2>Homework:</h2>
      <TitleState/>
      <h3>Todo list:</h3>
      <TodoState/>

      <hr/>
      <RenderList/>
      <ObjectList/>
    </>
  );
}

export default App;
