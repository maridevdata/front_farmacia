import { Link } from 'react-router-dom'
import type Categoria from '../../../models/Categoria'

interface CardCategoriasProps {
    categoria: Categoria
}

function CardCategorias({ categoria }: CardCategoriasProps) {
    return (
        <div className='border flex flex-col rounded-2xl overflow-hidden justify-between font-raleway border-4 border-blue-100 border-b-blue-600'>
            <header className='py-2 px-6 bg-gradient-to-r from-blue-500 to-blue-700 text-white text-2xl'>
                {categoria.nome}
            </header>
            <p className='p-8 text-3xl bg-gray-100 h-full'>{categoria.descricao}</p>

            <div className="flex">
                <Link to={`/editarcategoria/${categoria.id}`}
                    className='w-full bg-gray-200 hover:bg-blue-600 
                        flex items-center justify-center py-2'>
                    <button>Editar</button>
                </Link>

                <Link to={`/deletarcategoria/${categoria.id}`}
                    className='text-white bg-blue-400 hover:bg-blue-700 w-full 
                        flex items-center justify-center py-2'>
                    <button>Deletar</button>
                </Link>
            </div>
        </div>
    )
}

export default CardCategorias
