import { Button } from "./components/ui/button";

export default function App(){
  return(
    <>
    <div className="flex h-50 items-center justify-center">
      <Button>Primary</Button> 
      <Button variant={"outline"}>Outline</Button>
      <Button variant={"destructive"}>Delete</Button>
      <Button variant={"secondary"}>Secondary</Button>
      <Button variant={"ghost"}>ghost</Button>
      <Button variant={"ghost"}>link</Button>
    </div>
    </>
  )
}