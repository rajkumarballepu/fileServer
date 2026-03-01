const getFiles = async () => { 
    const files = await fetch('/directories')
        .then(response => response.json())
        .catch(error => console.error('Error fetching directories:', error));
    
    const fileList = document.getElementById('fileList');

    if (!files || files.length === 0) {
        const noFilesItem = document.createElement('li');
        noFilesItem.textContent = "No files found.";
        fileList.appendChild(noFilesItem);
        return;
    }

    fileList.innerHTML = ''; // Clear existing list items

    files.forEach(file => {
        const fileLink = document.createElement('a');
        fileLink.href = `/files/${file}`;
        fileLink.textContent = file;
        fileLink.target = "_blank"; // Open in new tab
        const listItem = document.createElement('li');
        listItem.appendChild(fileLink);
        fileLink.textContent = file;
        fileList.appendChild(listItem);
    })
}


const uploadFiles = (event) => {
  event.preventDefault(); // Prevent the default form submission behavior
  const fileInput = document.querySelector('input[type="file"]');
  const formData = new FormData();

  for (const file of fileInput.files) {
    formData.append('upload_files', file);
  }

  console.log(formData.getAll('upload_files')); // Log the files being uploaded

  fetch('/upload', {
    method: 'POST',
    body: formData
  })
    .then(response => response.text())
    .then(data => {
      console.log(data);
    //   alert(data);
    })
    .catch(error => console.error('Error uploading files:', error));

  event.target.reset(); // Reset the form after submission
  getFiles().then(() => console.log("Files list updated after upload")).catch(error => console.error('Error updating files list:', error));
}

(async ()=> {
    await getFiles();
})();