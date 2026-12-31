import Link from "next/link";
import CustomerForm from "@/components/CustomerForm";
import { createCustomerAction } from "../actions";

export default function NewCustomerPage() {
  return (
    <>
      <div className="page-head">
        <h1>Yeni Müşteri</h1>
        <Link href="/customers">← Müşterilere dön</Link>
      </div>
      <CustomerForm action={createCustomerAction} submitLabel="Müşteriyi Kaydet" />
    </>
  );
}
