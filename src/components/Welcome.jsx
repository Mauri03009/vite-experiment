import LogIn from "./LogIn";

export default function Welcome() {
  return (
    <>
      <div className='flex flex-col lg:flex-row justify-center items-center bg-transparent' style={{ fontFamily: 'Oxanium, sans-serif' }}>
        <div className='w-full max-w-md lg:max-w-lg xl:max-w-xl h-full lg:h-auto p-4 sm:p-6 bg-black/80 flex flex-col justify-center border-black rounded-l-lg lg:rounded-l-lg lg:rounded-r-none'>
            <h1 className='text-2xl sm:text-3xl lg:text-4xl text-center mb-6 lg:mb-10'>Welcome to <span className='text-sky-600 font-extrabold'>MNN</span></h1>
            <h3 className='text-lg sm:text-xl lg:text-2xl text-sky-600 mb-2 lg:mb-3'>About Us..</h3>
            <p className='font-normal text-sm sm:text-base'>
                At MyNtroN Supplies, we fuel the future of renewable energy by providing cutting-edge materials for wind turbines. Our innovative solutions ensure efficiency, durability, and seamless integration into any project.
                <br />
                Through our secure client login, partners gain instant access to inventory, order tracking, and personalized support-making renewable energy easier, smarter, and faster.</p>
        </div>
        <LogIn />
      </div>
    </>
  )
}