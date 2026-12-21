
/* MOBILE MENU */

function toggleMenu() {
    var menu = document.getElementById("mobileMenu");

    menu.classList.toggle("active");
}


/* SEARCH AND FILTER */

function searchProducts() {

    var searchInput = document.getElementById("searchInput");

    var searchValue = searchInput.value.toLowerCase();

    var selectedCategories = document.querySelectorAll(
        ".filter-section input[type='checkbox']:checked"
    );

    var selectedValues = [];

    selectedCategories.forEach(function (checkbox) {
        selectedValues.push(checkbox.value);
    });

    var products = document.querySelectorAll(
        "#productList .product-card"
    );

    var noResults = document.getElementById("noResults");

    var visibleCount = 0;

    products.forEach(function (product) {

        var productName = product.querySelector("h3").textContent.toLowerCase();

        var productCategory = product.getAttribute("data-category");

        // Check product name
        var matchesSearch = productName.includes(searchValue);

        // Check selected category
        var matchesCategory =
            selectedValues.length === 0 ||
            selectedValues.includes(productCategory);

        // Show or hide product
        if (matchesSearch && matchesCategory) {

            product.style.display = "block";

            visibleCount++;

        } else {

            product.style.display = "none";

        }

    });

    // Show message when no products are available
    if (visibleCount === 0) {

        noResults.style.display = "block";

    } else {

        noResults.style.display = "none";

    }
}


/* CATEGORY FILTER */

function filterProducts() {

    searchProducts();

}


/* CLEAR FILTERS */

function clearFilters() {

    // Clear search input
    document.getElementById("searchInput").value = "";

    // Uncheck all category checkboxes
    var checkboxes = document.querySelectorAll(
        ".filter-section input[type='checkbox']"
    );

    checkboxes.forEach(function (checkbox) {

        checkbox.checked = false;

    });

    // Display all products
    searchProducts();

}


/* CONTACT FORM */

function submitContact(event) {

    event.preventDefault();

    var name = document.getElementById("name").value;

    var email = document.getElementById("email").value;

    var subject = document.getElementById("subject").value;

    var message = document.getElementById("message").value;

    if (name.trim() === "") {

        alert("Please enter your name.");

    } else if (email.trim() === "") {

        alert("Please enter your email.");

    } else if (subject.trim() === "") {

        alert("Please enter the subject.");

    } else if (message.trim() === "") {

        alert("Please enter your message.");

    } else {

        alert("Thank you, " + name + "! Your message has been received.");

        document.querySelector(".contact-form form").reset();

    }

}


/* NEWSLETTER */

function subscribeNewsletter(event) {

    event.preventDefault();

    alert("Thank you for subscribing to Nostra!");

    event.target.reset();

}
