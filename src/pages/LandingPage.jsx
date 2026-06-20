import { useNavigate } from "react-router-dom";
import imagehome from '../assets/imagehome.png';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "28px",
        padding: "40px 20px",
        backgroundColor: "#ffffff",
      }}
    >
      <img
        src={imagehome}
        alt="Trust Game"
        style={{
          width: "100%",
          maxWidth: "500px",
          borderRadius: "16px",
        }}
      />

      <p
        style={{
          fontSize: "1.3rem",
          color: "#444",
          textAlign: "center",
          maxWidth: "520px",
          lineHeight: 1.6,
          margin: 0,
        }}
      >
        Welcome to a trial of the trust game behaviour experiment.
      </p>

      <button
        onClick={() => navigate("/experiment")}
        style={{
          padding: "16px 48px",
          fontSize: "20px",
          cursor: "pointer",
          borderRadius: "8px",
          backgroundColor: "#6699ee",
          color: "white",
          border: "none",
        }}
      >
        Start
      </button>
    </div>
  );
}