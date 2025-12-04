"use client";
import { modal } from "@cher1shrxd/modal";
import { toast } from "@cher1shrxd/toast";
import { Link, useRouter } from "@cher1shrxd/loading";
import { apiclient } from "@/libs/apiClient";

export default function Home() {
  const router = useRouter();
  const api = async () => {
    const { data } = await apiclient.get("/posts/1");
    console.log(data);
  };

  return (
    <div>
      <button onClick={() => modal.open(<div><button onClick={() => modal.close()}>닫기</button></div>)}>모달 열기</button>
      <button onClick={() => toast.success("성공", "성공한 내용")}>
        성공 모달 열기
      </button>
      <button onClick={() => toast.error("실패", "실패한 내용")}>
        에러 모달 열기
      </button>
      <button onClick={() => toast.warning("경고", "경고할 내용")}>
        경고 모달 열기
      </button>
      <button onClick={() => toast.info("정보", "정보 내용")}>
        정보 모달 열기
      </button>
      <button onClick={() => api()}>api 요청</button>
      <button onClick={() => router.push("/hi")}>페이지 이동</button>
      <Link href="/hi">링크 이동</Link>
    </div>
  );
}
