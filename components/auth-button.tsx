"use client";

import { signOut, useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function AuthButton() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <div>로딩 중...</div>;
  }

  if (!session) {
    return (
      <Link href="/login">
        <Button>로그인</Button>
      </Link>
    );
  }

  return (
    <div className="flex items-center gap-4">
      <span className="text-sm">{session.user?.email}</span>
      <Button
        variant="outline"
        onClick={() => signOut({ callbackUrl: "/login" })}
      >
        로그아웃
      </Button>
    </div>
  );
}
