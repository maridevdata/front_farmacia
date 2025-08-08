import ListaCategorias from "../../components/categorias/listacategorias/ListaCategorias"

function Home() {
    return (
        <>
            <div className="bg-blue-100 flex justify-center font-raleway text-shadow-lg">
                <div className='container grid grid-cols-1 md:grid-cols-2 text-blue-700 items-center py-8 px-4 gap-8'>
                    <div className="flex flex-col gap-4 items-center md:items-start text-center md:text-left">
                        <h2 className='text-5xl font-bold'>
                            FarMari
                        </h2>
                        <p className='text-xl'>
                            Desde 1998
                        </p>
                    </div>

                    <div className="flex justify-center">
                        <img
                            src="https://ik.imagekit.io/maridevdata/farmari.png?updatedAt=1754622691261"
                            alt="Imagem Página Home"
                            className='w-3/4 md:w-full'
                        />
                    </div>
                </div>
            </div>
            <ListaCategorias />
        </>
    )
}

export default Home


