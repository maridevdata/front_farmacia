

import { useEffect, useState } from "react";
import type Categoria from "../../../models/Categoria";
import { buscar } from "../../../services/Service";
import CardCategorias from "../cardcategorias/CardCategorias";

function ListaCategorias() {

    const [categorias, setCategorias] = useState<Categoria[]>([])

    async function buscarCategorias() {
        await buscar('/categorias', setCategorias)
    }

    useEffect(() => {
        buscarCategorias()
    }, [])

    return (
        <>
            <div className="flex justify-center w-full my-4 bg-blue-50 py-6">
                <div className="container flex flex-col mx-2">
                    <h1 className="text-3xl text-center font-semibold text-blue-700 mb-6">
                        Lista de Categorias
                    </h1>

                    <div className="container mx-auto 
                        grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
                    >
                        {categorias.map((categoria) => (
                            <CardCategorias key={categoria.id} categoria={categoria} />
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}

export default ListaCategorias;
