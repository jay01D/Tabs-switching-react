import Tabs from "./components/Tabs";
import "./App.css";
import { useState } from "react";

const App = () => {
  const [data, setData] = useState({
    name: "jay",
    age: 24,
    email: "jay@example.com",
    interests: ["coding", "gym", "music"],
    theme: "dark",
  });

  return (
    <div>
      <Tabs data={data} setData={setData} />
    </div>
  );
};

export default App;
