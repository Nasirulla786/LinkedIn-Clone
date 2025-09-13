//@ts-nocheck
import Left from "@/components/UiComponents/Left";
import Middle from "@/components/UiComponents/Middle";
import Right from "@/components/UiComponents/Right";
import { currentUser } from "@clerk/nextjs/server";

export default async function Home() {
  const user = await currentUser();

  return (
    <div className="w-full min-h-screen p-10 flex items-center justify-center gap-5 m-2.5 md:items-start md:justify-around">
      <Left user={user} />
      <Middle user={user} />
      <Right />
    </div>
  );
}
