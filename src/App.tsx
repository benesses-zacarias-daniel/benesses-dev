import "./App.css";
import "../src/style/global.css";
import ContainerDiv from "./components/common/containerDiv/ContainerDiv";
import UserLayout from "./pages/userLayout/UserLayout";
import AdminLayout from "./pages/adminLayout/AdminLayout";

const App = () => {

  return (
    <ContainerDiv id={"containerApp"} className={"containerApp"} onClick={() => { }}>
      <UserLayout />
      <AdminLayout />
    </ContainerDiv>
  )
}

export default App
