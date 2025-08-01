const product = [
    {
        id: 0,
        image: 'https://images.unsplash.com/photo-1555774698-0b77e0d5fac6',
        title: 'Smartphone',
        price: 120
    },
     {
        id: 1,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff',
        title: 'Running Shoes',
        price: 120
    },
        {
         id: 2,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e', // Fixed URL
    title: 'Wireless Headphones',
    price: 80
},
        {
        id: 3,
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30',
        title: 'Smartwatch',
        price: 120
    },
        {
        id: 4,
        image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5',
        title: 'Coffee Mug',
        price: 120
    },
     {
        id: 5,
        image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45',
        title: 'Laptop',
        price: 1976
    },

 {
        id: 6,
        image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083',
        title: 'Sunglasses',
        price: 500
    },
     {
        id: 7,
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62',
        title: 'Backpack',
        price: 500
    },

      {
        id: 8,
        image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f',
        title: 'Gaming Setup (RGB Keyboard)',
        price: 645
    },

      {
        id: 9,
        image: 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28',
        title: ' White Sneakers',
        price: 500
    },

      {
        id: 10,
        image: 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9',
        title: 'Casual T-Shirt Folded',
        price: 750
    },

      {
        id: 11,
        image: 'https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg',
        title: 'Denim Jacket',
        price: 170
    },

      {
        id: 12,
        image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9',
        title: 'MacBook Pro on Desk',
        price: 490
    },

      {
        id: 13,
        image: 'https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg',
        title: 'Sunglasses Close-Up',
        price: 800
    },

      {
        id: 14,
        image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb',
        title: 'iPhone with Apps',
        price: 300
    },
    

]

const categories = [...new Set(product.map((item) => item))];

document.getElementById('search').addEventListener('keyup', (e) => {
    const searchData = e.target.value.toLowerCase();
    const filteredData = categories.filter((item) => {
        return item.title.toLowerCase().includes(searchData);
    });
    displayItem(filteredData); // Changed from displayProducts to displayItem
});

const displayItem = (items) => {
    document.getElementById('root').innerHTML = items.map((item) => {
        const { image, title, price } = item;
        return (`
            <div class="box">
                <div class="img-box">
                    <img class="images" src="${image}" alt="${title}" />
                </div>
                <div class="bottom">
                    <p>${title}</p>
                    <h2>$${price}.00</h2>
                    <button>Add to Cart</button>
                </div>
            </div>
        `);
    }).join('');
};

displayItem(categories); // Initial render