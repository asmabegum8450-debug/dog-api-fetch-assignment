const button = document.getElementById("loadBreeds");
const list = document.getElementById("breedList");

button.addEventListener("click", async () => {

  try {

    const response = await fetch("https://dogapi.dog/api/v2/breeds");

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const data = await response.json();

    console.log(data);

    list.innerHTML = "";

    data.data.forEach(breed => {
      const li = document.createElement("li");
      li.textContent = breed.attributes.name;
      list.appendChild(li);
    });

  } catch (error) {

    console.error("Error:", error);

  }

});
