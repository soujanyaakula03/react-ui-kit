import { ReactNode } from "react";

type FormFieldProps = {
  label: string;
  error?: string;
  children: ReactNode;
};

export function FormField({ label, error, children }: FormFieldProps) {
  return (
    <label style={{ display: "grid", gap: 6, marginBottom: 16 }}>
      <span style={{ fontWeight: 600 }}>{label}</span>
      {children}
      {error ? <span style={{ color: "#c1121f", fontSize: 12 }}>{error}</span> : null}
    </label>
  );
}
