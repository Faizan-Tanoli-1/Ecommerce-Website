import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./index.css";
import App from "./App.jsx";
store.subscribe(() => {
  localStorage.setItem("cart", JSON.stringify(store.getState().cart.items));

  localStorage.setItem(
    "wishlist",
    JSON.stringify(store.getState().wishlist.items),
  );
});
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <BrowserRouter>
        <App />
        <ToastContainer position="top-right" autoClose={2000} />
      </BrowserRouter>
    </Provider>
  </StrictMode>,
);
