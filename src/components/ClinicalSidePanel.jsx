export default function ClinicalSidePanel({ patient }) {
  if (!patient) return null;

  return (
    <div>
      <strong>Contact:</strong> {patient.phone || "—"}
    </div>
  );
}
