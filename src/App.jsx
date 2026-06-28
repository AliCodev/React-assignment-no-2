import "./App.scss";
import "../node_modules/bootstrap/dist/js/bootstrap.bundle";
import { ConfigProvider } from "antd";
import Routes from "./pages/Routes";

const theme = {
  token: {
    colorPrimary: "#1d3557",
  },
};

function App() {
  return (
    <ConfigProvider theme={theme}>
      <Routes />
    </ConfigProvider>
  );
}

export default App;
