import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Provider } from "mobx-react";
import { cartStore } from "@/packages/store";
import Navbar from "@/packages/components/Navbar";
import Footer from "@/packages/components/Footer";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <Provider cartStore={cartStore}>
      <div className="min-h-screen h-full grid content-between">
        <Navbar />
        <Component {...pageProps} /> <Footer />
      </div>
    </Provider>
  );
}
