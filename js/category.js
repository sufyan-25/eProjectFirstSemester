
///////////////////////////////////////////////////////////////////////////////

//Filter By Age and Brand
function filterProducts() {
  const selectedBrand = document.querySelector(
    'input[name="brand"]:checked'
  ).value;
  const selectedAge = document.querySelector('input[name="age"]:checked').value;

  const products = document.querySelectorAll(".brandCard");

  products.forEach((product) => {
    const productBrand = product.getAttribute("data-name");
    const productAge = product.getAttribute("data-age");

    const matchesBrand =
      selectedBrand === "all" || productBrand === selectedBrand;
    const matchesAge = selectedAge === "all" || productAge === selectedAge;

    console.log(selectedBrand, selectedAge);
    if (matchesBrand && matchesAge) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
}
