const categoriesContainer = document.getElementById("categoriesContainer");

const alltreesContainer = document.getElementById("allTresContainer");
const CardContainer = document.getElementById('yourCartContainer');
let totalTkContainer = document.getElementById('totaltk');
let yourCards = [];

// Load all categories
const loadCategories = () => {
    fetch("https://openapi.programming-hero.com/api/categories")
        .then(res => res.json())
        .then(data => displayCategories(data.categories))
        .catch(err => console.error("Error loading categories:", err));
};

// Display categories in sidebar
const displayCategories = (categories) => {
    categoriesContainer.innerHTML = "";

    // Add "All Trees" option
    const allTreesLi = document.createElement("li");
    allTreesLi.id = "alltree";
    allTreesLi.textContent = "All Trees";
    allTreesLi.className = "text-black py-3 hover:bg-[#15803D] hover:text-white cursor-pointer";
    categoriesContainer.appendChild(allTreesLi);

    // Add category list
    categories.forEach(category => {
        categoriesContainer.innerHTML += `
            <li id="${category.id}" class="text-black py-3 hover:bg-[#15803D] hover:text-white cursor-pointer">
                ${category.category_name}
            </li>
        `;
    });

    // Add click listener for category 
    categoriesContainer.addEventListener("click", (e) => {
        if (e.target.localName === "li") {
            showLoding()

            document.querySelectorAll("#categoriesContainer li").forEach(li => {
                li.classList.remove("bg-[#15803D]", "text-white");
            });


            e.target.classList.add("bg-[#15803D]", "text-white");


            if (e.target.id === "alltree") {
                allTrees();
            } else {
                loadplantsByCategories(e.target.id);
            }
        }
    });
};

// Load ALL trees
const allTrees = () => {
    fetch("https://openapi.programming-hero.com/api/plants")
        .then(res => res.json())
        .then(json => displayAllTrees(json.plants))
        .catch(err => console.error("Error loading all trees:", err));
};

// Display ALL trees
const displayAllTrees = (allTrees) => {

    alltreesContainer.innerHTML = "";

    if (!allTrees || allTrees.length === 0) {
        alltreesContainer.innerHTML = "<p>No trees found.</p>";
        return;
    }

    let html = '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">';
    allTrees.forEach(allTree => {
        // console.log(allTree);

        html += `
            <div class="card bg-base-100 shadow-lg p-5 space-y-4">
                <figure class="h-48 overflow-hidden">
                    <img src="${allTree.image}" alt="${allTree.name}" class="rounded-lg w-full h-full object-cover" />
                </figure>
                <div class="space-y-4">
                    <h2 class="tree-name card-title font-semibold  text-lg" data-id="${allTree.id}" id="${allTree.id}" >${allTree.name}</h2>
                    <p class="text-sm text-gray-700">${allTree.description}</p>
                    <div class="flex justify-between items-center">
                        <button   class="btn bg-[#DCFCE7] text-green-800">${allTree.category}</button>
                       <div>
                            <p class="font-semibold text-green-900"> ${allTree.price}</p>
                       </div>
                    </div>
                    <div class="card-actions">
                        <button  class="btn text-white w-full bg-[#15803D] rounded-full">Add to Cart</button>
                    </div>
                </div>
            </div>
        `;


    });
    html += "</div>";
    alltreesContainer.innerHTML = html;


    const buttons = alltreesContainer.querySelectorAll('.tree-name');
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const plantId = button.getAttribute('data-id')
            loadPlant(plantId);
            my_modal_5.showModal();
        })
    })

};
alltreesContainer.addEventListener('click', (e) => {
    // console.log(e.target)
    // console.log(e.target.innerText)
    
    if (e.target.innerText === 'Add to Cart') {
        handleYourCard(e);
        
    }
})

const handleYourCard = (e) => {
    const title = e.target.parentNode.parentNode.children[0].innerText;
    const prices = e.target.parentNode.parentNode.children[2].children[1].innerText;
    // totalAmount(prices)

    const id = e.target.parentNode.parentNode.children[0].id;


    yourCards.push({
        title: title,
        prices: prices,
        id: id
    });
    // console.log(YourCards);
    showYourCards(yourCards);
    totalAmount(yourCards);
}

const totalAmount = (amounts)=>{
    let sum = 0;
    for (const amount of amounts) {
        let totalPrice = parseInt(amount.prices);
        // console.log(totalPrice)
        sum += totalPrice;
       
    }
    displaytotalAmount(sum);
    
}
 
const displaytotalAmount = (totals)=> {
    totalTkContainer.innerText ="";
    totalTkContainer.innerText = totals;
}

// show Your card
const showYourCards = (yourCards) => {
    CardContainer.innerHTML = '';
    yourCards.forEach(yourCard => {
        CardContainer.innerHTML += `
         <div class="bg-[#F0FDF4] p-3 rounded-sm mb-4 flex items-center justify-between">
           <div>
                <h3>${yourCard.title}</h3>
                <p>${yourCard.prices}</p>
           </div>
            <div>
                <button onclick="handleDeleteYourCard(${yourCard.id})" class="cursor-pointer"><i class="fa-solid fa-xmark"></i></button>
            </div>
         </div>
        `
    })
}

// delete card history  
const handleDeleteYourCard = (yourCardId) => {
    const filterdYourCards = yourCards.filter(yourCard => parseInt(yourCard.id) !== yourCardId);

    yourCards = filterdYourCards;
    showYourCards(yourCards);
     totalAmount(yourCards);
}


// Load plants by category
const loadplantsByCategories = (categoryId) => {
    fetch(`https://openapi.programming-hero.com/api/category/${categoryId}`)
        .then(res => res.json())
        .then(data => displayPlantsByCategories(data.plants))
        .catch(err => console.error("Error loading plants by category:", err));
};

// Display plants for a specific category
const displayPlantsByCategories = (plants) => {
    alltreesContainer.innerHTML = "";

    if (!plants || plants.length === 0) {
        alltreesContainer.innerHTML = "<p>No plants found.</p>";
        return;
    }

    let html = '<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">';
    plants.forEach(plant => {

        html += `
            <div class="card bg-base-100 shadow-lg p-5 space-y-4">
                <figure class="h-48 overflow-hidden">
                    <img src="${plant.image}" alt="${plant.name}" class="rounded-lg w-full h-full object-cover" />
                </figure>
                <div class="space-y-4">
                    <h2 class="plant-name card-title font-semibold text-lg" data-id="${plant.id}" id="${plant.id}">${plant.name}</h2>
                    <p class="text-sm text-gray-700">${plant.description}</p>
                    <div class="flex justify-between items-center">
                        <button class="btn bg-[#DCFCE7] text-green-800">${plant.category}</button>
                        <p class="font-semibold text-green-900">${plant.price}</p>
                    </div>
                    <div class="card-actions">
                        <button  class="btn text-white w-full bg-[#15803D] rounded-full">Add to Cart</button>
                    </div>
                </div>
            </div>
        `;
    });
    html += "</div>";
    alltreesContainer.innerHTML = html;
    const buttons = document.querySelectorAll('.plant-name');
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            my_modal_5.showModal();
            const plantId = button.getAttribute('data-id')
            loadPlant(plantId);
        })
    })
};



const loadPlant = async (id) => {

    const url = `https://openapi.programming-hero.com/api/plant/${id}`;
    // console.log(url); 
    const res = await fetch(url);
    const data = await res.json();
    displayLoadPlant(data.plants);
};


const displayLoadPlant = (loadPlant) => {
    // console.log(loadPlant);
    const detailsPlant = document.getElementById('details-container');
    detailsPlant.innerHTML =
        `
                <div class="card bg-base-100  p-5 space-y-4">
                 <h2 class="tree-name card-title font-semibold text-lg" >${loadPlant.name}</h2>
                <figure class="h-48 overflow-hidden">
                    <img src="${loadPlant.image}" alt="" 
                class="rounded-lg w-full h-full object-cover" />
                </figure>
                <div class="space-y-4">
                   <p>category: ${loadPlant.category}</P>
                   <p class="font-semibold ">price: ৳${loadPlant.price}</p>
                    <p class="text-sm text-gray-700">Description:${loadPlant.description}</p> 
                </div>                             
     `;
}


// show loading 
const showLoding = () => {
    alltreesContainer.innerHTML = `
        <div class="flex justify-center items-center">
                            <span class="loading loading-spinner text-primary"></span>
                            <span class="loading loading-spinner text-secondary"></span>
                            <span class="loading loading-spinner text-accent"></span>
                            <span class="loading loading-spinner text-neutral"></span>
                            <span class="loading loading-spinner text-info"></span>
                            <span class="loading loading-spinner text-success"></span>
                            <span class="loading loading-spinner text-warning"></span>
                            <span class="loading loading-spinner text-error"></span>
                        </div>

    `
}


loadCategories();
allTrees();

