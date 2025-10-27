import React, { useState, useEffect } from 'react';


function PostList() {

    const [posts, setPosts] = useState([]);


    const fetchPosts = async () => {
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10');

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();

            // Actualiza el estado 'posts' con los datos obtenidos
            setPosts(data);
            console.log(data);
        } catch (err) {

            console.error("error: ", err);
        }
    };


    //cargamos los datos en use effect
    useEffect(() => {


         fetchPosts();

        // El array de dependencias vacío `[]` asegura que el efecto se ejecute 
        //  UNA SOLA VEZ después del montaje inicial del componente.
    }, []);


    return (
        <div>
            <h1>Lista de Posts </h1>
            {posts.length === 0 ? (
                <p>No se encontraron posts.</p>
            ) : (
                <ul style={{ listStyleType: 'none', padding: 0 }}>
                    {posts.map(post => (
                        <li
                            key={post.id}
                            style={{ border: '1px solid #ccc', margin: '10px 0', padding: '15px', borderRadius: '5px' }}
                        >
                            <h3>{post.title}</h3>
                            <p>{post.body}</p>
                            <small>ID: {post.id}</small>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default PostList;


/*
useEffect es el hook que nos permite ejecutar código con "efectos secundarios" que no son parte del flujo normal de renderizado, como:

Llamadas a APIs (Fetching de Datos) 

Suscripciones (listeners a eventos).

Manipulación directa del DOM.


¿Cuándo se ejecuta? El código dentro de useEffect se ejecuta después de que el componente se ha renderizado inicialmente.

El Array de Dependencias ([]):

Si el array está vacío ([]), el efecto se ejecuta SOLO UNA VEZ después del montaje inicial del componente. Esto es ideal para llamadas a APIs que solo se necesitan al inicio.

Si se omite el array, se ejecuta después de cada renderizado.

Si se incluyen variables (ej: [posts]), se ejecuta solo cuando esas variables cambian.

Flujo del Ejemplo:

PostList se monta.

Se ejecuta useEffect.

Dentro de useEffect, la función fetchPosts inicia la llamada a la API.


La API responde:

Si tiene éxito: setPosts(data) se llama, desencadenando un re-renderizado.

En el re-renderizado, el componente ahora muestra la lista de posts */