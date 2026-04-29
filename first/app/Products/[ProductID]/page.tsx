interface ProductProps{
    params: Promise<{ProductID:string}>
}

export default async function ProductId({params}:ProductProps){
    const {ProductID} = await params
    return (
        <main>
            <h1>ProductId {ProductID} details</h1>
        </main>
    )
}

// slugs :- it is used for dynamic routes, it is used to access the dynamic route, it is used to access the dynamic route, it is used to access the dynamic route, it is used to access the dynamic route, it is used to access the dynamic route, it is used to access the dynamic route

// params are asynchronous
