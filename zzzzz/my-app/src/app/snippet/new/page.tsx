import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { prisma } from '@/lib/prisma'
import { Label } from '@radix-ui/react-label'
import { redirect } from 'next/navigation'
import React from 'react'

function page(){
    
async function createSnippet(FormData:FormData) { 
    "use server"
    const title= FormData.get("title") as string;
    const code= FormData.get("code")  as string;
    const content = FormData.get("content") as string;
    const snippet= await prisma.snippet.create({
        data:{
          
                title,
                content,
        },
     });
     console.log("cr eated snippet",snippet);
     redirect("/")

    }

  return (
    <form action={createSnippet}>
    <div>
      <Label>Title</Label>
      <Input type='text' name='title' id='title'></Input>
    </div>

    <div>
      <Label>Code</Label>
      <textarea className='border border-black' name='content' id='content'></textarea>

    </div>

    <Button type='submit'>New</Button>
    </form>  
  )
}
export default page


 


