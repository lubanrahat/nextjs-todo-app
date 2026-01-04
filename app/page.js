import { Button } from "@/components/ui/button";
import connectToDatabase from "@/lib/db";
import Image from "next/image";

export default async function Home() {
  await connectToDatabase();
  return (
    <div>
      <Button>Wellcome to Todo</Button>
    </div>
  );
}
