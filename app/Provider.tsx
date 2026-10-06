import React, { ReactNode } from "react";
import {Provider} from 'react-redux'
import { store } from "../redux/store";
import SignOutCleanup from "./components/Auth/SignOutCleanup";

interface ProviderProps {
  children: ReactNode;
}

export function Providers({ children }: ProviderProps) {
  return (
    <Provider store={store}>
      <SignOutCleanup />
      {children}
    </Provider>
  );
}
