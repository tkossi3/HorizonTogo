import { createContext, useContext, useEffect, useRef, useState } from "react";

const Ctx = createContext(null);
export const useStore = () => useContext(Ctx);

// Petit hook : état persisté dans localStorage
function usePersisted(key, initial) {
  const [v, setV] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? initial; } catch { return initial; }
  });
  useEffect(() => localStorage.setItem(key, JSON.stringify(v)), [key, v]);
  return [v, setV];
}

export function StoreProvider({ children }) {
  const [user, setUser] = usePersisted("ht:user", null);
  const [favorites, setFavorites] = usePersisted("ht:fav", []);
  const [reservations, setReservations] = usePersisted("ht:res", []);
  const [toast, setToast] = useState("");
  const toastTimer = useRef(null);

  useEffect(() => () => clearTimeout(toastTimer.current), []);
  const notify = (m) => {
    clearTimeout(toastTimer.current);
    setToast(m);
    toastTimer.current = setTimeout(() => setToast(""), 2600);
  };
  const toggleFavorite = (id) =>
    setFavorites((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));
  const addReservation = (r) => {
    setReservations((l) => [{ ...r, id: Date.now(), status: "Confirmée" }, ...l]);
    notify("Réservation enregistrée !");
  };
  const cancelReservation = (id) => setReservations((l) => l.filter((r) => r.id !== id));
  const logout = () => { setUser(null); notify("À bientôt !"); };

  return (
    <Ctx.Provider value={{ user, setUser, favorites, toggleFavorite, reservations, addReservation, cancelReservation, logout, notify }}>
      {children}
      {toast && <div className="toast" role="status">{toast}</div>}
    </Ctx.Provider>
  );
}
