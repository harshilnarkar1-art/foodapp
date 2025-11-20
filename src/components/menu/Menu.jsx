import React, { useEffect, useState } from 'react'
import { data } from 'react-router-dom';

function Menu() {
  const [menu, setMenu] = useState(null);
  const [categories, setCategories]=  useState(null);

  const fetchMenu= (choice,payload)=> {
    if(choice){

      switch(choice){
        case "BETWEEN":
          fetch(`http://localhost:8080/product/search/findByPriceBetween?sp=${payload.sp}&ep=${payload.ep}`)
          .then(res=> res.json())
          .then(data=> setMenu(data._embedded.products))
          .catch(error=> console.log(error))
          break;

        case "SORT-BY-PRICE":
          if(payload.order=="ASC"){
            fetch("http://localhost:8080/product/search/findByOrderByPriceAsc")
            .then(res=> res.json())
            .then(data=> setMenu(data._embedded.products))
            .catch((error)=> console.log(error));

          }
          if(payload.order=="DESC"){
             fetch("http://localhost:8080/product/search/findByOrderByPriceDesc")
            .then(res=> res.json())
            .then(data=> setMenu(data._embedded.products))
            .catch((error)=> console.log(error));
          }
          break;
        default:
          console.log("Invalid argumet givan to fetchMenu")
      }

    }else{

      fetch("http://localhost:8080/products")
      .then(res=>res.json())
      .then((data) => setMenu(data));
    }
  }

  const fetchCategories =() =>{
    fetch("http://localhost:8080/categories")
    .then(res=>res.json())
    .then(data=> setCategories(data["_embedded"] ["categories"]))
  }

  const fetchProductByCategory = (link) => {
    fetch(link)
    .then((res) => res.json())
    .then((data) => setMenu(data._embedded.products));
  }

useEffect(() => {
  fetchMenu();
  fetchCategories();
},[])
  return (
    <>
     {/* Categories */}
     <h5 onClick={() => fetchMenu()}>All Menu</h5>
     <h5 onClick={() => fetchMenu("BETWEEN",{sp:500,ep:1000})}>500-1000</h5>
     <h5 onClick={() => fetchMenu("BETWEEN",{sp:10000,ep:20000})}>10000-20000</h5>
     <h5 onClick={() => fetchMenu("SORT-BY-PRICE",{order:"ASC"})}>Sort by price low to high</h5>
     <h5 onClick={() => fetchMenu("SORT-BY-PRICE",{order:"DESC"})}>Sort by price high to low</h5>

    <div className="container">
      <div className="row">
        {categories && categories.map((c) => <div className='col' onClick={() => fetchProductByCategory(c._links.products.href)(c._links.products.href)}>
          <p>{c.name} </p>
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
