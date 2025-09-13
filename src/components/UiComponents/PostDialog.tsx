import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import ProfileImage from "./ProfileImage"
import { Textarea } from "../ui/textarea"
import React, { useRef, useState } from "react"
import { ImageDown } from "lucide-react"
import { readFileAsDataUrl } from "@/lib/utils"
import Image from "next/image"
import { createPostServer } from "@/lib/serverAction"
// import { Label } from "@/components/ui/label"

export function PostDialog({ open, setOpen, src, user }: { open: any, setOpen: React.Dispatch<React.SetStateAction<boolean>>, src: string, user: any }) {
  const imageRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<string>("");
  const [inputtext, setInputtext] = useState<string>("")

  const filehandling = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const data = await readFileAsDataUrl(file);
      setSelectedFile(data);
    }
  }

  const postAction = async(formdata :FormData)=>{
    const inputText = formdata.get("textInput") as string;
    try {
      const res = await createPostServer(inputText , selectedFile);
      console.log("this is rrsponse",res);
    } catch (error) {
      console.log(error)
    }
    setInputtext("");
    setOpen(false)
  }

  return (
    <Dialog open={open} >
      <DialogContent onInteractOutside={() => { setOpen(false) }} className="sm:max-w-[725px] h-[600px] flex flex-col gap-10 ">
        <DialogTitle className="flex items-center gap-2 relative ">
          <ProfileImage src={src} />
          <div>
            <p className="font-bold">{user?user.firstName:"FirstName"}</p>
            <p className="text-xs">Post to Anyone</p>
          </div>
        </DialogTitle>

        <form action={postAction}>
          <div className="flex flex-col">
            <Textarea
              id="name"
              name="textInput"
              placeholder="Type Your Post"
              className="border-none text-lg focus-visible:ring-0 h-fit"
              value={inputtext}
              onChange={(e :any)=>{ setInputtext(e.target.value) }}
            />
            <div>
              { selectedFile && <Image src={selectedFile} width={400} // koi bhi suitable width
              height={300} alt="None" /> }
            </div>
          </div>

          <DialogFooter >
            <div className="flex items-center gap-4">
              <Input
                ref={imageRef}
                onChange={filehandling}
                type="file"
                name="image"
                className="hidden"
                accept="image/*"
              />
              <Button type="submit">Post</Button>
            </div>
          </DialogFooter>
        </form>

        <Button onClick={() => { imageRef?.current?.click(); }} variant={'ghost'}>
          <ImageDown className="text-blue-500" />
        </Button>
      </DialogContent>
    </Dialog>
  )
}
