const mainElement = document.getElementById("main") as HTMLElement | null;
const navItems = document.querySelectorAll('.nav-item .nav-item-text') as NodeListOf<HTMLElement>;

window.addEventListener('load', async () => {
    let defaultTab = 'personal-info';
    if (location.hash.length > 1) {
        defaultTab = location.hash.replace('#', '');
    }
    const currentTab=document.querySelector(`.nav-item-text[href="#${defaultTab}"]`);
    if(currentTab){
        currentTab.classList.add('active');
    }
    await loadTab(defaultTab);   
});

navItems.forEach(item => {
    item.addEventListener('click', async (e) => {
        e.preventDefault();
        const href = (item.getAttribute('href') || '').replace('#', '');
        if (!href) return;
        //xoa tat ca active 
        navItems.forEach(i => i.classList.remove('active'))
        //them active vao the vua clic;
        item.classList.add('active');
        await loadTab(href || '');

    });
});
const tabData ={
    'personal-info': '',
    'skills': '',
    'projects': '' ,
}
async function loadTab(tabId: string) {
    if (!tabId) return;
    if(!tabData[tabId]){
        const response = await fetch(`tabs/${tabId}.html`);
        const html = await response.text();
        tabData[tabId] = html;
    }
    if(mainElement){
        mainElement.innerHTML = tabData[tabId];
    }
}

const showmorebtn = document.getElementById('show-more-btn');
if (showmorebtn) {
    showmorebtn.addEventListener('click', () => {
        const showmoreDiv = document.querySelector('.show-more') as HTMLElement;
        if(showmoreDiv.style.display === 'none' || showmoreDiv.style.display === ''){
            showmoreDiv.style.display = 'block';}
        else{
            showmoreDiv.style.display = 'none';
        }
    });
}