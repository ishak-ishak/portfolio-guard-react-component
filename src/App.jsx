import FaceSeekWidget from "./FaceSeekWidget.jsx";

const REF = import.meta.env.VITE_FACESEEK_REF || "YOURCODE";

export default function App() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem", font: "16px/1.6 system-ui" }}>
      <h1>Keep your portfolio yours</h1>
      <p>Fake agencies reuse models' pictures. Check where yours are being used.</p>
      <FaceSeekWidget kind="face" refCode={REF} />
      <p><small>Keep your contracts and releases handy.</small></p>
    </main>
  );
}
