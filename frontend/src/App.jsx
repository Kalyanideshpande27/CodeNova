import AppRoutes from "./routes/Approutes";
import { Toaster } from "react-hot-toast";
import Navbar from "./components/Navbar";


function App() {
  <Toaster position="top-right" reverseOrder={false} />
  return (
    <>
      <Navbar />
      <Toaster position="top-right" />
      <AppRoutes />
    </>
  );
}

export default App;