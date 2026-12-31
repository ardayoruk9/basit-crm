import Link from "next/link";
import { notFound } from "next/navigation";
import CustomerForm from "@/components/CustomerForm";
import { getCustomer } from "@/lib/customers";
import { parseId } from "@/lib/types";
import { updateCustomerAction } from "../../actions";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function EditCustomerPage({ params }: Props) {
  const id = parseId((await params).id);
  if (id === null) notFound();

  const customer = await getCustomer(id);
  if (!customer) notFound();

  return (
    <>
      <div className="page-head">
        <h1>Müşteriyi Düzenle</h1>
        <Link href={`/customers/${id}`}>← Vazgeç</Link>
      </div>
      <CustomerForm
        action={updateCustomerAction.bind(null, id)}
        customer={customer}
        submitLabel="Değişiklikleri Kaydet"
      />
    </>
  );
}
