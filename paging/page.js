const itemsPerPage = 6;
let currentPage = 1;

const products = [
    {
        title:"Lenovo Legion Pro 7 2025 Intel Core Ultra 9 275HX | NVIDIA RTX 5070Ti 12GB (32GB RAM/1TB SSD/WQXGA...)",
        price:"₹ 2,59,990",
        rating:1245,
        image:"../assets/images/6-phones-carousel/image_98.jpg",
        delivery:"Monday, February 2"
    },
    {
        title:"Lenovo Legion Pro 7 2025 Intel Core Ultra 9 275HX | NVIDIA RTX 5070Ti 12GB (32GB RAM/1TB SSD/WQXGA...)",
        price:"₹ 2,59,990",
        rating:1245,
        image:"../assets/images/6-phones-carousel/image_99.jpg",
        delivery:"Monday, February 2"
    },
    {
        title:"Lenovo Legion Pro 7 2025 Intel Core Ultra 9 275HX | NVIDIA RTX 5070Ti 12GB (32GB RAM/1TB SSD/WQXGA...)",
        price:"₹ 2,59,990",
        rating:1245,
        image:"../assets/images/6-phones-carousel/image_100.jpg",
        delivery:"Monday, February 2"
    },
    {
        title:"Lenovo Legion Pro 7 2025 Intel Core Ultra 9 275HX | NVIDIA RTX 5070Ti 12GB (32GB RAM/1TB SSD/WQXGA...)",
        price:"₹ 2,59,990",
        rating:1245,
        image:"../assets/images/6-phones-carousel/image_101.jpg",
        delivery:"Monday, February 2"
    },
    {
        title:"Lenovo Legion Pro 7 2025 Intel Core Ultra 9 275HX | NVIDIA RTX 5070Ti 12GB (32GB RAM/1TB SSD/WQXGA...)",
        price:"₹ 2,59,990",
        rating:1245,
        image:"../assets/images/6-phones-carousel/image_102.jpg",
        delivery:"Monday, February 2"
    },
    {
        title:"Lenovo Legion Pro 7 2025 Intel Core Ultra 9 275HX | NVIDIA RTX 5070Ti 12GB (32GB RAM/1TB SSD/WQXGA...)",
        price:"₹ 2,59,990",
        rating:1245,
        image:"../assets/images/6-phones-carousel/image_103.jpg",
        delivery:"Monday, February 2"
    },
    {
        title:"Lenovo Legion Pro 7 2025 Intel Core Ultra 9 275HX | NVIDIA RTX 5070Ti 12GB (32GB RAM/1TB SSD/WQXGA...)",
        price:"₹ 2,59,990",
        rating:1245,
        image:"../assets/images/6-phones-carousel/image_104.jpg",
        delivery:"Monday, February 2"
    },
    {
        title:"Lenovo Legion Pro 7 2025 Intel Core Ultra 9 275HX | NVIDIA RTX 5070Ti 12GB (32GB RAM/1TB SSD/WQXGA...)",
        price:"₹ 2,59,990",
        rating:1245,
        image:"../assets/images/6-phones-carousel/image_105.jpg",
        delivery:"Monday, February 2"
    },
    {
        title:"Lenovo Legion Pro 7 2025 Intel Core Ultra 9 275HX | NVIDIA RTX 5070Ti 12GB (32GB RAM/1TB SSD/WQXGA...)",
        price:"₹ 2,59,990",
        rating:1245,
        image:"../assets/images/6-phones-carousel/image_106.jpg",
        delivery:"Monday, February 2"
    },
    {
        title:"Lenovo Legion Pro 7 2025 Intel Core Ultra 9 275HX | NVIDIA RTX 5070Ti 12GB (32GB RAM/1TB SSD/WQXGA...)",
        price:"₹ 2,59,990",
        rating:1245,
        image:"../assets/images/6-phones-carousel/image_107.jpg",
        delivery:"Monday, February 2"
    },
    {
        title:"Lenovo Legion Pro 7 2025 Intel Core Ultra 9 275HX | NVIDIA RTX 5070Ti 12GB (32GB RAM/1TB SSD/WQXGA...)",
        price:"₹ 2,59,990",
        rating:1245,
        image:"../assets/images/6-phones-carousel/image_108.jpg",
        delivery:"Monday, February 2"
    },
    {
        title:"Lenovo Legion Pro 7 2025 Intel Core Ultra 9 275HX | NVIDIA RTX 5070Ti 12GB (32GB RAM/1TB SSD/WQXGA...)",
        price:"₹ 2,59,990",
        rating:1245,
        image:"../assets/images/6-phones-carousel/image_98.jpg",
        delivery:"Monday, February 2"
    },
    {
        title:"Lenovo Legion Pro 7 2025 Intel Core Ultra 9 275HX | NVIDIA RTX 5070Ti 12GB (32GB RAM/1TB SSD/WQXGA...)",
        price:"₹ 2,59,990",
        rating:1245,
        image:"../assets/images/6-phones-carousel/image_99.jpg",
        delivery:"Monday, February 2"
    },
    {
        title:"Lenovo Legion Pro 7 2025 Intel Core Ultra 9 275HX | NVIDIA RTX 5070Ti 12GB (32GB RAM/1TB SSD/WQXGA...)",
        price:"₹ 2,59,990",
        rating:1245,
        image:"../assets/images/6-phones-carousel/image_100.jpg",
        delivery:"Monday, February 2"
    },
    {
        title:"Lenovo Legion Pro 7 2025 Intel Core Ultra 9 275HX | NVIDIA RTX 5070Ti 12GB (32GB RAM/1TB SSD/WQXGA...)",
        price:"₹ 2,59,990",
        rating:1245,
        image:"../assets/images/6-phones-carousel/image_101.jpg",
        delivery:"Monday, February 2"
    },
    {
        title:"Lenovo Legion Pro 7 2025 Intel Core Ultra 9 275HX | NVIDIA RTX 5070Ti 12GB (32GB RAM/1TB SSD/WQXGA...)",
        price:"₹ 2,59,990",
        rating:1245,
        image:"../assets/images/6-phones-carousel/image_102.jpg",
        delivery:"Monday, February 2"
    },
    {
        title:"Lenovo Legion Pro 7 2025 Intel Core Ultra 9 275HX | NVIDIA RTX 5070Ti 12GB (32GB RAM/1TB SSD/WQXGA...)",
        price:"₹ 2,59,990",
        rating:1245,
        image:"../assets/images/6-phones-carousel/image_103.jpg",
        delivery:"Monday, February 2"
    },
    {
        title:"Lenovo Legion Pro 7 2025 Intel Core Ultra 9 275HX | NVIDIA RTX 5070Ti 12GB (32GB RAM/1TB SSD/WQXGA...)",
        price:"₹ 2,59,990",
        rating:1245,
        image:"../assets/images/6-phones-carousel/image_104.jpg",
        delivery:"Monday, February 2"
    },
    {
        title:"Lenovo Legion Pro 7 2025 Intel Core Ultra 9 275HX | NVIDIA RTX 5070Ti 12GB (32GB RAM/1TB SSD/WQXGA...)",
        price:"₹ 2,59,990",
        rating:1245,
        image:"../assets/images/6-phones-carousel/image_105.jpg",
        delivery:"Monday, February 2"
    },
    {
        title:"Lenovo Legion Pro 7 2025 Intel Core Ultra 9 275HX | NVIDIA RTX 5070Ti 12GB (32GB RAM/1TB SSD/WQXGA...)",
        price:"₹ 2,59,990",
        rating:1245,
        image:"../assets/images/6-phones-carousel/image_106.jpg",
        delivery:"Monday, February 2"
    },
    {
        title:"Lenovo Legion Pro 7 2025 Intel Core Ultra 9 275HX | NVIDIA RTX 5070Ti 12GB (32GB RAM/1TB SSD/WQXGA...)",
        price:"₹ 2,59,990",
        rating:1245,
        image:"../assets/images/6-phones-carousel/image_107.jpg",
        delivery:"Monday, February 2"
    },
    {
        title:"Lenovo Legion Pro 7 2025 Intel Core Ultra 9 275HX | NVIDIA RTX 5070Ti 12GB (32GB RAM/1TB SSD/WQXGA...)",
        price:"₹ 2,59,990",
        rating:1245,
        image:"../assets/images/6-phones-carousel/image_108.jpg",
        delivery:"Monday, February 2"
    }   
];

console.log(products);

function renderCarousel() {
    const container = document.getElementById('product-container');
    const pageIndicator = document.getElementById('page-indicator');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    const totalPages = Math.ceil(products.length / itemsPerPage);

    if (currentPage < 1) currentPage = 1;
    if (currentPage > totalPages) currentPage = totalPages;

    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const visibleProducts = products.slice(start, end);

    container.innerHTML = '';

    visibleProducts.forEach(product => {
        const cardHTML = `
            <div class="flex flex-col bg-gray-50 p-4 shrink-0 transition-opacity duration-300 animate-fadeIn">
                <div class="relative w-full h-40 flex items-center justify-center bg-gray-50 mb-2 overflow-hidden rounded-md">
                    <img src="${product.image}" alt="Product" class="h-full w-full object-contain mix-blend-multiply">
                </div>

                <div class="flex flex-col gap-1">
                    <h2 class="text-sm font-medium hover:text-[#C7511F] hover:underline line-clamp-3 cursor-pointer text-[#007185]">
                        ${product.title}
                    </h2>

                    <div class="flex items-center gap-0.5">
                        <div class="flex text-[#FFA41C]">
                           <span class="text-yellow-500">★★★★☆</span>
                        </div>
                        <span class="text-xs text-[#007185] hover:text-[#C7511F] hover:underline font-medium ml-1">${product.rating}</span>
                    </div>

                    <div class="mt-1">
                        <div class="flex items-start">
                            <span class="text-xs mt-[2px] font-medium">₹</span>
                            <span class="text-xl font-medium text-[#0F1111] leading-none">${product.price}</span>
                            <span class="text-xs mt-[2px] font-medium">00</span>
                        </div>
                    </div>

                    <div class="text-xs text-[#0F1111] mt-1">
                        <p>Get it by <span class="font-bold">${product.delivery}</span></p>
                        <p class="text-gray-500 text-[10px] mt-0.5">FREE Delivery by Amazon</p>
                    </div>

                    <div class="mt-2">
                        <button class="w-full bg-[#FFD814] hover:bg-[#F7CA00] border border-[#FCD200] rounded-full py-1 text-xs cursor-pointer font-medium shadow-sm">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += cardHTML;
    });

    pageIndicator.textContent = `Page ${currentPage} of ${totalPages}`;

    prevBtn.style.visibility = currentPage === 1 ? 'hidden' : 'visible';
    nextBtn.style.visibility = currentPage === totalPages ? 'hidden' : 'visible';
}

function changePage(direction) {
    currentPage += direction;
    renderCarousel();
}

function startOver() {
    currentPage = 1;
    renderCarousel();
}

renderCarousel();