import { ROUTES } from "@/utils/routes";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
        <Link href={ROUTES.LOGIN}>LOGIN</Link>
    </main>
  );
}
