fetch("https://news-api-fs.vercel.app/api/categories")
  .then((res) => res.json())
  .then((data) => {
    console.log(data);
  })
  .catch((err) => {
    console.log(err);
  });

//
const loadCategory = async () => {
  try {
    const res = await fetch("https://news-api-fs.vercel.app/api/categories");
    const data = await res.json();
    console.log(data);
  } catch (error) {
    console.log(error);
  }
};
