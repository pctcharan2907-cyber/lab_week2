import Navbar from "./components/layout/Navbar";
import UserList from "./components/user/UserList";
import "./styles/global.css";

const App = () => {
  return (
    <>
      <Navbar />
      <UserList />
    </>
  );
};

export default App;