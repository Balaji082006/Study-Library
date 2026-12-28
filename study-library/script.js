// ADD YOUR PDFs HERE: put each file in the "pdfs" folder, then add one line.
const files = [
  { title: "Cloud computing notes",   subject: "Cloud Computing",   file: "pdfs/Cloud computing1.pdf" },
  { title: "Foundations of Data Science",  subject: "Foundations of Data Science", file: "pdfs/Foundations of Data Science.pdf" },
  { title: "PHP & My SQL",    subject: "PHP & My SQL", file: "pdfs/PHP & My SQL.pdf" },
  { title: "Python",    subject: "Python", file: "pdfs/Python.pdf" },
  { title: "Fundamental of Marketing",    subject: "Fundamental of Marketing", file: "pdfs/Fundamental of Marketing.pdf" }
];

const search = document.getElementById("search");
const filters = document.getElementById("filters");
const list = document.getElementById("list");
const empty = document.getElementById("empty");
let subject = "All";

function makeLink(text, href, download) {
  const a = document.createElement("a");
  a.textContent = text;
  a.href = href;
  if (download) a.download = "";
  else a.target = "_blank";
  return a;
}

function showFiles() {
  const word = search.value.trim().toLowerCase();
  const matches = files.filter(f =>
    (subject === "All" || f.subject === subject) &&
    (f.title + " " + f.subject).toLowerCase().includes(word));

  list.replaceChildren(...matches.map(f => {
    const li = document.createElement("li");
    const info = document.createElement("div");
    const tag = document.createElement("small");
    const links = document.createElement("div");
    tag.textContent = f.subject;
    info.append(f.title, tag);
    links.append(makeLink("Read", f.file), makeLink("Download", f.file, true));
    li.append(info, links);
    return li;
  }));
  document.getElementById("count").textContent = `Showing ${matches.length} of ${files.length} files`;
  empty.hidden = matches.length > 0;
}

["All", ...new Set(files.map(f => f.subject))].forEach(name => {
  const button = document.createElement("button");
  button.textContent = name;
  button.setAttribute("aria-pressed", name === subject);
  button.onclick = () => {
    subject = name;
    for (const b of filters.children) b.setAttribute("aria-pressed", b === button);
    showFiles();
  };
  filters.append(button);
});

search.oninput = showFiles;
showFiles();
