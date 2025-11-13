import React, { useEffect, useState } from 'react'
import { data } from 'react-router-dom';

function Menu() {
  const [menu, setMenu] = useState(null);
  const [categories, setCategories]=  useState(null);

  const fetchMenu= ()=> {
    fetch("http://localhost:8080/products")
    .then(res=>res.json())
    .then((data) => setMenu(data));
  }

  const fetchCategories =() =>{
    fetch("http://localhost:8080/categories")
    .then(res=>res.json())
    .then(data=> setCategories(data["_embedded"] ["categories"]))
  }

useEffect(() => {
  fetchMenu();
  fetchCategories();
},[])
  return (
    <>
    <div className="container">
      <div className="row">
        {categories && categories.map((c) => <div className='col'>
          <p>{c.name}</p>
        </div>)}
      </div>
    </div>

    {/* Products */}
    <div className="row row-cols-1 row-cols-md-2 g-4">
    {menu && menu.map((m) =>  
    <div className="col">
    <div className="card">
      <img src="https://cdn.dummyjson.com/recipe-images/1.webp" className="card-img-top" alt="..."/>
      <div className="card-body">
        <h5 className="card-title">{m.name}</h5>
        <p className="card-text">{m.price}</p>
      </div>
    </div>
  </div>)}
  </div>
    </>
  )
}

export default Menu
