const bars = [
    {
        sec_place: 'USA',
        sec_stat: 'THE ARTISANAL GROCER',
        sec_email: 'HELLO@FIGMA.COM',
        sec_number: '415-123-4567'
    },
    {
        sec_place: 'EUROPE',
        sec_stat: 'LE MARCHÉ BIO',
        sec_email: 'HELLO@FIGMA.COM',
        sec_number: ''
    },
    {
        sec_place: 'ASIA',
        sec_stat: 'KURASHI & CO.',
        sec_email: 'HELLO@FIGMA.COM',
        sec_number: ''
    }
]

const barDiv = document.getElementById('sec_bars');

barDiv.innerHTML = bars.map(
    item => 
        `<div class="sec_lists">
            <p>${item.sec_place}</p>
            <div>
                <p>${item.sec_stat}</p>
                <p>${item.sec_email}</p>
                <p>${item.sec_number}</p>
            </div>
        </div>`
).join('');