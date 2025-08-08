import { Link } from "react-router-dom"

function Navbar() {
    return (
        <>
            <div className='w-full flex justify-center py-4
                            bg-gradient-to-r from-blue-700 to-blue-900
                            text-white font-raleway'>

                <div className="container flex justify-between text-lg items-center">
                    <Link to='/home' className="text-2xl font-bold hover:text-blue-300 transition-colors">
                        FarMari
                    </Link>

                    <div className='flex gap-6'>
                        <Link to='/categorias' className='hover:text-blue-300 transition-colors'>
                            Listar Categorias
                        </Link>
                        <Link to='/cadastrarcategoria' className='hover:text-blue-300 transition-colors'>
                            Cadastrar Categorias
                        </Link>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Navbar

