// ১. বাটন এবং বডি-কে খুঁজে বের করা
const button = document.getElementById('magicBtn');
const body = document.body;

// ২. বাটনে ক্লিক করলে কী হবে তা বলা
button.addEventListener('click', function() {
    
    // বডি-তে 'dark-mode' ক্লাস যোগ বা বিয়োগ (Toggle) করবে
    body.classList.toggle('dark-mode');

    // বাটনের লেখা পরিবর্তন করা (লজিক)
    if (body.classList.contains('dark-mode')) {
        button.innerText = "লাইট মোড চালু করুন ☀️";
    } else {
        button.innerText = "ডার্ক মোড চালু করুন 🌙";
    }
});
