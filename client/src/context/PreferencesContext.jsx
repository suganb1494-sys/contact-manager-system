import { createContext, useContext, useEffect, useState } from "react";
const Context = createContext(null);
export function PreferencesProvider({ children }) {
  const [preferences, setPreferences] = useState(() =>
    JSON.parse(
      localStorage.getItem("preferences") ||
        '{"compact":false,"emailNotifications":true,"confirmDelete":true}',
    ),
  );
  useEffect(() => {
    localStorage.setItem("preferences", JSON.stringify(preferences));
  }, [preferences]);
  const update = (values) =>
    setPreferences((current) => ({ ...current, ...values }));
  return (
    <Context.Provider value={{ preferences, update }}>
      {children}
    </Context.Provider>
  );
}
export const usePreferences = () => useContext(Context);
