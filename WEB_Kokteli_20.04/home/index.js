const stakani = [
    {
        stakani_img: 'images/image.png',
        stakani_name: 'LAVANDE',
        stakani_desc: 'A DELICATE AND FLORAL APERITIF WITH NOTES OF LAVENDER AND CHAMOMILE. ',
        stakani_button: 'FIND NEAR YOU',
    },
    {
        stakani_img: 'images/image1.png',
        stakani_name: 'PRIMAVERA',
        stakani_desc: 'A REFRESHING AND VIBRANT APERITIF WITH BRIGHT CITRUS NOTES. ',
        stakani_button: 'FIND NEAR YOU',
    },
    {
        stakani_img: 'images/image2.png',
        stakani_name: 'SPEZIA',
        stakani_desc: 'A BOLD, SPICED APERITIF FEATURING CARDAMOM, GINGER, AND CINNAMON. ',
        stakani_button: 'FIND NEAR YOU',
    }
]
const stakaniDiv = document.getElementById('sec2_bot');

stakaniDiv.innerHTML = stakani.map(
   item => `<div class="sec2_bot_inside">
              <div class="sec2_bot_inside_image" style="background-image: url('${item.stakani_img}')">
                <h3>${item.stakani_name}</h3>
              </div>
              <p>${item.stakani_desc}</p>
              <a href="../find/index.html">${item.stakani_button}</a>
            </div>`,
   ).join('');