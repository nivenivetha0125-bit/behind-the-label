
function selectProduct(productName) {
    localStorage.setItem("selectedProduct", productName);
    window.location.href = "origin.html";
}

const productData = {
    "Coffee": {
        description: "A journey that begins in tropical coffee farms and ends in your cup.",
        materials: "Coffee beans, water and sometimes milk or sugar.",
        location: "Ethiopia is widely recognized as the birthplace of coffee. Today it is grown in Brazil, Vietnam, India and other countries.",
        people: "Coffee farmers, harvest workers and local farming communities.",
        fact: "Coffee plants grow in tropical regions known as the Coffee Belt.",
        steps: [
            "Ripe coffee cherries are harvested from coffee plants and the beans are separated.",
            "The beans are washed, dried and processed to remove unwanted layers.",
            "The green coffee beans are roasted, ground and prepared for brewing or packaging.",
            "The coffee is checked for quality, flavour, aroma and consistency."
        ],
        manufacturingFact: "Roasting temperature and time influence the flavour and aroma of coffee.",
        supply: [
            "Roasted coffee is prepared at a processing and manufacturing facility.",
            "Coffee is packed into bags, jars or sealed containers to protect freshness.",
            "Packed coffee moves through trucks, ships or other transport networks.",
            "Coffee reaches supermarkets, grocery stores and online sellers.",
            "Customers purchase coffee and prepare it at home or elsewhere."
        ],
        supplyFact: "Coffee beans may travel across countries before becoming the coffee you drink.",
        impact: {
            water: "High", energy: "Medium", carbon: "Medium", waste: "Medium",
            waterBar: 85, energyBar: 50, carbonBar: 55, wasteBar: 45,
            fact: "Coffee cultivation can require significant water resources. Farming practices and processing methods influence its footprint."
        }
    },

    "Chocolate": {
        description: "A sweet journey that starts with cocoa pods growing on tropical trees.",
        materials: "Cocoa beans, cocoa butter, sugar and sometimes milk.",
        location: "Cocoa is mainly grown in West African countries such as Ivory Coast and Ghana.",
        people: "Cocoa farmers, harvest workers and farming communities.",
        fact: "Cocoa trees grow in warm, humid tropical climates.",
        steps: [
            "Cocoa pods are harvested and the beans are removed.",
            "The beans are fermented, dried, cleaned and roasted.",
            "The roasted beans are ground, mixed with ingredients and refined into chocolate.",
            "The chocolate is tempered, moulded and checked before packaging."
        ],
        manufacturingFact: "Tempering helps chocolate develop a smooth finish and a firm texture.",
        supply: [
            "Chocolate is produced and prepared at a food manufacturing facility.",
            "Chocolate bars are wrapped and packed to protect them from heat and damage.",
            "Products are transported in suitable conditions to help maintain quality.",
            "Chocolate reaches warehouses, supermarkets and retail shops.",
            "Customers buy the chocolate from stores or online platforms."
        ],
        supplyFact: "Chocolate needs careful storage and transportation because heat can affect its quality.",
        impact: {
            water: "High", energy: "Medium", carbon: "Medium", waste: "Medium",
            waterBar: 80, energyBar: 55, carbonBar: 60, wasteBar: 50,
            fact: "Cocoa farming, ingredient production and packaging all contribute to chocolate's environmental footprint."
        }
    },

    "Cotton T-Shirt": {
        description: "A clothing journey that begins in cotton fields.",
        materials: "Cotton fibres, dyes, thread and other textile materials.",
        location: "Cotton is grown in countries including India, China, Brazil and the United States.",
        people: "Cotton farmers, pickers and agricultural workers.",
        fact: "Cotton fibres grow around the seeds inside cotton bolls.",
        steps: [
            "Cotton is harvested and cleaned to remove seeds and impurities.",
            "The fibres are spun into yarn and the yarn is dyed if required.",
            "The yarn is knitted or woven into fabric, then cut and stitched into a T-shirt.",
            "The garment is inspected for size, stitching, colour and finishing."
        ],
        manufacturingFact: "A cotton T-shirt involves several stages, from fibre processing to garment stitching.",
        supply: [
            "Finished T-shirts are prepared at garment manufacturing units.",
            "Clothes are folded, labelled and packed into boxes or bags.",
            "Packed garments travel through trucks, ships or air transport.",
            "T-shirts reach warehouses, clothing stores and online sellers.",
            "Customers purchase and wear the T-shirt."
        ],
        supplyFact: "A single garment may involve materials and production stages from different locations.",
        impact: {
            water: "High", energy: "Medium", carbon: "Medium", waste: "High",
            waterBar: 90, energyBar: 55, carbonBar: 60, wasteBar: 80,
            fact: "Cotton cultivation can use substantial water, while textile dyeing and discarded clothing can add to environmental pressure."
        }
    },

    "Smartphone": {
        description: "A technology journey that starts with minerals and raw materials from the Earth.",
        materials: "Silicon, copper, lithium, aluminium, glass and other materials.",
        location: "Different minerals are sourced from different countries around the world.",
        people: "Miners, mineral processors and raw material suppliers.",
        fact: "A smartphone contains many different materials sourced through global supply chains.",
        steps: [
            "Minerals and other raw materials are extracted and processed.",
            "Materials are refined into components such as chips, batteries and display parts.",
            "Electronic components are assembled into the smartphone.",
            "The device is tested for performance, safety and quality."
        ],
        manufacturingFact: "A smartphone combines many components that are manufactured in different places.",
        supply: [
            "Smartphones are assembled and prepared at manufacturing facilities.",
            "Devices are packed with accessories and protective materials.",
            "Packed smartphones are transported to regional distribution centres.",
            "Retail stores and online sellers make the devices available to customers.",
            "Customers purchase and receive their smartphones."
        ],
        supplyFact: "Smartphone supply chains often connect component suppliers, factories and customers across many countries.",
        impact: {
            water: "Medium", energy: "High", carbon: "High", waste: "High",
            waterBar: 55, energyBar: 90, carbonBar: 85, wasteBar: 90,
            fact: "Mining, component manufacturing, electricity use and electronic waste are important parts of a smartphone's environmental story."
        }
    }
};

const selectedProduct = localStorage.getItem("selectedProduct");
const data = productData[selectedProduct];

// ORIGIN PAGE

if (document.getElementById("selectedProduct")) {
    if (data) {
        document.getElementById("selectedProduct").textContent = selectedProduct;
        document.getElementById("originDescription").textContent = data.description;
        document.getElementById("rawMaterials").textContent = data.materials;
        document.getElementById("originLocation").textContent = data.location;
        document.getElementById("peopleBehind").textContent = data.people;
        document.getElementById("originFact").textContent = data.fact;
    } else {
        document.getElementById("selectedProduct").textContent = "No Product Selected";
        document.getElementById("originDescription").textContent = "Please select a product first.";
    }
}

// MANUFACTURING PAGE

if (document.getElementById("manufactureProduct")) {
    if (data) {
        document.getElementById("manufactureProduct").textContent = selectedProduct;
        document.getElementById("manufactureDescription").textContent = data.description;
        document.getElementById("processOne").textContent = data.steps[0];
        document.getElementById("processTwo").textContent = data.steps[1];
        document.getElementById("processThree").textContent = data.steps[2];
        document.getElementById("processFour").textContent = data.steps[3];
        document.getElementById("manufactureFact").textContent = data.manufacturingFact;
    } else {
        document.getElementById("manufactureProduct").textContent = "No Product Selected";
        document.getElementById("manufactureDescription").textContent = "Please select a product first.";
    }
}

// SUPPLY CHAIN PAGE

if (document.getElementById("supplyProduct")) {
    if (data) {
        document.getElementById("supplyProduct").textContent = selectedProduct;
        document.getElementById("supplyDescription").textContent = data.description;
        document.getElementById("supplyOne").textContent = data.supply[0];
        document.getElementById("supplyTwo").textContent = data.supply[1];
        document.getElementById("supplyThree").textContent = data.supply[2];
        document.getElementById("supplyFour").textContent = data.supply[3];
        document.getElementById("supplyFive").textContent = data.supply[4];
        document.getElementById("supplyFact").textContent = data.supplyFact;
    } else {
        document.getElementById("supplyProduct").textContent = "No Product Selected";
        document.getElementById("supplyDescription").textContent = "Please select a product first.";
    }
}

// IMPACT PAGE

if (document.getElementById("impactProduct")) {
    if (data) {
        document.getElementById("impactProduct").textContent = selectedProduct;
        document.getElementById("impactDescription").textContent = data.description;

        const impact = data.impact;

        document.getElementById("waterValue").textContent = impact.water;
        document.getElementById("energyValue").textContent = impact.energy;
        document.getElementById("carbonValue").textContent = impact.carbon;
        document.getElementById("wasteValue").textContent = impact.waste;

        document.getElementById("waterBar").style.width = impact.waterBar + "%";
        document.getElementById("energyBar").style.width = impact.energyBar + "%";
        document.getElementById("carbonBar").style.width = impact.carbonBar + "%";
        document.getElementById("wasteBar").style.width = impact.wasteBar + "%";

        document.getElementById("impactFact").textContent = impact.fact;
    } else {
        document.getElementById("impactProduct").textContent = "No Product Selected";
        document.getElementById("impactDescription").textContent = "Please select a product first.";
    }
}

// COMPARISON PAGE

function compareProducts() {
    const first = document.getElementById("productOne").value;
    const second = document.getElementById("productTwo").value;

    if (first === second) {
        document.getElementById("comparisonInsight").textContent =
            "Please select two different products to compare.";
        return;
    }

    const firstData = productData[first].impact;
    const secondData = productData[second].impact;

    document.getElementById("compareNameOne").textContent = first;
    document.getElementById("compareNameTwo").textContent = second;

    document.getElementById("waterOne").textContent = firstData.water;
    document.getElementById("energyOne").textContent = firstData.energy;
    document.getElementById("carbonOne").textContent = firstData.carbon;
    document.getElementById("wasteOne").textContent = firstData.waste;

    document.getElementById("waterTwo").textContent = secondData.water;
    document.getElementById("energyTwo").textContent = secondData.energy;
    document.getElementById("carbonTwo").textContent = secondData.carbon;
    document.getElementById("wasteTwo").textContent = secondData.waste;

    document.getElementById("comparisonInsight").textContent =
        `${first} and ${second} have different environmental indicators. ${firstData.fact} ${secondData.fact}`;
}

// DISCOVERY QUIZ

const quizQuestions = [
    {
        question: "Where do coffee beans come from?",
        options: ["Coffee cherries", "Cocoa pods", "Cotton plants", "Minerals"],
        answer: 0
    },
    {
        question: "Which raw material is used to make chocolate?",
        options: ["Silicon", "Cocoa beans", "Cotton", "Copper"],
        answer: 1
    },
    {
        question: "What is the first stage of a product's journey?",
        options: ["Delivery", "Retail store", "Raw material sourcing", "Customer purchase"],
        answer: 2
    },
    {
        question: "Which process turns cotton fibres into yarn?",
        options: ["Roasting", "Spinning", "Mining", "Tempering"],
        answer: 1
    },
    {
        question: "What is electronic waste commonly called?",
        options: ["Bio-waste", "E-waste", "Food waste", "Green waste"],
        answer: 1
    }
];

let currentQuestion = 0;
let score = 0;
let questionAnswered = false;

function loadQuestion() {
    const question = quizQuestions[currentQuestion];

    document.getElementById("questionNumber").textContent =
        `QUESTION ${String(currentQuestion + 1).padStart(2, "0")} / 05`;

    document.getElementById("quizScore").textContent = `Score: ${score}`;
    document.getElementById("quizQuestion").textContent = question.question;
    document.getElementById("quizFeedback").textContent = "";
    document.getElementById("nextQuestionBtn").disabled = true;
    document.getElementById("nextQuestionBtn").hidden = false;
    document.getElementById("quizFinal").hidden = true;

    questionAnswered = false;

    const optionsContainer = document.getElementById("quizOptions");
    optionsContainer.innerHTML = "";

    question.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.className = "quiz-option";
        button.textContent = option;

        button.addEventListener("click", () => checkAnswer(index, button));

        optionsContainer.appendChild(button);
    });
}

function checkAnswer(selectedIndex, selectedButton) {
    if (questionAnswered) return;

    questionAnswered = true;

    const question = quizQuestions[currentQuestion];
    const optionButtons = document.querySelectorAll(".quiz-option");

    optionButtons.forEach(button => button.disabled = true);

    if (selectedIndex === question.answer) {
        score++;
        selectedButton.classList.add("correct");
        document.getElementById("quizFeedback").textContent = "Correct answer! Well done. ✓";
    } else {
        selectedButton.classList.add("wrong");
        optionButtons[question.answer].classList.add("correct");
        document.getElementById("quizFeedback").textContent =
            "Not quite! The correct answer is " + question.options[question.answer] + ".";
    }

    document.getElementById("quizScore").textContent = `Score: ${score}`;
    document.getElementById("nextQuestionBtn").disabled = false;
}

function nextQuestion() {
    if (!questionAnswered) return;

    currentQuestion++;

    if (currentQuestion < quizQuestions.length) {
        loadQuestion();
    } else {
        document.getElementById("quizQuestion").textContent = "You have completed all questions!";
        document.getElementById("quizOptions").innerHTML = "";
        document.getElementById("quizFeedback").textContent = "";
        document.getElementById("nextQuestionBtn").hidden = true;
        document.getElementById("quizFinal").hidden = false;
        document.getElementById("finalScore").textContent =
            `Your score: ${score} out of ${quizQuestions.length}`;
    }
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    loadQuestion();
}

// SAVED PRODUCTS


function getSavedProducts() {
    const storedData = JSON.parse(localStorage.getItem("savedProducts")) || [];

    const validProducts = storedData
        .map(item => {
            if (typeof item === "string") {
                return item;
            }

            if (item && typeof item === "object") {
                return item.name || item.productName || item.title || "";
            }

            return "";
        })
        .filter(name => Object.prototype.hasOwnProperty.call(productData, name));

    localStorage.setItem("savedProducts", JSON.stringify(validProducts));

    return [...new Set(validProducts)];
}


function saveProduct() {
    const product = document.getElementById("saveProductSelect").value;
    const savedProducts = getSavedProducts();

    if (savedProducts.includes(product)) {
        alert("This product is already saved!");
        return;
    }

    savedProducts.push(product);
    localStorage.setItem("savedProducts", JSON.stringify(savedProducts));

    displaySavedProducts();
}

function removeSavedProduct(product) {
    const savedProducts = getSavedProducts().filter(item => item !== product);

    localStorage.setItem("savedProducts", JSON.stringify(savedProducts));

    displaySavedProducts();
}

function displaySavedProducts() {
    const container = document.getElementById("savedProductsList");

    if (!container) return;

    const savedProducts = getSavedProducts();
    container.innerHTML = "";

    if (savedProducts.length === 0) {
        container.innerHTML = '<p class="empty-saved">No saved products yet. Choose a product above to start your collection.</p>';
        return;
    }

    savedProducts.forEach(product => {
        const card = document.createElement("div");
        card.className = "saved-product";

        const name = document.createElement("strong");
        name.textContent = product;

        const actions = document.createElement("div");

        const exploreButton = document.createElement("button");
        exploreButton.textContent = "Explore";
        exploreButton.addEventListener("click", () => selectProduct(product));

        const removeButton = document.createElement("button");
        removeButton.textContent = "Remove";
        removeButton.addEventListener("click", () => removeSavedProduct(product));

        actions.append(exploreButton, removeButton);
        card.append(name, actions);
        container.appendChild(card);
    });
}

// INITIALIZE DISCOVERY PAGE

if (document.getElementById("quizQuestion")) {
    loadQuestion();
    displaySavedProducts();
}

// =====================================
// WIKIPEDIA API - LIVE PRODUCT DETAILS
// =====================================

async function loadProductAPI() {
    const products = [
        { id: "api-Coffee", title: "Coffee" },
        { id: "api-Chocolate", title: "Chocolate" },
        { id: "api-Cotton-T-Shirt", title: "T-shirt" },
        { id: "api-Smartphone", title: "Smartphone" }
    ];

    for (const product of products) {
        const container = document.getElementById(product.id);

        if (!container) continue;

        try {
            container.textContent = "Loading live information...";

            const url =
                "https://en.wikipedia.org/api/rest_v1/page/summary/" +
                encodeURIComponent(product.title);

            const response = await fetch(url);

            if (!response.ok) {
                throw new Error("API information unavailable");
            }

            const data = await response.json();

            container.textContent = "";

            const description = document.createElement("p");
            description.textContent = data.extract ||
                "No additional information available.";

            container.appendChild(description);

            if (data.content_urls?.desktop?.page) {
                const link = document.createElement("a");
                link.href = data.content_urls.desktop.page;
                link.target = "_blank";
                link.rel = "noopener noreferrer";
                link.textContent = "Read more on Wikipedia ↗";

                container.appendChild(link);
            }

        } catch (error) {
            container.textContent =
                "Live information is temporarily unavailable. " +
                "Please try again later.";
            console.error("Product API Error:", error);
        }
    }
}

// Load API information on the Products page
loadProductAPI();
