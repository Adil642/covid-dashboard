async function loadGlobalData() {
  const response = await fetch("/api/global");

  const data = await response.json(); //to translate the data from json to JavaScript Obj

  document.getElementById("cases").textContent=
    data.cases.toLocaleString();

  document.getElementById("tests").textContent =
  data.tests.toLocaleString();

  document.getElementById("deaths").textContent =
    data.deaths.toLocaleString();  
   
  document.getElementById("active").textContent =
  data.active.toLocaleString();  
}

loadGlobalData();


searchBtn.addEventListener("click", async () => {

  try {

    const country =
      document.getElementById("countryInput").value;

    const response =
      await fetch(`/api/country/${country}`);

    const data =
      await response.json();

    document.getElementById("cases").textContent =
      data.cases.toLocaleString();

    document.getElementById("tests").textContent =
      data.tests.toLocaleString();

    document.getElementById("deaths").textContent =
      data.deaths.toLocaleString();

    document.getElementById("active").textContent =
      data.active.toLocaleString();

  } catch (error) {

    console.error(error);

    alert("Country not found!");

  }

});