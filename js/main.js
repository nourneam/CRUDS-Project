let productNameInput = document.getElementById("productNameInput");
let productPriceInput = document.getElementById("productPriceInput");
let productCategoryInput = document.getElementById("productCategoryInput");
let productDescribtionInput = document.getElementById(
  "productDescribtionInput"
);
let productContainer = [];

if (localStorage.getItem("product") != null) {
  productContainer = JSON.parse(localStorage.getItem("product"));
  dispalayProduct();
}

function addProduct() {
  if (validateProductName() == true) {
    let productCart = {
      name: productNameInput.value,
      price: productPriceInput.value,
      category: productCategoryInput.value,
      describtion: productDescribtionInput.value,
    };
    productContainer.push(productCart);
    localStorage.setItem("product", JSON.stringify(productContainer));
    clearForm();
    dispalayProduct();
  } else {
    alert("Product Name is not valid");
  }
}

function clearForm() {
  productNameInput.value = "";
  productPriceInput.value = "";
  productCategoryInput.value = "";
  productDescribtionInput.value = "";
}

function dispalayProduct() {
  let box = "";
  for (let i = 0; i < productContainer.length; i++) {
    box += `<tr> 
              <td> ${i + 1} </td>
              <td> ${productContainer[i].name} </td>
              <td> ${productContainer[i].price} </td>
              <td> ${productContainer[i].category} </td>
              <td> ${productContainer[i].describtion} </td>
              <td> <button class="btn btn-danger btn-sm" onclick="deleteProduct(${i})">Delete</button> </td>
              </tr>`;
  }
  document.getElementById("tableBody").innerHTML = box;
}

function deleteProduct(deleteIndex) {
  productContainer.splice(deleteIndex, 1);
  localStorage.setItem("product", JSON.stringify(productContainer));
  dispalayProduct();
}

function clearAllData() {
  if (confirm("Are you sure you want to delete all products?")) {
    localStorage.removeItem("product");
    productContainer = [];
    dispalayProduct();
  }
}

function searchProduct(term) {
  let box = "";
  let found = false;

  for (let i = 0; i < productContainer.length; i++) {
    if (productContainer[i].name.toLowerCase().includes(term.toLowerCase())) {
      found = true;
      box += `<tr> 
                <td> ${i + 1} </td>
                <td> ${productContainer[i].name} </td>
                <td> ${productContainer[i].price} </td>
                <td> ${productContainer[i].category} </td>
                <td> ${productContainer[i].describtion} </td>
                <td> <button class="btn btn-danger btn-sm" onclick="deleteProduct(${i})">Delete</button> </td>
              </tr>`;
    }
  }

  if (found === false) {
    box = `<tr>
             <td colspan="6" class="text-bg-danger ">No products found</td>
           </tr>`;
  }

  document.getElementById("tableBody").innerHTML = box;
}

function validateProductName() {
  let regex = /^[A-Z][a-z]{3,}\s?[0-9]{0,}/;
  if (regex.test(productNameInput.value) == true) {
    return true;
  } else {
    return false;
  }
}
