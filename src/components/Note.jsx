export default function Note({ note, setNote }) {
  return (
    <div style={{ marginTop: "10px" }}>
      <p>Catatan:</p>
      <textarea
        placeholder="Contoh: tanpa sambal, kirim jam 10"
        value={note}
        onChange={(e) => setNote(e.target.value)}
        style={{
          width: "100%",
          height: "80px",
          padding: "8px",
        }}
      />
    </div>
  );
}
