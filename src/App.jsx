import react from "react";
import Header from "./components/Header/Header";
import StringProp from "./components/StringProp"

function App() {
  const firstName = "Eljesa";
  const lastName = "Krasniqi"
  return (
    <>
        <Header />
        <StringProp firstName={firstName} lastName={lastName}/>
      </>
  );
}

export default App;
