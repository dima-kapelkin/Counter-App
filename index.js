let count = 0;
const addBtn = document.getElementById('addBtn');
const resetBtn = document.querySelector('.reset');
const countText = document.getElementById('counter');

addBtn.addEventListener('click',function() {
    count = count + 1;

    countText.innerText = count;
});

resetBtn.addEventListener('click',function(){
    count = 0;

    countText.innerText = count;
})
