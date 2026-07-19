import AppRouter from "./router/AppRouter.jsx";
import { Toaster } from "react-hot-toast";
import Layout from "./components/Layout/Layout";

function App() {
  return (
    <>
      <Layout>
        <AppRouter />
      </Layout>
      <Toaster position="top-right" />
    </>
  );
}

export default App;
