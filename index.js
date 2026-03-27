let mockdata = [];

// localStorage.setItem("mockdata", JSON.stringify(mockdata));

let products = JSON.parse(localStorage.getItem("mockdata")) || [];

let iNameElement = document.querySelector("#iName");
let iPriceElement = document.querySelector("#iPrice");
let iStockElement = document.querySelector("#iStock");
let tBodyElement = document.querySelector("#tbody");
let formTitleElement = document.querySelector("#formTitle");
let btnSubmitElement = document.querySelector("#btnSubmit");
let searchInputElement = document.querySelector("#searchInput");
let sortSelectElement = document.querySelector("#sortSelect");

let indexEdit = null;

let formatVND = (price) => {
  return price.toLocaleString("vi", { style: "currency", currency: "VND" });
};

let renderProductList = (list = products) => {
  let productHtml = "";
  list.forEach((product, index) => {
    productHtml += `
    <tr>
        <td>${product.id}</td>
        <td class="td-name">${product.name}</td>
        <td class="td-price">${formatVND(product.price)}</td>
        <td class="center" style="font-weight: 700">${product.stock}</td>
        <td>
        <div class="td-actions">
            <button onclick = "handleEditProduct(${index})" class="btn btn-sm btn-edit">✏ Sửa</button>
            <button onclick = "handleDeleteProduct(${index})" class="btn btn-sm btn-del">✕ Xóa</button>
        </div>
        </td>
    </tr>
    `;
  });
  tBodyElement.innerHTML = productHtml;
};

let submitForm = () => {
  if (!iNameElement.value.trim()) {
    alert("Khong duoc de trong ten san pham!");
    return;
  } else {
    if (
      products.some(
        (product) => product.name.trim() === iNameElement.value.trim(),
      )
    ) {
      alert("Ten san pham da ton tai!");
      return;
    }
  }
  if (!iPriceElement.value) {
    alert("Khong duoc de trong gia ban!");
    return;
  } else {
    if (iPriceElement.value < 0) {
      alert("Gia ban phai lon hon 0!");
      return;
    }
  }
  if (!iStockElement.value) {
    alert("Khong duoc de trong so luong ton kho!");
    return;
  } else {
    if (iStockElement.value < 0) {
      alert("So luong ton kho phai lon hon 0!");
      return;
    }
  }

  let name = iNameElement.value;
  let price = +iPriceElement.value;
  let stock = +iStockElement.value;

  let newObj = {
    id:
      indexEdit || indexEdit === 0
        ? products[indexEdit].id
        : Math.max(...products.map((product) => product.id), 0) + 1,
    name,
    price,
    stock,
  };

  if (indexEdit === null) {
    products.unshift(newObj);

    alert("Them san pham thanh cong!");
  } else if (indexEdit || indexEdit === 0) {
    products[indexEdit] = newObj;
    formTitleElement.textContent = "Thêm sản phẩm mới";
    btnSubmitElement.textContent = "Thêm sản phẩm";
    indexEdit = null;
  }
  renderProductList();

  iNameElement.value = "";
  iPriceElement.value = "";
  iStockElement.value = "";

  localStorage.setItem("mockdata", JSON.stringify(products));
};

let handleEditProduct = (index) => {
  indexEdit = index;
  formTitleElement.textContent = "Chinh sua san pham";
  btnSubmitElement.textContent = "Luu thay doi";

  iNameElement.value = products[index].name;
  iPriceElement.value = products[index].price;
  iStockElement.value = products[index].stock;
};

let handleDeleteProduct = (index) => {
  iDelete = confirm(`Ban co muon xoa san pham ${products[index].name}?`);
  if (iDelete) {
    products.splice(index, 1);
    alert("Xoa thanh cong!");
  }
  localStorage.setItem("mockdata", JSON.stringify(products));
  renderProductList();
};

searchInputElement.addEventListener("input", () => {
  let keyInput = searchInputElement.value.trim();

  let result = products.filter((element) => {
    return element.name.toLowerCase().includes(keyInput.toLowerCase());
  });

  renderProductList(result);
});

sortSelectElement.addEventListener("change", (e) => {
  let action = e.target.value;
  let result = [...products];

  switch (action) {
    case "name_asc":
      result.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "name_desc":
      result.sort((a, b) => b.name.localeCompare(a.name));
      break;
    case "price_asc":
      result.sort((a, b) => a.price - b.price);
      break;
    case "price_desc":
      result.sort((a, b) => b.price - a.price);
      break;
    default:
      break;
  }
  renderProductList(result);
});

renderProductList();
