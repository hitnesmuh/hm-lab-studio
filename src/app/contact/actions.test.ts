import { beforeEach, describe, expect, it, vi } from "vitest";

let ip = "1.1.1.1";
vi.mock("next/headers", () => ({
  headers: async () => new Headers({ "x-forwarded-for": ip }),
}));

const { submitInquiry } = await import("./actions");

const idle = { status: "idle" } as const;
let n = 0;

function form(overrides: Record<string, string | string[]> = {}) {
  const data: Record<string, string | string[]> = {
    name: "Budi Santoso",
    email: "budi@perusahaan.com",
    company: "PT Contoh",
    services: ["website-development"],
    budget: "",
    message: "Kami butuh website company profile baru untuk peluncuran Q1.",
    startedAt: String(Date.now() - 10_000),
    website: "",
    ...overrides,
  };
  const fd = new FormData();
  for (const [k, v] of Object.entries(data)) {
    for (const item of Array.isArray(v) ? v : [v]) fd.append(k, item);
  }
  return fd;
}

beforeEach(() => {
  ip = `10.0.0.${++n}`; // IP baru per test agar rate limit tidak bocor
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("submitInquiry", () => {
  it("FRM-03: menerima isian valid", async () => {
    vi.spyOn(console, "info").mockImplementation(() => {});
    expect(await submitInquiry(idle, form())).toEqual({ status: "success" });
  });

  it("FRM-01: form kosong mengembalikan error per field dan isian semula", async () => {
    const res = await submitInquiry(idle, form({ name: "", email: "", services: [], message: "" }));
    expect(res.status).toBe("error");
    if (res.status !== "error") return;
    expect(res.fieldErrors).toMatchObject({
      name: "Nama wajib diisi.",
      email: "Masukkan email yang valid.",
      services: "Pilih minimal satu layanan.",
      message: "Pesan minimal 20 karakter.",
    });
    expect(res.values).toBeDefined();
  });

  it("FRM-02: email tidak valid dan pesan pendek ditolak", async () => {
    const res = await submitInquiry(idle, form({ email: "bukan-email", message: "pendek" }));
    expect(res.status === "error" && res.fieldErrors).toMatchObject({
      email: "Masukkan email yang valid.",
      message: "Pesan minimal 20 karakter.",
    });
  });

  it("menolak layanan di luar daftar", async () => {
    const res = await submitInquiry(idle, form({ services: ["hacking"] }));
    expect(res.status === "error" && res.fieldErrors?.services).toBeTruthy();
  });

  it("menerima kisaran anggaran dari daftar dan menolak nilai lain", async () => {
    vi.spyOn(console, "info").mockImplementation(() => {});
    expect(await submitInquiry(idle, form({ budget: "Rp10–50 juta" }))).toEqual({ status: "success" });
    const res = await submitInquiry(idle, form({ budget: "Rp1 miliar" }));
    expect(res.status === "error" && res.fieldErrors?.budget).toBeTruthy();
  });

  it("FRM-04: kiriman lebih cepat dari 3 detik ditolak", async () => {
    const res = await submitInquiry(idle, form({ startedAt: String(Date.now() - 500) }));
    expect(res).toMatchObject({ status: "error", message: "Terjadi kesalahan. Coba kirim ulang." });
  });

  it("FRM-04: startedAt kosong ditolak", async () => {
    const res = await submitInquiry(idle, form({ startedAt: "" }));
    expect(res.status).toBe("error");
  });

  it("FRM-05: honeypot terisi tampak sukses tanpa mengirim email", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const info = vi.spyOn(console, "info").mockImplementation(() => {});
    expect(await submitInquiry(idle, form({ website: "http://spam.example" }))).toEqual({ status: "success" });
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(info).not.toHaveBeenCalled();
  });

  it("FRM-06: kiriman ke-6 dari IP yang sama dalam 10 menit ditolak", async () => {
    vi.spyOn(console, "info").mockImplementation(() => {});
    for (let i = 0; i < 5; i++) {
      expect((await submitInquiry(idle, form())).status).toBe("success");
    }
    expect(await submitInquiry(idle, form())).toMatchObject({
      status: "error",
      message: "Terlalu banyak percobaan. Coba lagi dalam beberapa menit.",
    });
  });

  it("FRM-07/08: mengirim ke Resend dengan reply-to dan HTML yang di-escape", async () => {
    vi.stubEnv("RESEND_API_KEY", "re_test");
    vi.stubEnv("INQUIRY_TO_EMAIL", "tim@hmlab.test");
    vi.stubEnv("INQUIRY_FROM_EMAIL", "noreply@hmlab.test");
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response("{}", { status: 200 }));

    const res = await submitInquiry(idle, form({ message: "<script>alert(1)</script> mohon dibantu ya tim" }));
    expect(res).toEqual({ status: "success" });

    const [url, init] = fetchSpy.mock.calls[0];
    expect(url).toBe("https://api.resend.com/emails");
    const body = JSON.parse(String(init?.body));
    expect(body).toMatchObject({ to: "tim@hmlab.test", from: "noreply@hmlab.test", reply_to: "budi@perusahaan.com" });
    expect(body.html).not.toContain("<script>");
    expect(body.html).toContain("&lt;script&gt;");
    expect((init?.headers as Record<string, string>).Authorization).toBe("Bearer re_test");
  });

  it("Resend gagal mengembalikan pesan error dan isian semula", async () => {
    vi.stubEnv("RESEND_API_KEY", "re_test");
    vi.stubEnv("INQUIRY_TO_EMAIL", "tim@hmlab.test");
    vi.stubEnv("INQUIRY_FROM_EMAIL", "noreply@hmlab.test");
    vi.spyOn(globalThis, "fetch").mockResolvedValue(new Response("err", { status: 500 }));
    vi.spyOn(console, "error").mockImplementation(() => {});

    const res = await submitInquiry(idle, form());
    expect(res.status).toBe("error");
    expect(res.status === "error" && res.message).toMatch(/^Pesan belum terkirim/);
    expect(res.status === "error" && res.values?.name).toBe("Budi Santoso");
  });

  it("produksi tanpa env email gagal dengan aman", async () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.spyOn(console, "error").mockImplementation(() => {});
    const res = await submitInquiry(idle, form());
    expect(res.status).toBe("error");
  });
});

describe("submitInquiry (English form)", () => {
  it("mengembalikan pesan error dalam English bila locale=en", async () => {
    const res = await submitInquiry(idle, form({ locale: "en", name: "", services: [], message: "short" }));
    expect(res).toMatchObject({
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: {
        name: "Please enter your name.",
        services: "Choose at least one service.",
        message: "Your message must be at least 20 characters.",
      },
    });
  });

  it("nilai locale selain en tetap memakai Bahasa Indonesia", async () => {
    const res = await submitInquiry(idle, form({ locale: "fr", startedAt: String(Date.now() - 500) }));
    expect(res).toMatchObject({ status: "error", message: "Terjadi kesalahan. Coba kirim ulang." });
  });
});
