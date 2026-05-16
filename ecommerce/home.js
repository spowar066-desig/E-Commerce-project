let products=[];
function fetchdata(){
    fetch("https://dummyjson.com/products").then((res)=>{
        return res.json();
    }).then((val)=>{
        products=val.products;
        console.log(products)
        localStorage.setItem("products",JSON.stringify(products));
        fetchproduct(products)
    }) 
}

function getstar(rating){
    let fullstar=Math.round(rating)
    return '<div id="star" ><i class="fa-solid fa-star"></i></div>'.repeat(fullstar)
}
getstar()

function fetchproduct(product){
    let output="";
    product.map((v)=>{
    let priceinrupees=(v.price * 80).toFixed(0)
   
        output +=`
        <div id="container">
         <div id="image">       
        <img src="${v.images[0]}"/></div>
        <h5><strong>${v.title}</strong></h5>
        <h4>Rating:${getstar(v.rating)}</h4>
        <h4 id="h4">Price : ₹${priceinrupees}</h4>
        <div><button  id="view" onclick="viewMore(${v.id})"><strong>ViewMore</strong></button></div>
       
        </div>`
     
    })
    document.getElementById("containerbox").innerHTML=output;
}

document.getElementById("searchProduct")
.addEventListener("input", function searchItem(e){
    let searchTerm=e.target.value.toLowerCase();
    console.log(searchTerm)

    let filteredProduct=products.filter((val)=>{
        return (val.title.toLowerCase().includes(searchTerm)||
        val.category.toLowerCase().includes(searchTerm)
    );
    })
    fetchproduct(filteredProduct)

})

function viewMore(productId){
    localStorage.setItem("productId",productId);
    window.location.href="./viewMore.html"
}


fetchdata();







