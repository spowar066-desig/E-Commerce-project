document.addEventListener("DOMContentLoaded",()=>{
    let products=JSON.parse(localStorage.getItem("products"));
    let productId=localStorage.getItem("productId");
    let productDetails=document.getElementById("productDetails")
    // console.log(products)
    // console.log(productId)


    if(productId && products){
        let selectedProduct=products.find((val)=>{
            return val.id==productId;
            
        })
        console.log(selectedProduct);
         
        if(selectedProduct){
           let price=(selectedProduct.price * 80).toFixed(0)
            productDetails.innerHTML=`
            <div id="mainbox">
           <div id=imgcontainer> <img src="${selectedProduct.images[0]}"/></div>
            <div id=detailscontainer><h2>${selectedProduct.title}</h2><br>
            <p><strong>Brand:</strong>${selectedProduct.brand}</p><br>
            <p><strong>Category:</strong>${selectedProduct.category}</p><br>
            <p><strong>Description:</strong>${selectedProduct.description}</p><br>
            <h3><strong>Price:₹</strong>${price}</h3><br>
           <div> <button id="btn1"><strong>Add to Cart</strong></button>
            <button id="btn2"><strong>Back to Home</strong></button></div>
           </div>
          </div>
        <h2>Customer reviews</h2><hr style="height:2px">
        <div id="review"></div>
            `

            // ------add review------
            let reviewscontainer=document.getElementById("review")
            let reviews=selectedProduct.reviews || [];

            if(reviews.length >0){
                reviews.forEach((r) => {
             let stars = "💓".repeat(r.rating) + "🖤".repeat(5 - r.rating);

          let reviewDiv = document.createElement("div");
          reviewDiv.classList.add("review");
          reviewDiv.innerHTML = `
            <p> ${stars}</p><br>
            <p><em>${r.comment}</em></p><br>
            <p>by <strong> ${r.reviewerName}</strong> on(${new Date(r.date)})</p>
            <hr>
          `;
           reviewscontainer.appendChild(reviewDiv);

                    
                });
                    } else {
        reviewscontainer.innerHTML = "<p>No reviews available</p>";
            }

            document.getElementById("btn2").addEventListener("click",()=>{
                window.location.href="./home.html"
            })

            document.getElementById("btn1").addEventListener("click",()=>{
                btn1(selectedProduct)
            })

        }
    }else{
        productDetails.innerHTML="<p>No product found</p>"
    }
})

function btn1(product){
    let cart=JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(product);
    localStorage.setItem("cart",JSON.stringify(cart));
    alert("added successfully")

}