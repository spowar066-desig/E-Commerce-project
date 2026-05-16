document.addEventListener("DOMContentLoaded",()=>{
    displaycart();
}) 

function displaycart(){
cart=JSON.parse(localStorage.getItem("cart")) ||[]
let cartcontent=document.getElementById("cartcontent");
let totalprice=document.getElementById("totalprice")

cartcontent.innerHTML="";
totalbill=0;
if(cart.length==0){
    cartcontent.innerHTML=`<p>Your cart is empty.start <span><a href="home.html">shopping</a></span></p>`
    totalprice.innerHTML=0
}
cart.map((product,index)=>{
    let price=(product.price * 80).toFixed(0)
    totalbill +=product.price * 80;
    let prodelement=document.createElement("div")
    prodelement.setAttribute("class","prod-info");
    prodelement.innerHTML=`
    <div id=maincontainer>
    <div id="container1"> <img src="${product.thumbnail}"/></div>
    <div id=container2 >                                                              
    <h2> ${product.title}</h2>
    <h4>Availability : ${product.availabilityStatus}</h4>
    <h4>Category : ${product.category}</h4>
    <h4>Return Policy : ${product.returnPolicy}</h4>
    <h4> Shipping Information : ${product.shippingInformation}</h4>
    <h4> Stock : ${product.stock}</h4>
    <h4> Warranty Information : ${product.warrantyInformation}</h4>
    <h4>Price : ${price}</h4>
     <div id="btn"><button onclick="RemoveFromCart(${index})"><strong>Remove</strong></button></div>


    </div>
    </div>`
    cartcontent.append(prodelement)
    totalprice.innerHTML=totalbill
    totalprice.innerHTML=`<h2 id="totalbill">TotalBill=₹${totalbill}</h2>`
})
}

function RemoveFromCart(i){
    let cart=JSON.parse(localStorage.getItem("cart")) ||[]
    cart.splice(i,1)
    localStorage.setItem("cart",JSON.stringify(cart));
    displaycart();
}