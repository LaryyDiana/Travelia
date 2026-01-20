import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({ setIsLogged }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Te rog completează email-ul și parola!");
      return;
    }

    try {
      const res = await fetch("http://localhost/Travelia/databaseT/login.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      console.log("Răspuns backend:", data);

      if (data.success) {
        localStorage.setItem("logged", "true");
        localStorage.setItem("userEmail", email);

        setIsLogged(true); // ✅ aici trebuie să fie funcție validă
        navigate("/"); // Redirect către Index
      } else {
        alert(data.error || "Email sau parola greșite");
      }
    } catch (err) {
      console.error("Eroare la login:", err);
      alert(
        "Eroare la conectarea cu serverul. Verifică dacă XAMPP e pornit și URL-ul este corect.",
      );
    }
  };

  return (
    <div className="login container mt-5" style={{ maxWidth: "400px" }}>
      <h2 className="mb-4 text-center text-white">Login</h2>
      <input
        type="email"
        placeholder="Email"
        className="form-control mb-3"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        className="form-control mb-3"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleLogin} className="btn btn-primary w-100">
        Login
      </button>
    </div>
  );
}

export default Login;
