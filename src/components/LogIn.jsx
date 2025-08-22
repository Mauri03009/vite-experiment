function LogIn(){
    return(
        <section className='text-white flex flex-col justify-center items-center w-full max-w-md lg:max-w-lg xl:max-w-xl h-full lg:h-auto p-4 sm:p-6 bg-gradient-to-l from-black/10 to-black/80 rounded-r-lg lg:rounded-r-lg lg:rounded-l-none'>
            <div className='flex w-full justify-center mb-4'>
                <img className='h-20 w-20 sm:h-28 sm:w-28 lg:h-34 lg:w-34' src="./public/logoMNN.png" alt="logo" />
            </div>

            <form className='flex flex-col w-full gap-3'>
                <input className='backdrop-blur-sm bg-black/20 text-center border-2 border-black/40 w-full py-2 sm:py-3 rounded-xl placeholder-gray/30 text-sm sm:text-base' type="text" placeholder="Usuario" required/>
                <input className='backdrop-blur-sm bg-black/20 text-center border-2 border-black/40 w-full py-2 sm:py-3 rounded-xl placeholder-gray/30 text-sm sm:text-base' type="password" placeholder="Contraseña" required/>
                <button type="button" className='text-center border-black bg-sky-600 hover:bg-stone-600 w-full sm:w-auto sm:self-center rounded-xl px-4 py-2 sm:py-3 mt-4 sm:mt-7 cursor-pointer duration-500 hover:scale-110 text-sm sm:text-base font-medium'>
                    Ingresar
                </button>
            </form>
        </section>
    )
}

export default LogIn