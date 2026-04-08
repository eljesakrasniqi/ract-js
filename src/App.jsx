import react from "react";
import Header from "./components/Header/Header";
import StringProp from "./components/StringProp";
import NumberState from "./components/NumberState";
import StringState from "./components/StringState";
// import BooleanState from "./components/BooleanState";
import InputState from "./components/InputState";
import ArrayState from "./components/ArrayState";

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
    </>
  );
}

export default App;
