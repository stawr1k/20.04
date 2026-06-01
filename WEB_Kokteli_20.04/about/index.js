const recognition = [
    {
        recognition_year: '2025',
        recognition_text: 'BEST BOTANICAL BLEND'
    },
    {
        recognition_year: '2025',
        recognition_text: 'GOLD MEDAL - BITTERSWEET CATEGORY'
    },
    {
        recognition_year: '2024',
        recognition_text: 'BEST SUSTAINABLE PACKAGING'
    },
    {
        recognition_year: '2024',
        recognition_text: 'ECO-FRIENDLY BRAND OF THE YEAR'
    },
    {
        recognition_year: '2023',
        recognition_text: "EDITOR'S CHOICE - BEST APERITIF"
    },
    {
        recognition_year: '2023',
        recognition_text: 'MOST ELEGANT BOTTLE DESIGN'
    },
    {
        recognition_year: '2022',
        recognition_text: 'BEST LOW & NO ALCOHOL BEVERAGE' 
    }
]

const contact = [
    {
        contact_par: 'PHONE',
        contact_desc: '415-555-4567'
    },
    {
        contact_par: 'EMAIL',
        contact_desc: 'HELLO@FIGMA.COM'
    },
    {
        contact_par: 'SOCIAL',
        contact_desc: '@FIGMA'
    }
]

const sec2_recognition = document.getElementById('sec2_arts');
const sec2_contact = document.getElementById('sec2_contact_top_par');

sec2_recognition.innerHTML = 
recognition.map(
    item => 
        `<div>
            <p>${item.recognition_year}</p>
            <h3>${item.recognition_text}</h3>
        </div>`
    ).join('');
sec2_contact.innerHTML = 
contact.map(
    item => 
        `<div>
            <h2>${item.contact_par}</h2>
            <h2>${item.contact_desc}</h2>
        </div>`
    ).join('');