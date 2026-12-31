"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  addNote,
  createCustomer,
  deleteCustomer,
  deleteNote,
  updateCustomer,
} from "@/lib/customers";
import { parseCustomerInput, parseNoteInput } from "@/lib/validation";

export type FormState = {
  error?: string;
  values?: Record<string, string>;
};

function formValues(formData: FormData): Record<string, string> {
  const values: Record<string, string> = {};
  for (const [key, value] of formData.entries()) {
    if (typeof value === "string") values[key] = value;
  }
  return values;
}

export async function createCustomerAction(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const values = formValues(formData);
  const parsed = parseCustomerInput(values);
  if (!parsed.ok) return { error: parsed.error, values };

  const id = await createCustomer(parsed.data);
  revalidatePath("/", "layout");
  redirect(`/customers/${id}`);
}

export async function updateCustomerAction(
  id: number,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const values = formValues(formData);
  const parsed = parseCustomerInput(values);
  if (!parsed.ok) return { error: parsed.error, values };

  await updateCustomer(id, parsed.data);
  revalidatePath("/", "layout");
  redirect(`/customers/${id}`);
}

export async function deleteCustomerAction(id: number): Promise<void> {
  await deleteCustomer(id);
  revalidatePath("/", "layout");
  redirect("/customers");
}

export async function addNoteAction(
  customerId: number,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const parsed = parseNoteInput(formValues(formData));
  if (!parsed.ok) return { error: parsed.error };

  await addNote(customerId, parsed.data);
  revalidatePath(`/customers/${customerId}`);
  return {};
}

export async function deleteNoteAction(noteId: number, customerId: number): Promise<void> {
  await deleteNote(noteId);
  revalidatePath(`/customers/${customerId}`);
}
