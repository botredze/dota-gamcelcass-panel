import ComputerList from "./components/ComputerList/ComputerList";
import "./index.scss";
import logo from "./accets/dota-log.png";
import nitroLogo from "./accets/nitro-logo.png";
import Tarifs from "./components/Tarifs/Tarifs";
import Bonuses from "./components/Bonuses/Bonuses";

function App() {
  return (
    <div className="App">
      <ComputerList />
      <Tarifs />
      <Bonuses />
      <div className="logos">
        <img className="nitroLogo" src={nitroLogo} alt="logo" />

        <img src={logo} alt="logo" />
      </div>
    </div>
  );
}

export default App;
