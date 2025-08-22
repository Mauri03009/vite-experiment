import Welcome from "./Welcome";

export default function Hero() {
  return (
    <>
      <div className='bg-[url(./public/img/paisaje5.jpg)] bg-no-repeat bg-cover bg-center text-white w-screen min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8'>
        <Welcome />
      </div>
    </>
  )
}