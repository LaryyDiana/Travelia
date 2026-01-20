import { useState } from "react";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    // Validare simplă
    if (!email || !password) {
      alert("Te rog completează email-ul și parola!");
      return;
    }

    try {
      const res = await fetch(
        "http://localhost/Travelia/databaseT/register.php",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        },
      );

      const data = await res.json();

      if (data.success) {
        alert("Cont creat! Te poți loga.");
        // Optional: redirect la login
        // window.location.href = "/login";
      } else {
        alert(data.error || "Eroare la creare cont");
      }
    } catch (err) {
      console.error("Eroare la register:", err);
      alert("Eroare la server. Verifică XAMPP și URL-ul backend-ului.");
    }
  };

  return (
    <div className="register container mt-5" style={{ maxWidth: "400px" }}>
      <h2 className="mb-4 text-center">Sign Up</h2>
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
      <button onClick={handleRegister} className="btn btn-success w-100">
        Register
      </button>
    </div>
  );
}

export default Register;
