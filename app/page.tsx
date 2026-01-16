"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { AuthButton } from "@/components/auth-button";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface Memo {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export default function Home() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [memos, setMemos] = useState<Memo[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    } else if (status === "authenticated") {
      fetchMemos();
    }
  }, [status, router]);

  const fetchMemos = async () => {
    try {
      const response = await fetch("/api/memos");
      if (response.ok) {
        const data = await response.json();
        setMemos(data);
      }
    } catch (error) {
      console.error("메모 조회 오류:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async () => {
    if (!title || !content) return;

    try {
      const response = await fetch("/api/memos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, content }),
      });

      if (response.ok) {
        setTitle("");
        setContent("");
        setIsCreating(false);
        fetchMemos();
      }
    } catch (error) {
      console.error("메모 생성 오류:", error);
    }
  };

  const handleUpdate = async (id: string) => {
    if (!title || !content) return;

    try {
      const response = await fetch(`/api/memos/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, content }),
      });

      if (response.ok) {
        setEditingId(null);
        setTitle("");
        setContent("");
        fetchMemos();
      }
    } catch (error) {
      console.error("메모 수정 오류:", error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("정말 삭제하시겠습니까?")) return;

    try {
      const response = await fetch(`/api/memos/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        fetchMemos();
      }
    } catch (error) {
      console.error("메모 삭제 오류:", error);
    }
  };

  const startEdit = (memo: Memo) => {
    setEditingId(memo.id);
    setTitle(memo.title);
    setContent(memo.content);
    setIsCreating(false);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setTitle("");
    setContent("");
    setIsCreating(false);
  };

  if (status === "loading" || loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div>로딩 중...</div>
      </div>
    );
  }

  if (status === "unauthenticated") {
    return null;
  }

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="mx-auto max-w-4xl">
        <header className="mb-8 flex items-center justify-between">
          <h1 className="text-3xl font-bold">메모 앱</h1>
          <AuthButton />
        </header>

        <div className="mb-6">
          {!isCreating && !editingId && (
            <Button onClick={() => setIsCreating(true)}>새 메모 작성</Button>
          )}

          {(isCreating || editingId) && (
            <Card className="mb-4">
              <CardHeader>
                <CardTitle>
                  {editingId ? "메모 수정" : "새 메모 작성"}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="title">제목</Label>
                  <Input
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="제목을 입력하세요"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="content">내용</Label>
                  <textarea
                    id="content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="내용을 입력하세요"
                    className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  />
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={() =>
                      editingId ? handleUpdate(editingId) : handleCreate()
                    }
                  >
                    {editingId ? "수정" : "작성"}
                  </Button>
                  <Button variant="outline" onClick={cancelEdit}>
                    취소
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        <div className="space-y-4">
          {memos.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center text-muted-foreground">
                메모가 없습니다. 새 메모를 작성해보세요!
              </CardContent>
            </Card>
          ) : (
            memos.map((memo) => (
              <Card key={memo.id}>
                <CardHeader>
                  <CardTitle>{memo.title}</CardTitle>
                  <CardDescription>
                    {new Date(memo.updatedAt).toLocaleString("ko-KR")}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="mb-4 whitespace-pre-wrap">{memo.content}</p>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => startEdit(memo)}
                    >
                      수정
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDelete(memo.id)}
                    >
                      삭제
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
