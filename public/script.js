//   ADD FOOD - Send POST Request
document.getElementById('addFoodForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const foodData = {
        foodName: document.getElementById('foodName').value,
        category: document.getElementById('category').value,
        price: parseFloat(document.getElementById('price').value),
        quantity: parseInt(document.getElementById('quantity').value),
        rating: parseInt(document.getElementById('rating').value) || 0
    };

    console.log('📤 Sending data:', foodData);

    try {
        const response = await fetch('/api/food/add', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(foodData)
        });

        const data = await response.json();
        
        if (response.ok) {
            alert('✅ ' + data.message);
            document.getElementById('addFoodForm').reset();
            getAllFood();  // Refresh list
        } else {
            alert('❌ Error: ' + data.error);
        }
    } catch (error) {
        alert('❌ Error adding food: ' + error.message);
    }
});

// ✅ 2️⃣ GET ALL FOODS - Fetch and Display
async function getAllFood() {
    try {
        const response = await fetch('/api/food');
        const foods = await response.json();

        console.log('📥 Received foods:', foods);

        let html = '<table border="1"><thead><tr><th>Name</th><th>Category</th><th>Price</th><th>Quantity</th><th>Rating</th><th>Action</th></tr></thead><tbody>';

        foods.forEach(food => {
            html += `
                <tr>
                    <td>${food.foodName}</td>
                    <td>${food.category}</td>
                    <td>₹${food.price}</td>
                    <td>${food.quantity}</td>
                    <td>⭐ ${food.rating}</td>
                    <td>
                        <button onclick="editFood('${food._id}')">✏️ Edit</button>
                        <button onclick="deleteFood('${food._id}')">🗑️ Delete</button>
                    </td>
                </tr>
            `;
        });

        html += '</tbody></table>';
        document.getElementById('foodList').innerHTML = html;
    } catch (error) {
        document.getElementById('foodList').innerHTML = '❌ Error loading foods: ' + error.message;
    }
}

// ✅ 3️⃣ DELETE FOOD - Send DELETE Request
async function deleteFood(id) {
    if (!confirm('Are you sure?')) return;

    try {
        const response = await fetch(`/api/food/${id}`, {
            method: 'DELETE'
        });

        const data = await response.json();

        if (response.ok) {
            alert('✅ ' + data.message);
            getAllFood();
        } else {
            alert('❌ ' + data.error);
        }
    } catch (error) {
        alert('❌ Error: ' + error.message);
    }
}

// ✅ 4️⃣ EDIT FOOD - Redirect to edit page
function editFood(id) {
    window.location.href = `/edit/${id}`;
}

// ✅ 5️⃣ UPDATE FOOD - Send PUT Request
async function updateFood(id) {
    const foodData = {
        foodName: document.getElementById('foodName').value,
        category: document.getElementById('category').value,
        price: parseFloat(document.getElementById('price').value),
        quantity: parseInt(document.getElementById('quantity').value),
        rating: parseInt(document.getElementById('rating').value)
    };

    try {
        const response = await fetch(`/api/food/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(foodData)
        });

        const data = await response.json();

        if (response.ok) {
            alert('✅ ' + data.message);
            window.location.href = '/';
        } else {
            alert('❌ ' + data.error);
        }
    } catch (error) {
        alert('❌ Error: ' + error.message);
    }
}

// ✅ 6️⃣ SEARCH FOOD - Send GET with Query Parameter
async function searchFood() {
    const searchTerm = document.getElementById('searchInput').value;

    if (!searchTerm) {
        alert('Please enter a search term');
        return;
    }

    try {
        const response = await fetch(`/api/food/search/name?name=${searchTerm}`);
        const data = await response.json();

        console.log('🔍 Search results:', data);

        if (data.foods.length === 0) {
            document.getElementById('foodList').innerHTML = '<p>❌ No foods found</p>';
            return;
        }

        let html = '<table border="1"><thead><tr><th>Name</th><th>Category</th><th>Price</th><th>Quantity</th><th>Rating</th></tr></thead><tbody>';

        data.foods.forEach(food => {
            html += `
                <tr>
                    <td>${food.foodName}</td>
                    <td>${food.category}</td>
                    <td>₹${food.price}</td>
                    <td>${food.quantity}</td>
                    <td>⭐ ${food.rating}</td>
                </tr>
            `;
        });

        html += '</tbody></table>';
        document.getElementById('foodList').innerHTML = html;
    } catch (error) {
        alert('❌ Search error: ' + error.message);
    }
}

// ✅ 7️⃣ SORT BY PRICE - Send GET with Query Parameter
async function sortByPrice(order) {
    try {
        const response = await fetch(`/api/food/sort/price?order=${order}`);
        const foods = await response.json();

        console.log('📊 Sorted foods:', foods);

        let html = '<table border="1"><thead><tr><th>Name</th><th>Category</th><th>Price</th><th>Quantity</th><th>Rating</th></tr></thead><tbody>';

        foods.forEach(food => {
            html += `
                <tr>
                    <td>${food.foodName}</td>
                    <td>${food.category}</td>
                    <td>₹${food.price}</td>
                    <td>${food.quantity}</td>
                    <td>⭐ ${food.rating}</td>
                </tr>
            `;
        });

        html += '</tbody></table>';
        document.getElementById('foodList').innerHTML = html;
    } catch (error) {
        alert('❌ Sort error: ' + error.message);
    }
}

// Load all foods on page load
window.addEventListener('DOMContentLoaded', getAllFood);