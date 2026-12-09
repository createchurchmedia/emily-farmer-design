import { createServerFn } from "@tanstack/react-start";

export type SignupInput = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
};

function clean(input: SignupInput): SignupInput {
  const firstName = input.firstName?.trim() ?? "";
  const lastName = input.lastName?.trim() ?? "";
  const email = input.email?.trim() ?? "";
  const phone = input.phone?.trim() ?? "";
  if (!firstName || !lastName) {
    throw new Error("Please add your first and last name.");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Please add a real email address.");
  }
  if (phone && !/^[0-9+().\-\s]{7,}$/.test(phone)) {
    throw new Error("That phone number does not look right. You can leave it blank.");
  }
  return { firstName, lastName, email, phone };
}

export const joinList = createServerFn({ method: "POST" })
  .validator((data: SignupInput) => clean(data))
  .handler(async ({ data }) => {
    const { appendFile, mkdir } = await import("node:fs/promises");
    const { join } = await import("node:path");
    const dir = join(process.cwd(), "data");
    await mkdir(dir, { recursive: true });
    const line =
      JSON.stringify({
        ...data,
        at: new Date().toISOString(),
      }) + "\n";
    await appendFile(join(dir, "signups.jsonl"), line, "utf8");
    return { ok: true as const };
  });
