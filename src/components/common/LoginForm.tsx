import {Button} from '@/components/ui/button'
import {Input} from '@/components/ui/input'
import {Label} from '@/components/ui/label'

const LoginForm = () => {
  return (
    <form className='bg-[#D9D9D936] rounded-md w-1/4 py-6 px-4 flex flex-col gap-4'>
      <p className='text-2xl font-bold text-center'>Login</p>
      <Label htmlFor='username'>Username</Label>
      <Input id='username' className='bg-[#D8D8D8]'/>
      <Label htmlFor='password'>Password</Label>
      <Input id='password' className='bg-[#D8D8D8]'/>
      <p className='text-center text-xs'>Forgot Password?</p>
      <Button className='mt-4'>Submit</Button>
    </form>
  )
}

export default LoginForm