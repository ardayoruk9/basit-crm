import { describe, expect, it } from "vitest";
import { parseCustomerInput, parseNoteInput } from "./validation";

describe("parseCustomerInput", () => {
  it("geçerli müşteriyi kabul eder ve boşlukları temizler", () => {
    const result = parseCustomerInput({
      name: "  Ayşe Yılmaz ",
      email: "ayse@ornek.com",
      phone: "+90 555 123 45 67",
      company: "Yılmaz Ltd.",
      status: "aktif",
    });
    expect(result).toEqual({
      ok: true,
      data: {
        name: "Ayşe Yılmaz",
        email: "ayse@ornek.com",
        phone: "+90 555 123 45 67",
        company: "Yılmaz Ltd.",
        status: "aktif",
      },
    });
  });

  it("boş alanları null yapar, durum yoksa potansiyel seçer", () => {
    const result = parseCustomerInput({ name: "Ali" });
    expect(result).toEqual({
      ok: true,
      data: { name: "Ali", email: null, phone: null, company: null, status: "potansiyel" },
    });
  });

  it("isim yoksa hata verir", () => {
    expect(parseCustomerInput({ name: "   " })).toEqual({ ok: false, error: "İsim zorunlu." });
  });

  it("hatalı e-postayı reddeder", () => {
    expect(parseCustomerInput({ name: "Ali", email: "ali@" }).ok).toBe(false);
  });

  it("hatalı telefonu reddeder", () => {
    expect(parseCustomerInput({ name: "Ali", phone: "abc" }).ok).toBe(false);
  });

  it("bilinmeyen durumu reddeder", () => {
    expect(parseCustomerInput({ name: "Ali", status: "vip" })).toEqual({
      ok: false,
      error: "Geçersiz durum.",
    });
  });
});

describe("parseNoteInput", () => {
  it("geçerli notu kabul eder", () => {
    expect(parseNoteInput({ content: " Aradım, teklif istedi " })).toEqual({
      ok: true,
      data: "Aradım, teklif istedi",
    });
  });

  it("boş notu reddeder", () => {
    expect(parseNoteInput({ content: "" }).ok).toBe(false);
  });

  it("çok uzun notu reddeder", () => {
    expect(parseNoteInput({ content: "a".repeat(2001) }).ok).toBe(false);
  });
});
