import { createContext, useState } from "react";
import { loginRequest, registerRequest, getProfile } from "../api/ApiAuth";
import { useQuery, useQueryClient } from "@tanstack/react-query";

export const AuthContext = createContext();

export function AuthProvider({ children }) {



  // const [token, setToken] = useState(null);
  // const [user, setUser] = useState(null);
  // const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   async function restoreSession() {
  //     const savedToken = localStorage.getItem("token");

  //     if (savedToken) {
  //       try {
  //         const profile = await getProfile(savedToken);
  //         setToken(savedToken);
  //         setUser(profile);
  //       } catch (error) { loading errors products is loading the order users constant data and it's not a
  //         console.log(error.message);
  //         localStorage.removeItem("token");
  //       }
  //     }
  //     setLoading(false);
  //   }

  //   restoreSession();
  // }, []);

  const queryClient = useQueryClient();
  const [token, setToken] = useState(() => localStorage.getItem("token"));

  const { data: user, isLoading: loading } = useQuery({
    queryKey: ["profile", token],
    queryFn: () => getProfile(token),
    enabled: !!token,
    retry: false,
  });





  async function login(email, password) {
    const data = await loginRequest(email, password);
    // const profile = await getProfile(data.access_token);
    localStorage.setItem("token", data.access_token);
    setToken(data.access_token); // Yangi token bilan profilni qayta so'rashga majburlaydi
    // setUser(profile);
    queryClient.invalidateQueries({ queryKey: ["profile"] });
  }

  async function register(email, name, role, avatar, password) {
    await registerRequest(email, name, password, role, avatar);
    await login(email, password);
  }

  function logOut() {
    localStorage.removeItem("token");
    setToken(null);
    // setUser(null);
    queryClient.removeQueries({ queryKey: ["profile"] });
  }

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logOut }}>
      {children}
    </AuthContext.Provider>
  );
}