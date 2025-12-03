import { apiclient } from "@/libs/apiClient";

const Hi = async () => {
  const { data } = await apiclient.get('/posts/1').withCookie();
  console.log(data);

  return (
    <div>Hi</div>
  )
}

export default Hi