"use client";

type Props = {
  action: () => Promise<void>;
  label: string;
  confirmText: string;
  small?: boolean;
};

export default function DeleteButton({ action, label, confirmText, small }: Props) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm(confirmText)) e.preventDefault();
      }}
    >
      <button type="submit" className={`btn danger${small ? " small" : ""}`}>
        {label}
      </button>
    </form>
  );
}
