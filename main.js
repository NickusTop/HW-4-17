const ulImages = document.querySelector(".ul-images");
const buttonLoad = document.querySelector(".button-load");

const baseURL = "https://pixabay.com/api/";
const apiKey = "52822871-0a6dba83cf440c979dbfb8d62";
let page = 1;
const perPage = 10;

buttonLoad.addEventListener("click", LoadMoreData);

function fetchData() {
  const url = `${baseURL}?key=${apiKey}&editors_choice=true&image_type=photo&pretty=true&page=${page}&per_page=${perPage}`;
  return fetch(url).then((response) => response.json());
}
fetchData();

function renderData(imgs) {
  const datas = imgs
    .map((pixImg) => {
      return `<li>
        <img class="img" src="${pixImg.webformatURL}"/>
      </li>`;
    })
    .join("");
  ulImages.insertAdjacentHTML("beforeend", datas);
}

function LoadMoreData() {
  buttonLoad.disabled = true;
  fetchData().then((imgs) => {
    renderData(imgs.hits);
    page ++;
    buttonLoad.disabled = false;
    if (imgs.hits.length < perPage) {
      buttonLoad.style.display = "none";
    }
  });
}

fetchData().then((imgs) => {
  console.log(imgs);
  page ++;
  renderData(imgs.hits);
});
