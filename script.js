const form = document.getElementById('search-form');
const input = document.getElementById('input');
const btn = document.getElementById('btn');
const btn2 = document.getElementById('btn2');
const resultsContainer = document.getElementById('results');

let page =1;
let keyword = "";
const accessKey = "tIGcWY6j-12UhXMHzfE5eMmxPPRYt7g9Z8cFl_12qRY";

function showError(message) {
    resultsContainer.innerHTML = `<p style="color: white; background: rgba(0,0,0,0.5); padding: 10px; border-radius: 5px;">${message}</p>`;
}

async function search(){
    if (!accessKey || accessKey === "YOUR_UNSPLASH_ACCESS_KEY_HERE") {
        showError("Please add your Unsplash API access key in script.js. Get one free at https://unsplash.com/developers");
        return;
    }
    
    keyword = input.value;
    if (!keyword) {
        showError("Please enter a search term");
        return;
    }
    
    const url =`https://api.unsplash.com/search/photos?page=${page}&query=${keyword}&client_id=${accessKey}`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`API Error: ${response.status} ${response.statusText}`);
        }
        const data = await response.json();

        const images = data.results;
        
        if (page === 1) {
            resultsContainer.innerHTML = '';
        }
        
        if (images.length === 0) {
            resultsContainer.innerHTML += `<p style="color: white;">No results found for "${keyword}"</p>`;
            btn2.style.display = 'none';
            return;
        }
        
        images.forEach((image) => {
            const img = document.createElement('img');
            img.src = image.urls.small;
            const link = document.createElement('a');
            link.href = image.links.html;
            link.target = '_blank';
            link.appendChild(img);
            resultsContainer.appendChild(link);
        });
        
        if (images.length > 0) {
            btn2.style.display = 'inline-block';
        }
    } catch (error) {
        showError(`Error: ${error.message}`);
        btn2.style.display = 'none';
    }
}

form.addEventListener('submit',(e)=>{
    e.preventDefault();
    page = 1;
    search();
})

btn2.addEventListener('click',()=>{
    page++;
    search();
})
